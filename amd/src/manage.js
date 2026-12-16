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
 * The tabs of the management page: each one puts its list in the page without loading it again, and only the list of the open tab
 * lives in the page, so the lists never read the filters of one another from the address.
 *
 * @module     local_delegateaccount/manage
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Notification from 'core/notification';
import {prefetchTemplates} from 'core/prefetch';
import {init as initDelegations} from 'local_delegateaccount/local/delegations/list';
import Selectors from 'local_delegateaccount/local/delegations/selectors';
import {init as initPeople} from 'local_delegateaccount/local/people/list';

/** The tab that opens when the address does not say one. */
const FIRST_TAB = 'authorised';

/** What the lists keep in the address: the list of the tab that is left takes them with it. */
const LIST_STATE = ['search', 'status', 'sort', 'direction', 'page', 'perpage'];

/**
 * Starts the list that is in the panel.
 *
 * @param {HTMLElement} panel The panel of the open tab.
 * @returns {Promise<void>}
 */
const start = async(panel) => {
    const people = panel.querySelector(Selectors.people);
    const delegations = panel.querySelector(Selectors.delegations);
    if (people) {
        await initPeople(people);
    } else if (delegations) {
        await initDelegations(delegations);
    }
};

/**
 * Writes the open tab into the address.
 *
 * @param {string} key The tab.
 */
const writeTab = (key) => {
    const url = new URL(window.location.href);
    LIST_STATE.forEach((name) => url.searchParams.delete(name));
    if (key === FIRST_TAB) {
        url.searchParams.delete('tab');
    } else {
        url.searchParams.set('tab', key);
    }
    window.history.replaceState(window.history.state, '', url);
};

/**
 * Opens a tab.
 *
 * @param {HTMLElement} root Element of the page.
 * @param {HTMLElement} link The tab.
 */
const openTab = (root, link) => {
    if (link.getAttribute('aria-selected') === 'true') {
        return;
    }
    const key = link.dataset.tab;
    const panel = root.querySelector(Selectors.regions.panel);
    root.querySelectorAll(Selectors.actions.tab).forEach((other) => {
        other.classList.toggle('active', other === link);
        other.setAttribute('aria-selected', String(other === link));
    });
    panel.replaceChildren(root.querySelector(Selectors.getTabPanel(key)).content.cloneNode(true));
    writeTab(key);
    start(panel).catch(Notification.exception);
};

/**
 * Makes the tabs work and starts the list of the open one.
 *
 * @returns {Promise<void>}
 */
export const init = () => {
    prefetchTemplates(['local_delegateaccount/list/people_table', 'local_delegateaccount/list/delegations_table']);
    const root = document.querySelector(Selectors.regions.manage);
    root.addEventListener('click', (event) => {
        const link = event.target.closest(Selectors.actions.tab);
        if (link) {
            event.preventDefault();
            openTab(root, link);
        }
    });
    return start(root.querySelector(Selectors.regions.panel));
};
