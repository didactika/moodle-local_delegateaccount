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
 * What a list looks for in its markup.
 *
 * @module     local_delegateaccount/local/list/selectors
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

export default {
    regions: {
        search: '[data-region="search"]',
        wrap: ':is([data-region="tablewrap"], [data-region="cardwrap"])',
        table: '[data-region="table"]',
        empty: '[data-region="empty"]',
        error: '[data-region="error"]',
        perpage: '[data-region="perpage"]',
        range: '[data-region="range"]',
        statusMenu: '[data-menu="status"]',
        status: '[data-status]',
        statusCount: '[data-status-count]',
        sortable: 'th[data-sort]',
        focusKey: '[data-focuskey]',
        selectPage: '[data-region="selectpage"]',
        selectRow: '[data-region="selectrow"]',
        floatbar: '[data-region="floatbar"]',
        selectedCount: '[data-region="selectedcount"]',
    },
    actions: {
        any: '[data-action]',
        first: '[data-action="first"]',
        prev: '[data-action="prev"]',
        next: '[data-action="next"]',
        last: '[data-action="last"]',
        sort: '[data-action="sort"]',
        clearMenu: '[data-action="clear-menu"]',
        clearFilters: '[data-region="filters"] [data-action="clearfilters"]',
        selectAll: '[data-action="selectall"]',
    },
};
