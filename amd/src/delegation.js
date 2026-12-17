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
 * The actions of the page of one delegation: change its period and revoke it. The page is drawn again afterwards, so its
 * details and its history say what changed.
 *
 * @module     local_delegateaccount/delegation
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Notification from 'core/notification';
import Pending from 'core/pending';
import {confirmRevoke, openPeriod} from 'local_delegateaccount/local/delegations/actions';
import Selectors from 'local_delegateaccount/local/delegations/selectors';
import {eventTypes} from 'local_delegateaccount/local/permissions/events';
import {init as initTips} from 'local_delegateaccount/local/ui/tips';

/**
 * Draws the page again.
 *
 * @returns {Pending} What anyone waiting for the scripts of the page, such as Behat, waits for until the new page is there.
 */
const reload = () => {
    const pending = new Pending('local_delegateaccount/delegation:reload');
    window.location.reload();
    return pending;
};

/**
 * Starts the actions of the page.
 *
 * @param {string} selector Selector of the element of the page.
 */
export const init = (selector) => {
    initTips();
    const root = document.querySelector(selector);
    const ids = [Number(root.dataset.id)];
    root.addEventListener('click', (event) => {
        const trigger = event.target.closest(Selectors.actions.any);
        if (trigger?.dataset.action === 'edit') {
            openPeriod({realuserid: Number(root.dataset.realuserid), ids, trigger, onDone: reload});
        } else if (trigger?.dataset.action === 'revoke') {
            confirmRevoke({ids, trigger, onDone: reload}).catch(Notification.exception);
        }
    });
    // Saving the session permissions changes the count of the tab.
    root.addEventListener(eventTypes.permissionsSaved, (event) => {
        const badge = root.querySelector(Selectors.regions.tabCount);
        badge.textContent = event.detail.count;
        badge.hidden = event.detail.count === 0;
    });
};
