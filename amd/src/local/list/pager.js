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
 * The pager of a list: the rows per page, which rows are shown and the arrows.
 *
 * @module     local_delegateaccount/local/list/pager
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {getString} from 'core/str';
import Selectors from 'local_delegateaccount/local/list/selectors';

/** The sizes a page of a list may have, 0 being every row at once. */
export const PAGE_SIZES = [12, 24, 48, 96, 0];

/** The size a list starts with. */
export const DEFAULT_PAGE_SIZE = 12;

/** The rows the server sends when every row is asked for: a longer list is shown in pages of this size. */
export const MAX_ALL_ROWS = 1000;

/**
 * Brings a size read from the address to one the pager offers.
 *
 * @param {number} perpage The size asked for.
 * @param {number} fallback The size to use when it is not one of them.
 * @returns {number}
 */
export const pageSize = (perpage, fallback = DEFAULT_PAGE_SIZE) => (PAGE_SIZES.includes(perpage) ? perpage : fallback);

/**
 * Which rows a page shows: the first and the last, counted from 1, and the last page there is.
 *
 * @param {number} page The page, from 0.
 * @param {number} perpage Rows per page, 0 for all of them, up to MAX_ALL_ROWS.
 * @param {number} total How many rows there are.
 * @returns {{from: number, to: number, lastpage: number, start: number, end: number}}
 */
export const pageRange = (page, perpage, total) => {
    const size = perpage > 0 ? perpage : Math.max(Math.min(total, MAX_ALL_ROWS), 1);
    const lastpage = Math.max(0, Math.ceil(total / size) - 1);
    const start = Math.min(page, lastpage) * size;
    const end = Math.min(total, start + size);
    return {from: total ? start + 1 : 0, to: end, lastpage, start, end};
};

/**
 * Fits the sizes of a pager to a list: only the sizes smaller than the list are offered, besides all of it, and the select
 * always shows one of them, All when every row fits on the page.
 *
 * @param {HTMLSelectElement} select The select of the rows per page.
 * @param {number} perpage Rows per page, 0 for all of them.
 * @param {number} total How many rows there are.
 */
const fitPageSizes = (select, perpage, total) => {
    Array.from(select.options).forEach((option) => {
        const size = Number(option.value);
        option.hidden = size > 0 && size >= total;
    });
    select.value = perpage > 0 && perpage < total ? String(perpage) : '0';
};

/**
 * The page an arrow of the pager goes to.
 *
 * @param {string} action first, prev, next or last.
 * @param {number} page The page now, from 0.
 * @param {number} perpage Rows per page.
 * @param {number} total How many rows there are.
 * @returns {number|null} The page, or null when the action is not one of the pager.
 */
export const targetPage = (action, page, perpage, total) => {
    const {lastpage} = pageRange(page, perpage, total);
    const targets = {first: 0, prev: Math.max(0, page - 1), next: Math.min(lastpage, page + 1), last: lastpage};
    return Object.hasOwn(targets, action) ? targets[action] : null;
};

/**
 * Draws the pager.
 *
 * @param {HTMLElement} root Element of the list.
 * @param {number} page The page, from 0.
 * @param {number} perpage Rows per page, 0 for all of them.
 * @param {number} total How many rows there are.
 * @returns {Promise<void>}
 */
export const renderPager = async(root, page, perpage, total) => {
    const {from, to, lastpage} = pageRange(page, perpage, total);
    fitPageSizes(root.querySelector(Selectors.regions.perpage), perpage, total);
    root.querySelector(Selectors.actions.first).disabled = page === 0;
    root.querySelector(Selectors.actions.prev).disabled = page === 0;
    root.querySelector(Selectors.actions.next).disabled = page >= lastpage;
    root.querySelector(Selectors.actions.last).disabled = page >= lastpage;
    root.querySelector(Selectors.regions.range).textContent =
        await getString('pager_range', 'local_delegateaccount', {from, to, total});
};
