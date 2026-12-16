// This file is part of Moodle - https://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <https://www.gnu.org/licenses/>.

/**
 * A list people work with, as the design system describes it: search, a menu of statuses, sortable headers, a pager, a selection
 * with its floating bar, and a designed state for loading, empty, error and results.
 *
 * The rows come from a web service and are drawn with a template, so a list never reloads the page. Its state (search,
 * statuses, sort, page and rows per page) is kept in the address, so a link or a reload comes back to the same list.
 *
 * @module     local_delegateaccount/local/list/list
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Notification from 'core/notification';
import Pending from 'core/pending';
import {getString} from 'core/str';
import Templates from 'core/templates';
import {debounce} from 'core/utils';
import {pageRange, pageSize, renderPager, targetPage} from 'local_delegateaccount/local/list/pager';
import Selectors from 'local_delegateaccount/local/list/selectors';
import {init as initControls} from 'local_delegateaccount/local/ui/controls';
import {describeError} from 'local_delegateaccount/local/ui/feedback';
import {closeMenu, paintMenu} from 'local_delegateaccount/local/ui/filter_menu';
import {fitHeight} from 'local_delegateaccount/local/ui/fit_height';
import {syncSearchFields} from 'local_delegateaccount/local/ui/search_clear';

/** Milliseconds a load may take before the skeleton appears, so a fast answer does not flash. */
const SKELETON_DELAY = 300;

/** Milliseconds without typing before a search runs. */
const SEARCH_DELAY = 300;

/** Rows of the skeleton, at most. */
const SKELETON_ROWS = 12;

export default class List {
    /**
     * Creates a list.
     *
     * @param {HTMLElement} root Element with data-region="list".
     * @param {Object} options How the list loads and draws its rows.
     * @param {Function} options.fetch Loads a page given the state; resolves to {total, counts, rows}.
     * @param {string} options.template Template that draws the rows, and its skeleton.
     * @param {Object} options.defaults State the list starts from.
     * @param {Function} options.empty Returns the icon, the title and the text of the empty state of the first time.
     * @param {Function} [options.context] Turns the rows into the context of the template.
     * @param {string[]} [options.filters] Keys of the state that narrow the list, empty when they do not.
     * @param {Function} [options.selectionFilters] Turns the state into the filters of an action on every row.
     * @param {Function} [options.onRender] Called with the list after the rows are drawn.
     */
    constructor(root, options) {
        this.root = root;
        this.options = {filters: ['search', 'status'], context: (rows) => ({rows}), ...options};
        this.state = this.readState(options.defaults);
        this.selected = new Set();
        this.allMatching = false;
        this.total = 0;
        this.rows = [];
        this.request = 0;
        this.loading = false;
    }

    /**
     * An element of the list.
     *
     * @param {string} selector One of the selectors of a list.
     * @returns {HTMLElement|null}
     */
    find(selector) {
        return this.root.querySelector(selector);
    }

    /**
     * Reads the state from the address, falling back on the defaults.
     *
     * @param {Object} defaults State the list starts from.
     * @returns {Object} The state.
     */
    readState(defaults) {
        const params = new URL(window.location.href).searchParams;
        const state = {...defaults};
        Object.keys(defaults).forEach((key) => {
            const value = params.get(key);
            if (value !== null) {
                state[key] = typeof defaults[key] === 'number' ? Math.max(0, parseInt(value, 10) || 0) : value;
            }
        });
        state.perpage = pageSize(state.perpage, defaults.perpage);
        return state;
    }

    /**
     * Writes the state into the address, leaving out what equals the defaults.
     */
    writeState() {
        const url = new URL(window.location.href);
        Object.entries(this.options.defaults).forEach(([key, initial]) => {
            if (this.state[key] === initial) {
                url.searchParams.delete(key);
            } else {
                url.searchParams.set(key, this.state[key]);
            }
        });
        window.history.replaceState(window.history.state, '', url);
    }

    /**
     * Whether a search or a filter narrows the list.
     *
     * @returns {boolean}
     */
    isFiltered() {
        return this.options.filters.some((key) => Boolean(this.state[key]));
    }

