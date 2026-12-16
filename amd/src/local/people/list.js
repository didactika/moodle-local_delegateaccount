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
 * The people of the management page: the ones who may use delegated accounts, or the ones who lost the permission but keep
 * delegations, with the delegations each one has.
 *
 * @module     local_delegateaccount/local/people/list
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {getStrings} from 'core/str';
import {openCreate} from 'local_delegateaccount/local/delegations/actions';
import {onDelegationsChanged} from 'local_delegateaccount/local/delegations/events';
import List from 'local_delegateaccount/local/list/list';
import {getPeople} from 'local_delegateaccount/local/people/repository';

/**
 * Starts the list of people.
 *
 * @param {HTMLElement} root Element of the list.
 * @returns {Promise<List>}
 */
export const init = async(root) => {
    const {scope} = JSON.parse(root.dataset.config);
    const prefix = scope === 'historical' ? 'empty_historical_' : 'empty_authorised_';
    const [title, text] = await getStrings([
        {key: `${prefix}title`, component: 'local_delegateaccount'},
        {key: `${prefix}text`, component: 'local_delegateaccount'},
    ]);
    const list = new List(root, {
        template: 'local_delegateaccount/list/people_table',
        defaults: {search: '', status: '', sort: 'name', direction: 'asc', page: 0, perpage: 12},
        fetch: (state) => getPeople({scope, ...state}),
        empty: () => ({icon: 'i/users', title, text}),
    });
    root.addEventListener('click', (event) => {
        const button = event.target.closest('[data-action="create"]');
        if (button) {
            openCreate(Number(button.dataset.id), button);
        }
    });
    onDelegationsChanged(root, () => list.load());
    await list.init();
    return list;
};
