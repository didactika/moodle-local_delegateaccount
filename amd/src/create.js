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
 * The buttons of a page that create delegations, for several people or for one.
 *
 * @module     local_delegateaccount/create
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {openCreate} from 'local_delegateaccount/local/delegations/actions';
import Selectors from 'local_delegateaccount/local/delegations/selectors';

let registered = false;

/**
 * Wires the buttons.
 */
export const init = () => {
    if (registered) {
        return;
    }
    registered = true;
    document.addEventListener('click', (event) => {
        const button = event.target.closest(Selectors.actions.create);
        if (button) {
            event.preventDefault();
            openCreate(Number(button.dataset.realuserid || 0), button);
        }
    });
};