    /**
     * Wires the controls and loads the first page.
     *
     * @returns {Promise<void>}
     */
    async init() {
        initControls();
        fitHeight(this.find(Selectors.regions.wrap));
        const search = this.find(Selectors.regions.search);
        search.value = this.state.search;
        syncSearchFields(this.root);
        search.addEventListener('input', debounce(
            () => this.update({search: search.value.trim(), page: 0}),
            SEARCH_DELAY,
            {pending: true}
        ));
        this.root.addEventListener('click', (event) => this.click(event));
        this.root.addEventListener('change', (event) => this.change(event));
        // The page may come with its first rows already read, for instance so a guided tour finds them.
        const {defaults} = this.options;
        const pristine = Object.keys(defaults).every((key) => this.state[key] === defaults[key]);
        if (this.root.dataset.initial && pristine) {
            await this.render(JSON.parse(this.root.dataset.initial));
        } else {
            await this.load();
        }
    }

    /**
     * Changes the state and loads the list again.
     *
     * @param {Object} changes What changes in the state.
     * @returns {Promise<void>}
     */
    async update(changes) {
        const changed = Object.keys(changes).some((key) => changes[key] !== this.state[key]);
        if (!changed) {
            return;
        }
        const filtered = this.options.filters.some((key) => key in changes && changes[key] !== this.state[key]);
        this.state = {...this.state, ...changes};
        // Changing the filter, the search or the page clears the selection, unless all of them were chosen on purpose.
        if (filtered || ('page' in changes && !this.allMatching)) {
            this.clearSelection();
        }
        this.writeState();
        await this.load();
    }

    /**
     * Loads the current page and draws it.
     *
     * @returns {Promise<void>}
     */
    async load() {
        const request = ++this.request;
        this.loading = true;
        const pending = new Pending('local_delegateaccount/local/list/list:load');
        const wrap = this.find(Selectors.regions.wrap);
        const skeleton = window.setTimeout(() => this.showSkeleton(request).catch(Notification.exception), SKELETON_DELAY);
        wrap.setAttribute('aria-busy', 'true');
        try {
            const response = await this.options.fetch(this.state);
            // An answer that a later one overtook is not drawn.
            if (request !== this.request) {
                return;
            }
            // A page past the end, after rows went away, goes back to the last page that has rows.
            const {lastpage} = pageRange(this.state.page, this.state.perpage, response.total);
            if (this.state.page > lastpage) {
                this.state.page = lastpage;
                this.writeState();
                await this.load();
                return;
            }
            window.clearTimeout(skeleton);
            await this.render(response);
        } catch (error) {
            if (request === this.request) {
                window.clearTimeout(skeleton);
                await this.showError(error);
            }
        } finally {
            window.clearTimeout(skeleton);
            pending.resolve();
        }
    }

    /**
     * Shows one of the states of the box of the list: its rows, the empty state or the error.
     *
     * @param {string} shown Selector of the region to show.
     */
    show(shown) {
        [Selectors.regions.table, Selectors.regions.empty, Selectors.regions.error].forEach((selector) => {
            this.find(selector).hidden = selector !== shown;
        });
    }

    /**
     * Draws a response: the rows or the empty state, the counts, the pager and the selection.
     *
     * @param {Object} response What the web service returned.
     * @returns {Promise<void>}
     */
    async render(response) {
        this.loading = false;
        this.total = response.total;
        this.rows = response.rows;
        if (this.total > 0) {
            await this.renderRows();
        } else {
            await this.renderEmpty();
        }
        this.find(Selectors.regions.wrap).removeAttribute('aria-busy');
        this.renderFilters(response.counts || {});
        await renderPager(this.root, this.state.page, this.state.perpage, this.total);
        this.renderSelection();
        this.options.onRender?.(this);
    }

    /**
     * Draws the rows. The template draws the whole table, headers included; the control that had the focus gets it back.
     *
     * @returns {Promise<void>}
     */
    async renderRows() {
        const context = this.options.context(this.rows);
        context.rows = context.rows.map((row) => ({...row, isselected: this.isSelected(row.id)}));
        const {html, js} = await Templates.renderForPromise(this.options.template, context);
        const focus = document.activeElement?.closest(Selectors.regions.focusKey)?.dataset.focuskey;
        Templates.replaceNodeContents(this.find(Selectors.regions.table), html, js);
        this.renderSort();
        this.show(Selectors.regions.table);
        if (focus) {
            this.find(`[data-focuskey="${focus}"]`)?.focus();
        }
    }

