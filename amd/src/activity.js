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
 * What was done through one delegation, newest first, narrowed by a search (words of the component, the action or the event)
 * and by a menu of the date whose two days never go the wrong way round.
 *
 * @module     local_delegateaccount/activity
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {prefetchTemplates} from 'core/prefetch';
import {getStrings} from 'core/str';
import {orderedDays, periodOf, periods, today} from 'local_delegateaccount/local/activity/period';
import {getActivity} from 'local_delegateaccount/local/activity/repository';
import Selectors from 'local_delegateaccount/local/activity/selectors';
import List from 'local_delegateaccount/local/list/list';
import {closeMenu, paintMenu} from 'local_delegateaccount/local/ui/filter_menu';

/** Template of the events. */
const TEMPLATE = 'local_delegateaccount/activity/table';

/**
 * Wires the menu of the date.
 *
 * @param {HTMLElement} menu The menu.
 * @param {List} list The list it narrows.
 * @param {{range: string, since: string, until: string}} texts What the menu says of two days, or of one of them.
 * @param {string} timezone The time zone the usual periods are counted in.
 * @returns {Function} Writes what the menu says.
 */
const bindDateMenu = (menu, list, texts, timezone) => {
    const from = menu.querySelector(Selectors.regions.dateFrom);
    const to = menu.querySelector(Selectors.regions.dateTo);
    const narrow = ([datefrom, dateto]) => list.update({datefrom, dateto, page: 0});
    let chosen = '';

    const write = () => {
        const {datefrom, dateto} = list.state;
        const preset = periodOf(datefrom, dateto, chosen, today(timezone));
        let value = '';
        if (preset) {
            value = menu.querySelector(`[data-preset="${preset}"]`).textContent.trim();
        } else if (datefrom && dateto) {
            value = texts.range.replace('{from}', datefrom).replace('{to}', dateto);
        } else if (datefrom || dateto) {
            value = (datefrom ? texts.since : texts.until).replace('{n}', datefrom || dateto);
        }
        from.value = datefrom;
        to.value = dateto;
        paintMenu(menu, value);
    };

    menu.addEventListener('click', (event) => {
        const preset = event.target.closest(Selectors.actions.preset);
        if (preset) {
            closeMenu(menu);
            chosen = preset.dataset.preset;
            narrow(periods(today(timezone))[chosen]);
            // The list is not drawn again when the period chosen has the same days as the one before.
            write();
        } else if (event.target.closest(Selectors.actions.clearMenu)) {
            closeMenu(menu);
            narrow(['', '']);
        }
    });
    from.addEventListener('change', () => narrow(orderedDays(from.value, list.state.dateto, 'from')));
    to.addEventListener('change', () => narrow(orderedDays(list.state.datefrom, to.value, 'to')));

    return write;
};

/**
 * Starts the activity report.
 *
 * @param {string} selector Selector of the element of the list.
 * @returns {Promise<List>}
 */
export const init = async(selector) => {
    prefetchTemplates([TEMPLATE]);
    const root = document.querySelector(selector);
    const {delegationid, timezone} = JSON.parse(root.dataset.config);
    const [range, since, until, title, text, nolog] = await getStrings([
        {key: 'filter_date_range', component: 'local_delegateaccount', param: {from: '{from}', to: '{to}'}},
        {key: 'filter_date_since', component: 'local_delegateaccount', param: '{n}'},
        {key: 'filter_date_until', component: 'local_delegateaccount', param: '{n}'},
        {key: 'activity_empty_title', component: 'local_delegateaccount'},
        {key: 'activity_empty_text', component: 'local_delegateaccount'},
        {key: 'activity_nolog', component: 'local_delegateaccount'},
    ]);
    let haslog = true;
    let paint = null;
    const list = new List(root, {
        template: TEMPLATE,
        defaults: {datefrom: '', dateto: '', search: '', page: 0, perpage: 12},
        filters: ['search', 'datefrom', 'dateto'],
        fetch: async(state) => {
            const response = await getActivity({delegationid, ...state});
            haslog = response.haslog;
            return response;
        },
        empty: () => ({icon: 'i/log', title, text: haslog ? text : nolog}),
        onRender: () => paint(),
    });
    paint = bindDateMenu(root.querySelector(Selectors.regions.dateMenu), list, {range, since, until}, timezone);
    await list.init();
    return list;
};
