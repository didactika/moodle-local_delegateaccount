/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The period a list is narrowed to: the usual ones, and two days in order.
 *
 * @module     local_delegateaccount/common/period
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/** The usual periods, in the order of their menu. */
export const PRESETS = ['today', 'week', 'month', 'last30'] as const;

/** One of the usual periods. */
export type Preset = (typeof PRESETS)[number];

/** Two days, as year-month-day; empty is no bound. */
export type Days = [from: string, to: string];

/**
 * A day as a date field writes it.
 *
 * @param date The day.
 * @returns The day, as year-month-day.
 */
const iso = (date: Date): string => [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
].join('-');

/**
 * The current day in a time zone, as a date whose local year, month and day are those of that day. A zone the browser
 * does not know gives the day of the browser.
 *
 * @param timezone The name of the zone.
 * @returns The day.
 */
export const today = (timezone: string): Date => {
    const now = new Date();
    try {
        const parts = new Intl.DateTimeFormat('en-CA', {timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit'})
            .formatToParts(now);
        const part = (type: Intl.DateTimeFormatPartTypes): number => Number(parts.find((item) => item.type === type)?.value);
        return new Date(part('year'), part('month') - 1, part('day'));
    } catch (error) {
        if (error instanceof RangeError) {
            return now;
        }
        throw error;
    }
};

/**
 * The usual periods, counted back from today. They keep their own days when the delegation is shorter: there is nothing
 * to list outside it, and the periods of a short one would all be the same otherwise.
 *
 * @param today The day they are counted from.
 * @returns The two days of each period.
 */
export const periods = (today: Date): Record<Preset, Days> => {
    const back = (days: number): string => iso(new Date(today.getFullYear(), today.getMonth(), today.getDate() - days));
    const until = iso(today);
    return {
        today: [until, until],
        week: [back(6), until],
        month: [iso(new Date(today.getFullYear(), today.getMonth(), 1)), until],
        last30: [back(29), until],
    };
};

/**
 * The usual period that two days are. Some days two periods are the same, as today and this month on the first of the
 * month: the one that was chosen is then the one.
 *
 * @param from The first day, or empty.
 * @param to The last day, or empty.
 * @param chosen The period chosen last, or empty.
 * @param today The day they are counted from.
 * @returns The period, if they are one.
 */
export const periodOf = (from: string, to: string, chosen: Preset | '', today: Date): Preset | undefined => {
    const usual = periods(today);
    const same = PRESETS.filter((key) => usual[key][0] === from && usual[key][1] === to);
    return same.find((key) => key === chosen) ?? same[0];
};

/**
 * Two days that bound a period, never the wrong way round: when the day just chosen passes the other one, the other
 * one moves to it.
 *
 * @param from The first day, or empty.
 * @param to The last day, or empty.
 * @param changed Which of the two was just chosen.
 * @returns The two days, in order.
 */
export const orderedDays = (from: string, to: string, changed: 'from' | 'to'): Days => {
    if (from === '' || to === '' || from <= to) {
        return [from, to];
    }
    return changed === 'from' ? [from, from] : [to, to];
};
