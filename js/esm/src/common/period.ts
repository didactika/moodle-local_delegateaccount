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
 * The usual periods, counted from today and kept inside the bounds.
 *
 * @param min The first day that can be chosen, or empty.
 * @param max The last day that can be chosen, or empty.
 * @param today The day they are counted from.
 * @returns The two days of each period.
 */
export const periods = (min: string, max: string, today = new Date()): Record<Preset, Days> => {
    const back = (days: number): string => iso(new Date(today.getFullYear(), today.getMonth(), today.getDate() - days));
    const clamp = (day: string): string => {
        if (min && day < min) {
            return min;
        }
        return max && day > max ? max : day;
    };
    const until = clamp(iso(today));
    return {
        today: [until, until],
        week: [clamp(back(6)), until],
        month: [clamp(iso(new Date(today.getFullYear(), today.getMonth(), 1))), until],
        last30: [clamp(back(29)), until],
    };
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
