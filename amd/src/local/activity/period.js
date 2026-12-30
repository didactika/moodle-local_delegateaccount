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
 * The current day in a time zone, as a date whose local year, month and day are those of that day. A zone the browser does not
 * know gives the day of the browser.
 *
 * @param {string} timezone The name of the zone.
 * @returns {Date} The day.
 */
export const today = (timezone) => {
    const now = new Date();
    try {
        const parts = new Intl.DateTimeFormat('en-CA', {timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit'})
            .formatToParts(now);
        const part = (type) => Number(parts.find((item) => item.type === type).value);
        return new Date(part('year'), part('month') - 1, part('day'));
    } catch (error) {
        if (error instanceof RangeError) {
            return now;
        }
        throw error;
    }
};

/**
 * The usual periods, counted back from today. They keep their own days when the delegation is shorter: there is nothing to list
 * outside it, and the periods of a short one would all be the same otherwise.
 *
 * @param {Date} today The day they are counted from.
 * @returns {Object<string, string[]>} The first and the last day of each period.
 */
export const periods = (today) => {
    const back = (days) => iso(new Date(today.getFullYear(), today.getMonth(), today.getDate() - days));
    const until = iso(today);
    return {
        today: [until, until],
        week: [back(6), until],
        month: [iso(new Date(today.getFullYear(), today.getMonth(), 1)), until],
        last30: [back(29), until],
    };
};

/**
 * The usual period that two days are. Some days two periods are the same, as today and this month on the first of the month: the
 * one that was chosen is then the one.
 *
 * @param {string} from The first day, or empty.
 * @param {string} to The last day, or empty.
 * @param {string} chosen The period chosen last, or empty.
 * @param {Date} today The day they are counted from.
 * @returns {string|undefined} The period, if they are one.
 */
export const periodOf = (from, to, chosen, today) => {
    const same = Object.entries(periods(today)).filter(([, days]) => days[0] === from && days[1] === to).map(([key]) => key);
    return same.includes(chosen) ? chosen : same[0];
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
