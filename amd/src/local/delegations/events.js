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
 * What the screens of the plugin tell one another about the delegations.
 *
 * @module     local_delegateaccount/local/delegations/events
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {dispatchEvent} from 'core/event_dispatcher';

/** The events of the delegations. */
export const eventTypes = {
    /** Delegations were created, so the lists read them again. Its detail is the result of the form. */
    delegationsChanged: 'local_delegateaccount/delegationsChanged',
};

/**
 * Tells the page that there are new delegations.
 *
 * @param {Object} result The result of the form that created them.
 * @param {HTMLElement|Document} container Where the event starts.
 * @returns {CustomEvent}
 */
export const notifyDelegationsChanged = (result, container = document) =>
    dispatchEvent(eventTypes.delegationsChanged, result, container);

/**
 * Calls back when there are new delegations, for as long as a list is in the page: one that the tabs took off it is not read again.
 *
 * @param {HTMLElement} root Element of the list.
 * @param {Function} callback What to do.
 */
export const onDelegationsChanged = (root, callback) => {
    const listener = () => {
        if (root.isConnected) {
            callback();
        } else {
            document.removeEventListener(eventTypes.delegationsChanged, listener);
        }
    };
    document.addEventListener(eventTypes.delegationsChanged, listener);
};
