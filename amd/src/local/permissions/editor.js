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
 * The permission editor: every capability of the site in one flat, paged list with Not set, Allow, Prevent and Prohibit,
 * found by typing or narrowed by component and by permission, never folded away.
 *
 * Changes are kept until they are saved from the floating bar, which saves them through a web service and refreshes the
 * list in place, for the site as for one delegation.
 *
 * @module     local_delegateaccount/local/permissions/editor
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Notification from 'core/notification';
import Pending from 'core/pending';
import {getString, getStrings} from 'core/str';
import Templates from 'core/templates';
import {debounce} from 'core/utils';
import {DEFAULT_PAGE_SIZE, pageRange, renderPager, targetPage} from 'local_delegateaccount/local/list/pager';
import {
    ALLOW,
    INHERIT,
    PERMISSIONS,
    matches,
    permissionNames,
    toMap,
    words,
} from 'local_delegateaccount/local/permissions/capabilities';
import {notifyPermissionsSaved} from 'local_delegateaccount/local/permissions/events';
import {bindOptions} from 'local_delegateaccount/local/permissions/options';
import {getPermissions, savePermissions} from 'local_delegateaccount/local/permissions/repository';
import Selectors from 'local_delegateaccount/local/permissions/selectors';
import {chooseDelegation} from 'local_delegateaccount/local/permissions/source';
import {confirmWeaken, needsWeakenConfirmation} from 'local_delegateaccount/local/ui/confirm';
import {init as initControls} from 'local_delegateaccount/local/ui/controls';
import {describeError, toast} from 'local_delegateaccount/local/ui/feedback';
import {closeMenu, paintMenu} from 'local_delegateaccount/local/ui/filter_menu';
import {fitHeight} from 'local_delegateaccount/local/ui/fit_height';
import {syncSearchFields} from 'local_delegateaccount/local/ui/search_clear';
import {openSelectMenu} from 'local_delegateaccount/local/ui/select_menu';

/** Risks of Moodle, in the order they are shown. */
const RISKS = ['managetrust', 'config', 'xss', 'personal', 'spam', 'dataloss'];

/** Milliseconds without typing before the list is narrowed. */
const SEARCH_DELAY = 200;

/** The filters that narrow the list, when nothing does. */
const NO_FILTERS = {search: '', component: '', permission: ''};

/** Whether a capability passes each choice of the menu of the permission, besides the permissions themselves. */
const TESTS = {
    overridden: (capability, permission) => permission !== INHERIT,
    risky: (capability) => capability.risks.length > 0,
};

export default class Editor {
    /**
     * Creates the editor.
     *
     * @param {HTMLElement} root Element of the editor.
     */
    constructor(root) {
        this.root = root;
        this.delegationid = JSON.parse(root.dataset.config).delegationid;
        this.capabilities = [];
        this.saved = new Map();
        this.current = new Map();
        this.site = new Map();
        this.canedit = false;
        this.filters = {...NO_FILTERS};
        this.page = 0;
        this.perpage = DEFAULT_PAGE_SIZE;
        this.view = '';
    }

    /**
     * An element of the editor.
     *
     * @param {string} selector One of the selectors of the session permissions.
     * @returns {HTMLElement|null}
     */
    find(selector) {
        return this.root.querySelector(selector);
    }

    /**
     * Wires the controls and loads the capabilities.
     *
     * @returns {Promise<void>}
     */
    async init() {
        initControls();
        fitHeight(this.find(Selectors.regions.capabilities));
        this.bind();
        this.watchSettingsTab();
        await this.load();
    }

    /**
     * Loads the capabilities and the overrides, and draws the list, or an error with a way to try again.
     *
     * @returns {Promise<void>}
     */
    async load() {
        const pending = new Pending('local_delegateaccount/local/permissions/editor:load');
        try {
            const [data, names, risks] = await Promise.all([
                getPermissions(this.delegationid),
                permissionNames(),
                getStrings(RISKS.map((risk) => ({key: `risk${risk}short`, component: 'admin'}))),
            ]);
            this.names = names;
            this.risknames = Object.fromEntries(RISKS.map((risk, index) => [risk, risks[index]]));
            this.capabilities = data.capabilities;
            this.setSaved(data.overrides);
            this.site = toMap(data.site);
            this.canedit = data.canedit;
            this.find(Selectors.regions.readonly).hidden = this.canedit;
            const copy = this.find(Selectors.actions.copyFrom);
            if (copy) {
                copy.hidden = !this.canedit;
            }
            await this.render();
        } catch (error) {
            const message = await getString('error_loading', 'local_delegateaccount', describeError(error));
            const {html, js} = await Templates.renderForPromise('local_delegateaccount/list/error', {message});
            Templates.replaceNodeContents(this.find(Selectors.regions.error), html, js);
            this.show(Selectors.regions.error);
        } finally {
            this.find(Selectors.regions.rows).removeAttribute('aria-busy');
            pending.resolve();
        }
    }