    /**
     * Draws the empty state: the one of the first time, or the one of a search or a filter.
     *
     * @returns {Promise<void>}
     */
    async renderEmpty() {
        const filtered = this.isFiltered();
        const context = {...this.options.empty(), filtered};
        const {html, js} = await Templates.renderForPromise('local_delegateaccount/list/empty', context);
        Templates.replaceNodeContents(this.find(Selectors.regions.empty), html, js);
        this.show(Selectors.regions.empty);
    }

    /**
     * Shows rows of the right height while a page takes its time to load.
     *
     * @param {number} request The load that asks for it.
     * @returns {Promise<void>}
     */
    async showSkeleton(request) {
        const size = Math.min(this.state.perpage || SKELETON_ROWS, SKELETON_ROWS);
        const context = {...this.options.context([]), skeleton: Array(size).fill(true)};
        const {html, js} = await Templates.renderForPromise(this.options.template, context);
        if (this.loading && request === this.request) {
            Templates.replaceNodeContents(this.find(Selectors.regions.table), html, js);
            this.renderSort();
            this.show(Selectors.regions.table);
        }
    }

    /**
     * Shows an alert where the rows were, with a way to try again.
     *
     * @param {*} error What failed.
     * @returns {Promise<void>}
     */
    async showError(error) {
        this.loading = false;
        const message = await getString('error_loading', 'local_delegateaccount', describeError(error));
        const {html, js} = await Templates.renderForPromise('local_delegateaccount/list/error', {message});
        Templates.replaceNodeContents(this.find(Selectors.regions.error), html, js);
        this.find(Selectors.regions.wrap).removeAttribute('aria-busy');
        this.show(Selectors.regions.error);
    }

    /**
     * Writes the counts of the menu of the statuses and what the menu says, and whether there is anything to clear.
     *
     * @param {Object} counts Rows of each status.
     */
    renderFilters(counts) {
        this.find(Selectors.actions.clearFilters).disabled = !this.isFiltered();
        const menu = this.find(Selectors.regions.statusMenu);
        if (!menu) {
            return;
        }
        const chosen = this.state.status.split(',').filter(Boolean);
        const names = [];
        menu.querySelectorAll(Selectors.regions.status).forEach((box) => {
            box.checked = chosen.includes(box.dataset.status);
            if (box.checked) {
                names.push(box.labels[0].querySelector('[data-region="menu-option"]').textContent.trim());
            }
        });
        menu.querySelectorAll(Selectors.regions.statusCount).forEach((count) => {
            count.textContent = counts[count.dataset.statusCount] ?? count.textContent;
        });
        paintMenu(menu, names.join(', '));
    }

    /**
     * Marks the sorted column.
     */
    renderSort() {
        this.root.querySelectorAll(Selectors.regions.sortable).forEach((header) => {
            if (header.dataset.sort === this.state.sort) {
                header.setAttribute('aria-sort', this.state.direction === 'desc' ? 'descending' : 'ascending');
            }
        });
    }

    /**
     * Answers the clicks inside the list.
     *
     * @param {Event} event The click.
     */
    click(event) {
        const button = event.target.closest(Selectors.actions.any);
        if (!button) {
            return;
        }
        const {action} = button.dataset;
        const page = targetPage(action, this.state.page, this.state.perpage, this.total);
        if (page !== null) {
            this.update({page});
            return;
        }
        switch (action) {
            case 'sort': {
                const {sort} = button.closest(Selectors.regions.sortable).dataset;
                const direction = this.state.sort === sort && this.state.direction === 'asc' ? 'desc' : 'asc';
                this.update({sort, direction, page: 0});
                break;
            }
            case 'clear-menu':
                if (button.closest(Selectors.regions.statusMenu)) {
                    closeMenu(button.closest(Selectors.regions.statusMenu));
                    this.update({status: '', page: 0});
                }
                break;
            case 'clearfilters':
                this.find(Selectors.regions.search).value = '';
                syncSearchFields(this.root);
                this.update({...Object.fromEntries(this.options.filters.map((key) => [key, ''])), page: 0});
                break;
            case 'retry':
                this.load();
                break;
            case 'selectall':
                this.allMatching = true;
                this.renderSelection();
                break;
            case 'clearselection':
                this.clearSelection();
                break;
        }
    }

