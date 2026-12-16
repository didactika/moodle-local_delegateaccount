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
 * The menus of the Messages tab of the settings, which choose the subject and the message the page shows. Nothing of them is saved.
 *
 * The messages are hidden too when the site never notifies, as the menus are. The browser tab remembers the choice, so the page
 * shows the same message after it is saved, and choosing is not an unsaved change of the form.
 *
 * @module     local_delegateaccount/message_chooser
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Selectors from 'local_delegateaccount/local/messages/selectors';

/** The rows of the subjects and the messages: what happened and to whom it is told, and the language. */
const ROW = /^admin-notification(?:subject|template)_((?:granted|revoked)_(?:authorised|target))_([a-z0-9_]+)$/;

/** The policy of a site that never notifies. */
const NEVER = 'never';

/**
 * Chooses what was chosen before in this tab of the browser, if it is still offered.
 *
 * @param {HTMLSelectElement} menu The menu.
 */
const recall = (menu) => {
    try {
        const chosen = window.sessionStorage.getItem(menu.name);
        if (Array.from(menu.options).some((option) => option.value === chosen)) {
            menu.value = chosen;
        }
    } catch {
        // The browser may not let the page store anything: it starts with the first choice.
    }
};

/**
 * Remembers what is chosen in this tab of the browser.
 *
 * @param {HTMLSelectElement} menu The menu.
 */
const remember = (menu) => {
    try {
        window.sessionStorage.setItem(menu.name, menu.value);
    } catch {
        // The browser may not let the page store anything: the choice is not remembered.
    }
};

/**
 * Makes the menus show the subject and the message they choose.
 */
export const init = () => {
    const form = document.querySelector(Selectors.form);
    const [variant, language, policy] = ['messagevariant', 'messagelanguage', 'notificationpolicy']
        .map((name) => form?.querySelector(Selectors.getField(name)));
    if (!variant || !language) {
        return;
    }
    const rows = Array.from(form.querySelectorAll(Selectors.rows), (row) => [row, row.id.match(ROW)])
        .filter(([, match]) => match);
    const update = () => rows.forEach(([row, [, rowvariant, rowlanguage]]) => {
        const shown = policy?.value !== NEVER && rowvariant === variant.value && rowlanguage === language.value;
        row.classList.toggle('d-none', !shown);
    });
    [variant, language].forEach((menu) => {
        menu.classList.add('ignoredirty');
        recall(menu);
        menu.addEventListener('change', () => remember(menu));
    });
    [variant, language, policy].forEach((field) => field?.addEventListener('change', update));
    update();
};
