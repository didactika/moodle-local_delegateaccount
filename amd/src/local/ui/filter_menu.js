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
 * The menus that filter a list: a button with the shape of a select that opens its own menu. It closes with a click outside
 * it or with Escape, and once a value is chosen the button says it and a cross that clears it takes the place of its arrow.
 *
 * @module     local_delegateaccount/local/ui/filter_menu
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Selectors from 'local_delegateaccount/local/ui/selectors';

let registered = false;

/**
 * Opens or closes a menu.
 *
 * @param {HTMLElement} filter Element with data-region="select-filter".
 * @param {boolean} show Whether it opens.
 */
export const toggleMenu = (filter, show) => {
    filter.querySelector(Selectors.regions.menu).hidden = !show;
    filter.querySelector(Selectors.actions.toggleMenu).setAttribute('aria-expanded', String(show));
};

/**
 * Closes a menu and gives the focus back to its button.
 *
 * @param {HTMLElement} filter Element with data-region="select-filter".
 */
export const closeMenu = (filter) => {
    if (filter.querySelector(Selectors.regions.menu)) {
        toggleMenu(filter, false);
    }
    filter.querySelector(Selectors.actions.toggleMenu).focus();
};

/**
 * Writes what a menu says: its name while nothing is chosen, or what is chosen, tinted and with the cross that clears it.
 *
 * @param {HTMLElement} filter Element with data-region="select-filter".
 * @param {string} value What is chosen, empty for nothing.
 */
export const paintMenu = (filter, value) => {
    const button = filter.querySelector(Selectors.actions.toggleMenu);
    const active = value !== '';
    button.textContent = value || button.dataset.label;
    button.setAttribute('aria-label', active ? `${button.dataset.label}: ${value}` : button.dataset.label);
    button.classList.toggle('border-primary', active);
    filter.querySelector(Selectors.actions.clearMenu).hidden = !active;
};

/**
 * The menu that is open, if any.
 *
 * @returns {HTMLElement|null} Element with data-region="select-filter".
 */
const openFilter = () => document.querySelector(`${Selectors.regions.filterMenu} > ${Selectors.regions.openMenu}`)
    ?.closest(Selectors.regions.filterMenu) ?? null;

/**
 * Makes the menus of the page open and close. A menu whose list is built by its screen opens itself.
 */
export const init = () => {
    if (registered) {
        return;
    }
    registered = true;
    document.addEventListener('click', (event) => {
        const button = event.target.closest(Selectors.actions.toggleMenu);
        const filter = button?.closest(Selectors.regions.filterMenu);
        const menu = filter?.querySelector(Selectors.regions.menu);
        if (menu) {
            toggleMenu(filter, menu.hidden);
        }
    });
    document.addEventListener('pointerdown', (event) => {
        const filter = openFilter();
        if (filter && !filter.contains(event.target)) {
            toggleMenu(filter, false);
        }
    });
    document.addEventListener('keydown', (event) => {
        const filter = event.key === 'Escape' ? openFilter() : null;
        if (filter) {
            event.preventDefault();
            closeMenu(filter);
        }
    });
};