    /**
     * Starts again from the overrides that are saved.
     *
     * @param {Array<{capability: string, permission: number}>} overrides The overrides.
     */
    setSaved(overrides) {
        this.saved = toMap(overrides);
        this.current = new Map(this.saved);
        this.find(Selectors.regions.notice).hidden = true;
    }

    /**
     * Shows one of the states of the box of the list: its rows, the empty state or the error.
     *
     * @param {string} shown Selector of the region to show.
     */
    show(shown) {
        [Selectors.regions.rows, Selectors.regions.empty, Selectors.regions.error].forEach((selector) => {
            this.find(selector).hidden = selector !== shown;
        });
    }

    /**
     * In the settings page the editor saves by itself, so the button of the page that saves the other tabs is hidden while
     * its tab is open.
     */
    watchSettingsTab() {
        const pane = this.root.closest('.tab-pane');
        const submit = this.root.closest('form')?.querySelector('[type="submit"]');
        if (!pane || !submit) {
            return;
        }
        const row = submit.closest('.row, .form-buttons, div') || submit;
        const sync = () => {
            row.hidden = pane.classList.contains('active');
        };
        new MutationObserver(sync).observe(pane, {attributes: true, attributeFilter: ['class']});
        sync();
    }

    /**
     * Wires the controls.
     */
    bind() {
        const search = this.find(Selectors.regions.search);
        search.addEventListener('input', debounce(
            () => this.narrow({search: search.value.trim()}),
            SEARCH_DELAY,
            {pending: true}
        ));
        // A search field inside a form would send the form on Enter.
        search.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
            }
        });
        this.find(Selectors.regions.perpage).addEventListener('change', (event) => {
            this.perpage = Number(event.target.value);
            this.page = 0;
            this.render().catch(Notification.exception);
        });
        this.root.addEventListener('click', (event) => {
            this.click(event).catch((error) => toast(describeError(error), 'danger'));
        });
        bindOptions(this.find(Selectors.regions.rows), (name, permission, row) => this.choose(name, permission, row));
    }

    /**
     * Changes the filters and draws the first page they leave.
     *
     * @param {Object} filters The filters that change.
     * @returns {Promise<void>}
     */
    async narrow(filters) {
        this.filters = {...this.filters, ...filters};
        this.page = 0;
        await this.render();
    }

    /**
     * Opens the list of the components that define capabilities, in alphabetical order, so it reads like an index.
     */
    openComponents() {
        const menu = this.find(Selectors.regions.componentMenu);
        const button = menu.querySelector(Selectors.actions.toggleMenu);
        const names = Array.from(new Set(this.capabilities.map(({componentlabel}) => componentlabel)));
        openSelectMenu(button, {
            options: names.sort((a, b) => a.localeCompare(b)).map((name) => ({
                value: name,
                label: name,
                selected: name === this.filters.component,
            })),
            search: {label: button.dataset.searchLabel, noresults: button.dataset.noresults},
            onChoose: (component) => this.narrow({component}).catch(Notification.exception),
        });
    }

    /**
     * The permission a capability has now, with the changes that are not saved.
     *
     * @param {string} name Name of the capability.
     * @returns {number}
     */
    permission(name) {
        return this.current.get(name) ?? INHERIT;
    }

    /**
     * Whether the permission of a capability is not saved yet.
     *
     * @param {string} name Name of the capability.
     * @returns {boolean}
     */
    isChanged(name) {
        return this.permission(name) !== (this.saved.get(name) ?? INHERIT);
    }

    /**
     * The capabilities that pass the search, the component and the permission.
     *
     * @param {string} filter A choice of the menu of the permission, or empty for none.
     * @returns {Object[]}
     */
    visible(filter = this.filters.permission) {
        const typed = words(this.filters.search);
        const passes = TESTS[filter] ?? ((capability, permission) => filter === '' || permission === Number(filter));
        return this.capabilities.filter((capability) => (
            (!this.filters.component || capability.componentlabel === this.filters.component)
            && matches(capability, typed)
            && passes(capability, this.permission(capability.name))
        ));
    }

    /**
     * Draws the page of rows that pass the filters, the pager, the menus and the bar of the changes.
     *
     * @returns {Promise<void>}
     */
    async render() {
        const shown = this.visible();
        const {lastpage, start, end} = pageRange(this.page, this.perpage, shown.length);
        this.page = Math.min(this.page, lastpage);
        const {html, js} = await Templates.renderForPromise('local_delegateaccount/permissions/rows', {
            groups: await this.groups(shown.slice(start, end)),
        });
        Templates.replaceNodeContents(this.find(Selectors.regions.rows), html, js);
        this.show(shown.length > 0 ? Selectors.regions.rows : Selectors.regions.empty);
        // Another page or other filters start at the top of the box; a change of permission keeps the place.
        const view = JSON.stringify([this.page, this.perpage, this.filters]);
        if (view !== this.view) {
            this.view = view;
            this.find(Selectors.regions.capabilities).scrollTop = 0;
        }
        await renderPager(this.root, this.page, this.perpage, shown.length);
        this.renderFilters();
        await this.renderBar();
    }

    /**
     * Groups the capabilities of a page under their components.
     *
     * @param {Object[]} page The capabilities.
     * @returns {Promise<Array<{label: string, rows: Object[]}>>}
     */
    async groups(page) {
        const rows = await Promise.all(page.map((capability) => this.row(capability)));
        const groups = [];
        page.forEach(({componentlabel}, index) => {
            if (groups.at(-1)?.label !== componentlabel) {
                groups.push({label: componentlabel, rows: []});
            }
            groups.at(-1).rows.push(rows[index]);
        });
        return groups;
    }

    /**
     * What the template needs to draw one capability.
     *
     * @param {Object} capability The capability.
     * @returns {Promise<Object>}
     */
    async row(capability) {
        const {name, label, risks, canallow} = capability;
        const permission = this.permission(name);
        const sitepermission = this.site.get(name);
        const hint = canallow ? '' : await getString('cannotallow_hint', 'local_delegateaccount');
        return {
            name,
            label,
            risks: risks.map((risk) => ({label: this.risknames[risk]})),
            changed: this.isChanged(name),
            sitelabel: sitepermission && permission === INHERIT
                ? await getString('perm_site_value', 'local_delegateaccount', this.names[sitepermission])
                : '',
            grouplabel: await getString('perm_permission_for', 'local_delegateaccount', label),
            options: PERMISSIONS.map(({value, tone}) => ({
                value,
                tone,
                label: this.names[value],
                checked: value === permission,
                // Allowing gives the capability to the session, so only who has it may allow it.
                disabled: !this.canedit || (value === ALLOW && !canallow && permission !== ALLOW),
                hint: value === ALLOW ? hint : '',
            })),
        };
    }

    /**
     * Writes how many capabilities each choice of the menu of the permission leaves, what the menus say, and whether there is
     * anything to clear.
     */
    renderFilters() {
        const menu = this.find(Selectors.regions.permissionMenu);
        let chosen = '';
        menu.querySelectorAll(Selectors.actions.filter).forEach((option) => {
            const selected = option.dataset.filter === this.filters.permission;
            option.setAttribute('aria-selected', String(selected));
            option.querySelector(Selectors.regions.count).textContent = this.visible(option.dataset.filter).length;
            if (selected) {
                chosen = option.querySelector(Selectors.regions.menuOption).textContent.trim();
            }
        });
        paintMenu(menu, chosen);
        paintMenu(this.find(Selectors.regions.componentMenu), this.filters.component);
        this.find(Selectors.actions.clearFilters).disabled = !Object.values(this.filters).some(Boolean);
    }

    /**
     * The changes that are not saved, as the web service takes them.
     *
     * @returns {Array<{capability: string, permission: number}>}
     */
    changes() {
        return Array.from(new Set([...this.saved.keys(), ...this.current.keys()]))
            .filter((name) => this.isChanged(name))
            .map((capability) => ({capability, permission: this.permission(capability)}));
    }

    /**
     * Shows the floating bar while there are unsaved changes.
     *
     * @returns {Promise<void>}
     */
    async renderBar() {
        const count = this.changes().length;
        this.find(Selectors.regions.savebar).hidden = count === 0;
        if (count > 0) {
            this.find(Selectors.regions.unsaved).textContent = await getString('perm_unsaved', 'local_delegateaccount', count);
        }
    }

    /**
     * Keeps the permission chosen for a capability.
     *
     * @param {string} name Name of the capability.
     * @param {number} permission The permission.
     * @param {HTMLElement} row Row of the capability.
     */
    choose(name, permission, row) {
        this.current.set(name, permission);
        row.classList.toggle('list-group-item-primary', this.isChanged(name));
        this.renderFilters();
        this.renderBar().catch(Notification.exception);
    }

    /**
     * Answers the clicks inside the editor.
     *
     * @param {Event} event The click.
     * @returns {Promise<void>}
     */
    async click(event) {
        const filter = event.target.closest(Selectors.actions.filter);
        if (filter) {
            closeMenu(this.find(Selectors.regions.permissionMenu));
            await this.narrow({permission: filter.dataset.filter});
            return;
        }
        const button = event.target.closest(Selectors.actions.any);
        if (!button) {
            return;
        }
        const {action} = button.dataset;
        const page = targetPage(action, this.page, this.perpage, this.visible().length);
        if (page !== null) {
            this.page = page;
            await this.render();
            return;
        }
        switch (action) {
            case 'toggle-menu':
                if (button.closest(Selectors.regions.componentMenu)) {
                    this.openComponents();
                }
                break;
            case 'clear-menu':
                if (button.closest(Selectors.regions.componentMenu)) {
                    closeMenu(this.find(Selectors.regions.componentMenu));
                    await this.narrow({component: ''});
                } else {
                    closeMenu(this.find(Selectors.regions.permissionMenu));
                    await this.narrow({permission: ''});
                }
                break;
            case 'clearfilters':
                this.find(Selectors.regions.search).value = '';
                syncSearchFields(this.root);
                await this.narrow(NO_FILTERS);
                break;
            case 'retry':
                await this.load();
                break;
            case 'discard':
                this.current = new Map(this.saved);
                this.find(Selectors.regions.notice).hidden = true;
                await this.render();
                break;
            case 'save':
                await this.save(button);
                break;
            case 'copyfrom':
                await this.copyFrom(button);
                break;
        }
    }

    /**
     * Saves the changes and refreshes the list in place. Lifting a restriction of the site is only saved once the person confirms
     * it a second time.
     *
     * @param {HTMLElement} button The save button.
     * @returns {Promise<void>}
     */
    async save(button) {
        const label = button.textContent;
        const changes = this.changes();
        const store = async(confirmweaken) => {
            const {overrides} = await savePermissions(this.delegationid, changes, confirmweaken);
            this.setSaved(overrides);
            await this.render();
            notifyPermissionsSaved(this.root, overrides.length);
            await toast(await getString('perm_saved', 'local_delegateaccount'));
        };
        button.disabled = true;
        button.textContent = await getString('perm_saving', 'local_delegateaccount');
        try {
            await store(false);
        } catch (error) {
            if (!needsWeakenConfirmation(error)) {
                throw error;
            }
            await confirmWeaken({text: describeError(error), trigger: button, action: () => store(true)});
        } finally {
            button.disabled = false;
            button.textContent = label;
        }
    }

    /**
     * Loads the overrides of another delegation as changes to review before saving them.
     *
     * @param {HTMLElement} button The button that opened the choice.
     * @returns {Promise<void>}
     */
    async copyFrom(button) {
        const source = await chooseDelegation(button, this.delegationid);
        if (!source) {
            return;
        }
        const {overrides} = await getPermissions(source.id);
        this.current = toMap(overrides);
        this.page = 0;
        await this.render();
        const notice = this.find(Selectors.regions.notice);
        notice.textContent = await getString('copy_loaded', 'local_delegateaccount', source.label);
        notice.hidden = false;
    }
}
