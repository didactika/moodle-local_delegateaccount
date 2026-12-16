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
 * The permission editor, in the settings of the plugin and on the page of a delegation.
 *
 * @module     local_delegateaccount/permission_editor
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {prefetchStrings, prefetchTemplates} from 'core/prefetch';
import Editor from 'local_delegateaccount/local/permissions/editor';

/**
 * Starts the permission editor.
 *
 * @param {string} selector Selector of the element of the editor.
 * @returns {Promise<void>}
 */
export const init = async(selector) => {
    const root = document.querySelector(selector);
    if (!root || root.dataset.started) {
        return;
    }
    root.dataset.started = '1';
    prefetchTemplates(['local_delegateaccount/permissions/rows']);
    prefetchStrings('local_delegateaccount', [
        'cannotallow_hint',
        'pager_range',
        'perm_permission_for',
        'perm_site_value',
        'perm_unsaved',
    ]);
    await new Editor(root).init();
};
