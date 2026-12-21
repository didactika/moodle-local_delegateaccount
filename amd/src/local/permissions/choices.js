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
 * The lists to choose from in the dialogs of the session permissions: the capabilities to change, and the delegation to copy from.
 *
 * @module     local_delegateaccount/local/permissions/choices
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Notification from 'core/notification';
import {getString} from 'core/str';
import Templates from 'core/templates';
import {debounce} from 'core/utils';
import {getDelegations} from 'local_delegateaccount/local/delegations/repository';
import Selectors from 'local_delegateaccount/local/permissions/selectors';
import {describeError} from 'local_delegateaccount/local/ui/feedback';

/** Milliseconds without typing before a search runs. */
const SEARCH_DELAY = 300;

/** How many delegations are offered at once; typing narrows them. */
const SOURCES = 30;

/**
 * Draws the options of a list. The option that had the focus keeps it.
 *
 * @param {HTMLElement} list The box of the list, with its label, and whether several can be chosen, in its data.
 * @param {Array<{key: string, title: string, detail: string, selected: boolean, mark: string}>} options The options.
 * @param {string} empty Text when there are none.
 * @returns {Promise<void>}
 */
export const drawChoices = async(list, options, empty) => {
    const {html, js} = await Templates.renderForPromise('local_delegateaccount/permissions/choices', {
        label: list.dataset.label,
        multiple: 'multiple' in list.dataset,
        options,
        hasoptions: options.length > 0,
        empty,
    });
    const focused = list.contains(document.activeElement) ? document.activeElement.dataset.key : null;
    const {scrollTop} = list;
    Templates.replaceNodeContents(list, html, js);
    list.scrollTop = scrollTop;
    if (focused) {
        list.querySelector(`[data-key="${CSS.escape(focused)}"]`)?.focus();
    }
};

/**
 * Wires a list with its search.
 *
 * @param {HTMLInputElement} field The search field.
 * @param {HTMLElement} list The list.
 * @param {Function} onSearch Called with what was typed.
 * @param {Function} onChoose Called with the key of the option chosen.
 */
export const bindChoices = (field, list, onSearch, onChoose) => {
    field.addEventListener('input', debounce(() => onSearch(field.value.trim()), SEARCH_DELAY, {pending: true}));
    field.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
        }
    });
    list.addEventListener('click', (event) => {
        const option = event.target.closest(Selectors.actions.choose);
        if (option) {
            onChoose(option.dataset.key);
        }
    });
};

/**
 * Wires the list of delegations to copy from: it shows delegations from the start and searches them as one types.
 *
 * @param {HTMLElement} root The dialog.
 * @param {number} exclude Delegation that cannot be chosen, or zero.
 * @param {Function} onChoose Called with the delegation, as its web service describes it.
 * @returns {Promise<void>}
 */
export const bindSources = async(root, exclude, onChoose) => {
    const list = root.querySelector(Selectors.regions.sourceChoices);
    const empty = await getString('empty_search_title', 'local_delegateaccount');
    let rows = [];
    let chosen = 0;
    let request = 0;
    const draw = () => drawChoices(list, rows.map((row) => ({
        key: String(row.id),
        title: row.label,
        detail: `${row.statuslabel} · ${row.overrideslabel}`,
        selected: row.id === chosen,
        mark: '',
    })), empty);
    const search = async(text) => {
        const current = ++request;
        try {
            const response = await getDelegations({
                filters: {realuserid: 0, status: '', search: text},
                sort: 'account',
                page: 0,
                perpage: SOURCES,
            });
            // An answer that a later one overtook is not drawn.
            if (current === request) {
                rows = response.rows.filter(({id}) => id !== exclude);
                await draw();
            }
        } catch (error) {
            await drawChoices(list, [], describeError(error));
        }
    };
    bindChoices(root.querySelector(Selectors.regions.sourceSearch), list, search, (key) => {
        const row = rows.find(({id}) => id === Number(key));
        chosen = row.id;
        draw().catch(Notification.exception);
        onChoose(row);
    });
    await search('');
};
