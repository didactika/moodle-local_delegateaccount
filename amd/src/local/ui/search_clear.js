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
 * The button that empties a search field of the plugin, shown while the field holds text. It takes the place of the cross the
 * browser draws, which neither looks like a button nor follows the theme. Emptying the field fires input, as typing does, so
 * the lists and menus react to it as usual.
 *
 * @module     local_delegateaccount/local/ui/search_clear
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Notification from 'core/notification';
import {prefetchTemplate} from 'core/prefetch';
import Templates from 'core/templates';
import Selectors from 'local_delegateaccount/local/ui/selectors';

/** Template of the button. */
const TEMPLATE = 'local_delegateaccount/list/search_clear';

let registered = false;

/**
 * The button of a field, if it has one already.
 *
 * @param {HTMLInputElement} field The search field.
 * @returns {HTMLElement|null}
 */
const buttonOf = (field) => field.parentElement.querySelector(`:scope > ${Selectors.actions.clearSearch}`);

/**
 * Shows the button of a field while it holds text, and adds it the first time.
 *
 * @param {HTMLInputElement} field The search field.
 * @returns {Promise<void>}
 */
const sync = async(field) => {
    if (!buttonOf(field) && field.value !== '') {
        const {html, js} = await Templates.renderForPromise(TEMPLATE, {});
        if (!buttonOf(field)) {
            Templates.appendNodeContents(field.parentElement, html, js);
        }
    }
    const button = buttonOf(field);
    if (button) {
        button.hidden = field.value === '';
    }
};

/**
 * Makes every search field of a part of the page show its button or hide it, after its value was set by the page.
 *
 * @param {HTMLElement} root Element with the search fields.
 */
export const syncSearchFields = (root) => {
    root.querySelectorAll(Selectors.regions.searchField).forEach((field) => {
        sync(field).catch(Notification.exception);
    });
};

/**
 * Makes the search fields of the plugin show their button.
 */
export const init = () => {
    if (registered) {
        return;
    }
    registered = true;
    prefetchTemplate(TEMPLATE);
    document.addEventListener('input', (event) => {
        const field = event.target.closest(Selectors.regions.searchField);
        if (field) {
            sync(field).catch(Notification.exception);
        }
    });
    document.addEventListener('click', (event) => {
        const button = event.target.closest(Selectors.actions.clearSearch);
        const field = button?.parentElement.querySelector(Selectors.regions.searchField);
        if (field) {
            field.value = '';
            field.dispatchEvent(new Event('input', {bubbles: true}));
            field.focus();
        }
    });
};
