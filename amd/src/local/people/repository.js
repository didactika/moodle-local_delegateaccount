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
 * The web services of the people of the management page.
 *
 * @module     local_delegateaccount/local/people/repository
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {call as fetchMany} from 'core/ajax';

/**
 * Reads one page of the people who may use delegated accounts, or of the ones who lost the permission.
 *
 * @param {Object} args The scope, the filters, the order and the page.
 * @returns {Promise<{total: number, counts: Object, rows: Object[]}>}
 */
export const getPeople = (args) => fetchMany([{methodname: 'local_delegateaccount_get_user_list', args}])[0];
