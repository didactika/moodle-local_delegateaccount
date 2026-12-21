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
 * The web services of the forms that create delegations.
 *
 * @module     local_delegateaccount/local/forms/repository
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {call as fetchMany} from 'core/ajax';

/**
 * Searches the people a field offers.
 *
 * @param {string} methodname Web service of the field.
 * @param {string} query What was typed.
 * @param {number} realuserid The authorised user the delegations are for, or zero.
 * @returns {Promise<Array<{id: number, name: string}>>}
 */
export const searchUsers = (methodname, query, realuserid) => fetchMany([{methodname, args: {query, realuserid}}])[0];
