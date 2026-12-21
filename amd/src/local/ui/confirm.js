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
 * Asks before an action that takes something away, and does it.
 *
 * @module     local_delegateaccount/local/ui/confirm
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import ModalEvents from 'core/modal_events';
import {getStrings} from 'core/str';
import ConfirmModal from 'local_delegateaccount/local/ui/confirm_modal';
import {describeError} from 'local_delegateaccount/local/ui/feedback';
import Selectors from 'local_delegateaccount/local/ui/selectors';

/**
 * Asks before an action, with the focus on Cancel. A failure of the action keeps the dialog open and says what happened.
 *
 * @param {Object} options The question.
 * @param {string} options.title What is asked, with the quantity.
 * @param {string} options.text What is lost and what is kept.
 * @param {string} options.button Name of the action.
 * @param {HTMLElement} options.trigger Element that gets the focus back.
 * @param {Function} options.action Does the action; a rejection keeps the dialog open with the error.
 * @param {string} [options.tone] Role of the tile and of the button: danger or warning.
 * @param {string} [options.icon] Icon of the tile.
 * @param {string} [options.acknowledge] Text of a box to tick before the action can be done.
 * @returns {Promise<void>}
 */
export const confirm = async({title, text, button, trigger, action, tone = 'danger', icon = 'i/risk_xss', acknowledge = ''}) => {
    const modal = await ConfirmModal.create({
        templateContext: {title, text, button, tone, icon, acknowledge},
        removeOnClose: true,
        returnElement: trigger,
    });
    const root = modal.getRoot()[0];
    const save = root.querySelector(Selectors.actions.save);
    const understood = root.querySelector(Selectors.dialog.acknowledge);
    const alert = root.querySelector(Selectors.dialog.error);
    understood?.addEventListener('change', () => {
        save.disabled = !understood.checked;
    });
    modal.getRoot().on(ModalEvents.save, async(event) => {
        event.preventDefault();
        save.disabled = true;
        alert.hidden = true;
        try {
            await action();
            modal.destroy();
        } catch (error) {
            alert.textContent = describeError(error);
            alert.hidden = false;
            save.disabled = false;
        }
    });
    modal.getRoot().on(ModalEvents.shown, () => root.querySelector(Selectors.actions.cancel).focus());
    await modal.show();
};

/**
 * Whether a call failed because it would lift restrictions of the site and must be confirmed first.
 *
 * @param {*} error The error of the call.
 * @returns {boolean}
 */
export const needsWeakenConfirmation = (error) => error?.errorcode === 'error_weakensite';

/**
 * The second confirmation asked before lifting restrictions of the site for some delegations, with a box to tick.
 *
 * @param {Object} options The question.
 * @param {string} options.text What is lifted, as the server said it.
 * @param {HTMLElement} options.trigger Element that gets the focus back.
 * @param {Function} options.action Does the action once confirmed.
 * @returns {Promise<void>}
 */
export const confirmWeaken = async({text, trigger, action}) => {
    const [title, button, acknowledge] = await getStrings(
        ['weaken_title', 'weaken_confirm', 'weaken_acknowledge'].map((key) => ({key, component: 'local_delegateaccount'}))
    );
    await confirm({title, text, button, trigger, action, tone: 'warning', icon: 'i/warning', acknowledge});
};
