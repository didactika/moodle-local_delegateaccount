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
 * The source of the fields that choose people in the forms of the plugin: only the people a delegation may be created for.
 *
 * @module     local_delegateaccount/form_user_selector
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {render as renderTemplate} from 'core/templates';
import {searchUsers} from 'local_delegateaccount/local/forms/repository';

/** Web service of a field that does not name another one. */
const DEFAULT_METHOD = 'local_delegateaccount_get_delegated_account_options';

/**
 * Loads the people that match what was typed.
 *
 * @param {String} selector The selector of the auto complete element.
 * @param {String} query The query string.
 * @param {Function} callback A callback function receiving an array of results.
 * @param {Function} failure A function to call in case of failure, receiving the error message.
 * @returns {Promise<void>}
 */
export const transport = async(selector, query, callback, failure) => {
    const {ws = DEFAULT_METHOD, realuserid = 0} = document.querySelector(selector)?.dataset ?? {};
    try {
        const users = await searchUsers(ws, query, Number(realuserid));
        const labels = await Promise.all(users.map((user) => renderTemplate('core_user/form_user_selector_suggestion', {
            id: user.id,
            fullname: user.name,
            extrafields: [],
        })));
        callback(users.map((user, index) => ({...user, label: labels[index]})));
    } catch (error) {
        failure(error);
    }
};

/**
 * Turns the results into the options of the field.
 *
 * @param {String} selector The selector of the auto complete element.
 * @param {Array} results An array or results returned by {@see transport()}.
 * @returns {Array} New array of the selector options.
 */
export const processResults = (selector, results) => (
    Array.isArray(results) ? results.map(({id, label}) => ({value: id, label})) : results
);
