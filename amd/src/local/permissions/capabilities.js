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
 * The capabilities of the site and the four permissions an override can set, for the permission editor and the dialog of
 * many delegations.
 *
 * @module     local_delegateaccount/local/permissions/capabilities
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {getStrings} from 'core/str';

/** Not set: the override is removed. */
export const INHERIT = 0;
/** Allow. */
export const ALLOW = 1;
/** Prevent. */
export const PREVENT = -1;
/** Prohibit. */
export const PROHIBIT = -1000;

/** The permissions in the order they are offered, with the role of the colour of each one. */
export const PERMISSIONS = [
    {value: INHERIT, key: 'perm_notset', tone: 'secondary'},
    {value: ALLOW, key: 'permissionallow', tone: 'success'},
    {value: PREVENT, key: 'perm_prevent', tone: 'warning'},
    {value: PROHIBIT, key: 'permissionprohibit', tone: 'danger'},
];

/**
 * The names of the permissions, by value.
 *
 * @returns {Promise<Object<number, string>>}
 */
export const permissionNames = async() => {
    const names = await getStrings(PERMISSIONS.map(({key}) => ({key, component: 'local_delegateaccount'})));
    return Object.fromEntries(PERMISSIONS.map(({value}, index) => [value, names[index]]));
};

/**
 * Turns a list of overrides into a map.
 *
 * @param {Array<{capability: string, permission: number}>} overrides The overrides.
 * @returns {Map<string, number>} Permission by capability.
 */
export const toMap = (overrides) => new Map(overrides.map(({capability, permission}) => [capability, permission]));

/**
 * Splits a search into words.
 *
 * @param {string} text What was typed.
 * @returns {string[]} The words, in small letters.
 */
export const words = (text) => text.toLowerCase().split(/\s+/).filter(Boolean);

/**
 * Whether a capability matches what was typed: every word must be in its label, its name or its component.
 *
 * @param {Object} capability The capability.
 * @param {string[]} typed What was typed, in words.
 * @returns {boolean}
 */
export const matches = (capability, typed) => {
    const text = `${capability.label} ${capability.name} ${capability.componentlabel}`.toLowerCase();
    return typed.every((word) => text.includes(word));
};
