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
 * The web services of the accounts a person may open.
 *
 * @module     local_delegateaccount/local/accounts/repository
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {call as fetchMany} from 'core/ajax';

/**
 * Reads one page of the accounts the person may open now.
 *
 * @param {{search: string, page: number, perpage: number}} args The search and the page.
 * @returns {Promise<{total: number, rows: Object[]}>}
 */
export const getMyAccounts = ({search, page, perpage}) => fetchMany([{
    methodname: 'local_delegateaccount_get_my_accounts',
    args: {search, page, perpage},
}])[0];
