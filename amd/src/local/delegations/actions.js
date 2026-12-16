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
 * What can be done to delegations, from a list or from the page of one of them: create them, change their period and revoke them.
 *
 * @module     local_delegateaccount/local/delegations/actions
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {getString, getStrings} from 'core/str';
import {notifyDelegationsChanged} from 'local_delegateaccount/local/delegations/events';
import {revokeDelegations} from 'local_delegateaccount/local/delegations/repository';
import {openForm} from 'local_delegateaccount/local/forms/modal_form';
import {confirm} from 'local_delegateaccount/local/ui/confirm';
import {toast} from 'local_delegateaccount/local/ui/feedback';

/**
 * Shows what a form says of its result, if it says anything.
 *
 * @param {{message: string, type: string}} result The result of the form.
 * @returns {Promise<void>}
 */
export const showResult = async({message, type}) => {
    if (message) {
        await toast(message, type || 'success');
    }
};

/**
 * Opens the form that creates delegations.
 *
 * @param {number} realuserid The authorised user they are for, or zero to choose several.
 * @param {HTMLElement} trigger Element that gets the focus back.
 */
export const openCreate = (realuserid, trigger) => openForm({
    formClass: 'local_delegateaccount\\form\\assign_dynamic_form',
    args: {realuserid},
    title: getString('create_delegations', 'local_delegateaccount'),
    trigger,
    onSubmitted: async(result) => {
        notifyDelegationsChanged(result);
        await showResult(result);
    },
});

/**
 * Opens the form that changes the period of one or several delegations.
 *
 * @param {Object} options What to change.
 * @param {number} options.realuserid The authorised user of the list, or zero for everyone.
 * @param {number[]} options.ids The delegations.
 * @param {HTMLElement} options.trigger Element that gets the focus back.
 * @param {Function} options.onDone Called with the result of the form.
 */
export const openPeriod = ({realuserid, ids, trigger, onDone}) => openForm({
    formClass: 'local_delegateaccount\\form\\bulk_edit_dynamic_form',
    args: {realuserid, delegationids: ids.join(',')},
    title: getString(ids.length === 1 ? 'edit_period' : 'edit_selected_delegations', 'local_delegateaccount'),
    trigger,
    onSubmitted: onDone,
});

/**
 * Asks before revoking delegations and revokes them.
 *
 * @param {Object} options What to revoke.
 * @param {number[]} options.ids The delegations.
 * @param {HTMLElement} options.trigger Element that gets the focus back.
 * @param {Function} options.onDone Called with how many were revoked.
 * @returns {Promise<void>}
 */
export const confirmRevoke = async({ids, trigger, onDone}) => {
    const one = ids.length === 1;
    const component = 'local_delegateaccount';
    const [title, text, button] = await getStrings([
        {key: one ? 'revoke_confirm_title_one' : 'revoke_confirm_title', component, param: ids.length},
        {key: 'revoke_confirm_text', component},
        {key: one ? 'revoke_confirm_button_one' : 'revoke_confirm_button', component, param: ids.length},
    ]);
    await confirm({
        title,
        text,
        button,
        trigger,
        action: async() => {
            const {revokedcount} = await revokeDelegations(ids);
            await onDone(revokedcount ?? ids.length);
        },
    });
};
