/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Tests of the periods of the menu of the date.
 *
 * @module     local_delegateaccount/tests/period
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {orderedDays, periods} from '../src/common/period';

describe('period', () => {
    const today = new Date(2026, 11, 16);

    it('counts the periods back from today', () => {
        expect(periods('', '', today)).toEqual({
            today: ['2026-12-16', '2026-12-16'],
            week: ['2026-12-10', '2026-12-16'],
            month: ['2026-12-01', '2026-12-16'],
            last30: ['2026-11-17', '2026-12-16'],
        });
    });

    it('keeps the periods inside the days of the delegation', () => {
        const {week, last30} = periods('2026-12-12', '2026-12-14', today);
        expect(week).toEqual(['2026-12-12', '2026-12-14']);
        expect(last30).toEqual(['2026-12-12', '2026-12-14']);
    });

    it('moves the other day when the order of the two would be wrong', () => {
        expect(orderedDays('2026-12-10', '2026-12-05', 'from')).toEqual(['2026-12-10', '2026-12-10']);
        expect(orderedDays('2026-12-10', '2026-12-05', 'to')).toEqual(['2026-12-05', '2026-12-05']);
        expect(orderedDays('2026-12-01', '2026-12-05', 'to')).toEqual(['2026-12-01', '2026-12-05']);
        expect(orderedDays('', '2026-12-05', 'to')).toEqual(['', '2026-12-05']);
    });
});
