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
 * The periods the activity report is narrowed to: the usual ones, and two days chosen by hand.
 *
 * @module     local_delegateaccount/local/activity/period
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/**
 * A day as a date field writes it.
 *
 * @param {Date} date The day.
 * @returns {string} The day, as year-month-day.
 */
const iso = (date) => [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
].join('-');

/**
 * The usual periods, counted from today and kept inside the bounds of the delegation.
 *
 * @param {string} min The first day that can be chosen, or empty.
 * @param {string} max The last day that can be chosen, or empty.
 * @returns {Object<string, string[]>} The first and the last day of each period.
 */
export const periods = (min, max) => {
    const today = new Date();
    const back = (days) => new Date(today.getFullYear(), today.getMonth(), today.getDate() - days);
    const clamp = (day) => {
        if (min && day < min) {
            return min;
        }
        return max && day > max ? max : day;
    };
    const starts = {
        today,
        week: back(6),
        month: new Date(today.getFullYear(), today.getMonth(), 1),
        last30: back(29),
    };
    return Object.fromEntries(Object.entries(starts).map(([key, start]) => [key, [clamp(iso(start)), clamp(iso(today))]]));
};

/**
 * Two days that bound a period, never the wrong way round: when the day just chosen passes the other one, the other one moves to
 * it.
 *
 * @param {string} from The first day, or empty.
 * @param {string} to The last day, or empty.
 * @param {string} changed Which of the two was just chosen: from or to.
 * @returns {string[]} The two days, in order.
 */
export const orderedDays = (from, to, changed) => {
    if (from === '' || to === '' || from <= to) {
        return [from, to];
    }
    return changed === 'from' ? [from, from] : [to, to];
};
