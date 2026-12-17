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
 * The accounts a person may open now, as cards, searched as they type.
 *
 * @module     local_delegateaccount/accounts
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {prefetchTemplates} from 'core/prefetch';
import {getStrings} from 'core/str';
import {getMyAccounts} from 'local_delegateaccount/local/accounts/repository';
import List from 'local_delegateaccount/local/list/list';

/** Template of the cards. */
const TEMPLATE = 'local_delegateaccount/accounts/cards';

/**
 * Starts the list of accounts.
 *
 * @param {string} selector Selector of the element of the list.
 * @returns {Promise<List>}
 */
export const init = async(selector) => {
    prefetchTemplates([TEMPLATE]);
    const [title, text] = await getStrings([
        {key: 'empty_mine_title', component: 'local_delegateaccount'},
        {key: 'empty_mine_text', component: 'local_delegateaccount'},
    ]);
    const list = new List(document.querySelector(selector), {
        template: TEMPLATE,
        defaults: {search: '', page: 0, perpage: 12},
        filters: ['search'],
        fetch: getMyAccounts,
        context: (rows) => ({rows: rows.map((row) => ({...row, user: {...row.user, size: 50}}))}),
        empty: () => ({icon: 'i/switch', title, text}),
    });
    await list.init();
    return list;
};
