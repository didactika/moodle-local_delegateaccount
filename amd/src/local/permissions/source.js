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
 * The dialog that chooses one delegation to copy its session permissions from.
 *
 * @module     local_delegateaccount/local/permissions/source
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import ModalEvents from 'core/modal_events';
import ModalSaveCancel from 'core/modal_save_cancel';
import {getStrings} from 'core/str';
import Templates from 'core/templates';
import {bindSources} from 'local_delegateaccount/local/permissions/choices';
import Selectors from 'local_delegateaccount/local/permissions/selectors';

/**
 * Asks for a delegation.
 *
 * @param {HTMLElement} trigger Element that gets the focus back.
 * @param {number} exclude Delegation that cannot be chosen.
 * @returns {Promise<{id: number, label: string}|null>} The delegation, or null when none was chosen.
 */
export const chooseDelegation = async(trigger, exclude) => {
    const [[title, save], body] = await Promise.all([
        getStrings([
            {key: 'copy_from_delegation', component: 'local_delegateaccount'},
            {key: 'bulk_mode_copy', component: 'local_delegateaccount'},
        ]),
        Templates.render('local_delegateaccount/permissions/bulk', {id: 'lda-copy', copyonly: true}),
    ]);
    const modal = await ModalSaveCancel.create({
        title,
        body,
        large: true,
        buttons: {save},
        removeOnClose: true,
        returnElement: trigger,
    });
    const root = modal.getRoot()[0];
    const button = root.querySelector(Selectors.actions.save);
    button.disabled = true;
    let chosen = null;
    await bindSources(root, exclude, (delegation) => {
        chosen = delegation;
        button.disabled = false;
    });
    return new Promise((resolve) => {
        modal.getRoot().on(ModalEvents.save, () => resolve(chosen));
        modal.getRoot().on(ModalEvents.hidden, () => resolve(null));
        modal.show();
    });
};
