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
 * The web services of the delegations.
 *
 * @module     local_delegateaccount/local/delegations/repository
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {call as fetchMany} from 'core/ajax';

/**
 * Reads one page of the delegations, of one person or of everyone.
 *
 * @param {Object} args What to read.
 * @param {{realuserid: number, status: string, search: string}} args.filters What narrows the list.
 * @param {string} [args.sort] Column that orders it.
 * @param {string} [args.direction] asc or desc.
 * @param {number} [args.page] The page, from 0.
 * @param {number} [args.perpage] Rows per page.
 * @returns {Promise<{total: number, counts: Object, rows: Object[]}>}
 */
export const getDelegations = (args) => fetchMany([{methodname: 'local_delegateaccount_get_delegation_list', args}])[0];

/**
 * Reads which of the delegations that match some filters can still be changed.
 *
 * @param {{realuserid: number, status: string, search: string}} filters What narrows the list.
 * @returns {Promise<{ids: number[], error: string}>} The delegations, or why they are too many.
 */
export const getDelegationIds = (filters) => fetchMany([{
    methodname: 'local_delegateaccount_get_delegation_ids',
    args: {filters},
}])[0];

/**
 * Revokes delegations.
 *
 * @param {number[]} delegationids The delegations.
 * @returns {Promise<{revokedcount: number}>}
 */
export const revokeDelegations = (delegationids) => fetchMany([{
    methodname: 'local_delegateaccount_revoke_delegations',
    args: {delegationids, confirm: true},
}])[0];