    /**
     * Answers the changes of the statuses, of the rows per page and of the checkboxes of the rows.
     *
     * @param {Event} event The change.
     */
    change(event) {
        const {target} = event;
        if (target.matches(Selectors.regions.status)) {
            const chosen = Array.from(this.root.querySelectorAll(Selectors.regions.status))
                .filter((box) => box.checked)
                .map((box) => box.dataset.status);
            this.update({status: chosen.join(','), page: 0});
        } else if (target.matches(Selectors.regions.perpage)) {
            this.update({perpage: Number(target.value), page: 0});
        } else if (target.matches(Selectors.regions.selectPage)) {
            this.select(this.selectable().map((row) => row.id), target.checked);
        } else if (target.matches(Selectors.regions.selectRow)) {
            this.select([Number(target.value)], target.checked);
        }
    }

    /**
     * The rows of this page that can be selected.
     *
     * @returns {Object[]}
     */
    selectable() {
        return this.rows.filter((row) => row.selectable);
    }

    /**
     * Whether a row is selected.
     *
     * @param {number} id Identifier of the row.
     * @returns {boolean}
     */
    isSelected(id) {
        return this.allMatching || this.selected.has(id);
    }

    /**
     * Adds rows to the selection, or takes them out.
     *
     * @param {number[]} ids Identifiers of the rows.
     * @param {boolean} chosen Whether they are added.
     */
    select(ids, chosen) {
        ids.forEach((id) => (chosen ? this.selected.add(id) : this.selected.delete(id)));
        this.allMatching = this.allMatching && chosen;
        this.renderSelection();
    }

    /**
     * Forgets the selection.
     */
    clearSelection() {
        this.selected.clear();
        this.allMatching = false;
        this.renderSelection();
    }

    /**
     * How many rows are selected.
     *
     * @returns {number}
     */
    selectionCount() {
        return this.allMatching ? this.total : this.selected.size;
    }

    /**
     * What an action on the selection reaches, as the web services take it.
     *
     * @returns {{delegationids: number[], all: boolean, filters: Object}}
     */
    selection() {
        return {
            delegationids: this.allMatching ? [] : Array.from(this.selected),
            all: this.allMatching,
            filters: this.options.selectionFilters?.(this.state) ?? {},
        };
    }

    /**
     * Ticks the checkboxes, tints the rows and shows the floating bar with the count.
     */
    renderSelection() {
        const bar = this.find(Selectors.regions.floatbar);
        if (!bar) {
            return;
        }
        this.root.querySelectorAll(Selectors.regions.selectRow).forEach((checkbox) => {
            checkbox.checked = this.isSelected(Number(checkbox.value));
            checkbox.closest('tr').classList.toggle('table-active', checkbox.checked);
        });
        const selectable = this.selectable();
        const chosen = selectable.filter((row) => this.isSelected(row.id)).length;
        const full = selectable.length > 0 && chosen === selectable.length;
        const page = this.find(Selectors.regions.selectPage);
        if (page) {
            page.checked = full;
            page.indeterminate = chosen > 0 && !full;
            page.disabled = selectable.length === 0;
        }
        const count = this.selectionCount();
        bar.hidden = count === 0;
        if (count > 0) {
            this.find(Selectors.actions.selectAll).hidden = this.allMatching || !full || this.total <= selectable.length;
            this.renderBar(count).catch(Notification.exception);
        }
    }

    /**
     * Writes how many rows are selected and how many more could be.
     *
     * @param {number} count Rows selected.
     * @returns {Promise<void>}
     */
    async renderBar(count) {
        const [selected, all] = await Promise.all([
            getString('selected_count', 'local_delegateaccount', count),
            getString('select_all_matching', 'local_delegateaccount', this.total),
        ]);
        this.find(Selectors.regions.selectedCount).textContent = selected;
        this.find(Selectors.actions.selectAll).textContent = all;
    }
}
