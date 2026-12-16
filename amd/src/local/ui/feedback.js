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
 * What the screens say after an action: the toast of its result, and the words of a failure.
 *
 * @module     local_delegateaccount/local/ui/feedback
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {add as addToast} from 'core/toast';

/**
 * Shows the result of an action in a toast.
 *
 * @param {string} message What happened.
 * @param {string} type success, info, warning or danger.
 * @returns {Promise<void>}
 */
export const toast = async(message, type = 'success') => {
    await addToast(message, {type, closeButton: true});
};

/**
 * What a failed call says.
 *
 * @param {*} error The error of the call.
 * @returns {string} Its message.
 */
export const describeError = (error) => {
    if (error && typeof error === 'object') {
        return error.message || error.error || String(error);
    }
    return String(error);
};
