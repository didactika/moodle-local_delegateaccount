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
 * The web services of the session permissions.
 *
 * @module     local_delegateaccount/local/permissions/repository
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {call as fetchMany} from 'core/ajax';

/**
 * Reads the capabilities of the site, and the overrides of the site or of one delegation.
 *
 * @param {number} delegationid The delegation, or zero for the site.
 * @returns {Promise<{capabilities: Object[], overrides: Object[], site: Object[], canedit: boolean}>}
 */
export const getPermissions = (delegationid) => fetchMany([{
    methodname: 'local_delegateaccount_get_session_permissions',
    args: {delegationid},
}])[0];

/**
 * Saves changes to the overrides of the site or of one delegation.
 *
 * @param {number} delegationid The delegation, or zero for the site.
 * @param {Array<{capability: string, permission: number}>} changes The changes.
 * @param {boolean} confirmweaken Whether the person confirmed that restrictions of the site are lifted.
 * @returns {Promise<{overrides: Object[]}>}
 */
export const savePermissions = (delegationid, changes, confirmweaken) => fetchMany([{
    methodname: 'local_delegateaccount_save_session_permissions',
    args: {delegationid, changes, confirmweaken},
}])[0];

/**
 * Changes the overrides of many delegations, or copies the ones of a delegation to them.
 *
 * @param {Object} args The selection, and its changes or the delegation to copy from.
 * @param {boolean} confirmweaken Whether the person confirmed that restrictions of the site are lifted.
 * @returns {Promise<{count: number}>}
 */
export const updatePermissions = (args, confirmweaken) => fetchMany([{
    methodname: 'local_delegateaccount_update_session_permissions',
    args: {...args, confirmweaken},
}])[0];
