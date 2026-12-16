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
 * What the permission editor tells the page.
 *
 * @module     local_delegateaccount/local/permissions/events
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {dispatchEvent} from 'core/event_dispatcher';

/** The events of the session permissions. */
export const eventTypes = {
    /** The overrides were saved. Its detail says how many there are: count. */
    permissionsSaved: 'local_delegateaccount/permissionsSaved',
};

/**
 * Tells the page that the overrides were saved.
 *
 * @param {HTMLElement} container Element of the editor.
 * @param {number} count How many overrides there are now.
 * @returns {CustomEvent}
 */
export const notifyPermissionsSaved = (container, count) => dispatchEvent(eventTypes.permissionsSaved, {count}, container);
