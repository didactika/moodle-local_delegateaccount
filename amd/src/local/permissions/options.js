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
 * The segmented control that chooses the permission of a capability.
 *
 * @module     local_delegateaccount/local/permissions/options
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Selectors from 'local_delegateaccount/local/permissions/selectors';

/** Where each arrow moves, as in any radio group. */
const STEPS = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1};

/**
 * Marks one option of a control as the chosen one, in the colour of its permission.
 *
 * @param {HTMLElement} chosen The option.
 */
const paint = (chosen) => {
    chosen.parentElement.querySelectorAll(Selectors.regions.option).forEach((option) => {
        const checked = option === chosen;
        const tone = `btn-outline-${option.dataset.tone}`;
        option.classList.remove('btn-outline-secondary', tone);
        option.classList.add(checked ? tone : 'btn-outline-secondary');
        option.classList.toggle('active', checked);
        option.setAttribute('aria-checked', String(checked));
        option.tabIndex = checked ? 0 : -1;
    });
};

/**
 * Makes the controls of a part of the page work, with the mouse and with the arrow keys.
 *
 * @param {HTMLElement} root Element with the controls.
 * @param {Function} onChoose Called with the name of the capability, the permission chosen and the row of the capability.
 */
export const bindOptions = (root, onChoose) => {
    const choose = (option) => {
        const row = option.closest(Selectors.regions.capability);
        paint(option);
        onChoose(row.dataset.capability, Number(option.dataset.permission), row);
    };
    root.addEventListener('click', (event) => {
        const option = event.target.closest(Selectors.regions.option);
        if (option) {
            choose(option);
        }
    });
    root.addEventListener('keydown', (event) => {
        const option = event.target.closest(Selectors.regions.option);
        const step = STEPS[event.key];
        if (!option || !step) {
            return;
        }
        event.preventDefault();
        const options = Array.from(option.parentElement.querySelectorAll(`${Selectors.regions.option}:not([disabled])`));
        const next = options[(options.indexOf(option) + step + options.length) % options.length];
        next.focus();
        choose(next);
    });
};
