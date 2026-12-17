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
 * The height of the box of a list: what is left of the window from where the box starts, less what comes under it in its card (the
 * pager), so on a computer the filters, the rows and the pager fit the window without scrolling the page.
 *
 * @module     local_delegateaccount/local/ui/fit_height
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/** The least height of a box, in pixels (18rem), however short the window is. */
const LEAST = 288;

/** The room left under a box, in pixels, for the margin of the page. */
const ROOM = 24;

/**
 * Gives a box the height the window leaves it, whatever it holds.
 *
 * @param {HTMLElement} box The box.
 */
const fit = (box) => {
    // A box in a tab that is not open has no place yet: it is measured when the tab opens.
    if (!box.offsetParent) {
        return;
    }
    const {top, bottom} = box.getBoundingClientRect();
    const below = (box.closest('.card') ?? box).getBoundingClientRect().bottom - bottom;
    const height = Math.max(LEAST, Math.floor(window.innerHeight - (top + window.scrollY) - below - ROOM));
    box.style.setProperty('--dd-table-h', `${height}px`);
};

/**
 * Fits a box to the window now, and again when the window changes size or what is above or under the box moves it.
 *
 * @param {HTMLElement} box The box.
 */
export const fitHeight = (box) => {
    const refit = () => window.requestAnimationFrame(() => fit(box));
    fit(box);
    window.addEventListener('resize', refit);
    const observer = new ResizeObserver(refit);
    [document.body, box, box.closest('.card')].filter(Boolean).forEach((element) => observer.observe(element));
};
