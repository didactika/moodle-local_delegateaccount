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
 * A list of delegations, of one person or of everyone, and what can be done to one or to many of them: change their period,
 * change or copy their session permissions, and revoke them.
 *
 * @module     local_delegateaccount/local/delegations/list
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {getString, getStrings} from 'core/str';
import {confirmRevoke, openPeriod, showResult} from 'local_delegateaccount/local/delegations/actions';
import {onDelegationsChanged} from 'local_delegateaccount/local/delegations/events';
import {getDelegationIds, getDelegations} from 'local_delegateaccount/local/delegations/repository';
import Selectors from 'local_delegateaccount/local/delegations/selectors';
import List from 'local_delegateaccount/local/list/list';
import {openBulkPermissions} from 'local_delegateaccount/local/permissions/bulk';
import {describeError, toast} from 'local_delegateaccount/local/ui/feedback';

/**
 * The delegations an action on the selection reaches. When every matching delegation was chosen, the server says which ones
 * can still be changed, within the limit of records per bulk action.
 *
 * @param {List} list The list.
 * @returns {Promise<number[]>} Delegation identifiers.
 */
const selectedIds = async(list) => {
    const {all, delegationids, filters} = list.selection();
    if (!all) {
        return delegationids;
    }
    const {ids, error} = await getDelegationIds(filters);
    if (error) {
        throw new Error(error);
    }
    return ids;
};

/**
 * Reads the list again once an action on it is done, with nothing selected.
 *
 * @param {List} list The list.
 * @returns {Promise<void>}
 */
const refresh = async(list) => {
    list.clearSelection();
    await list.load();
};

/**
 * Does what a button of the list says, to its delegation or to the selection.
 *
 * @param {List} list The list.
 * @param {number} realuserid The authorised user of the list, or zero for everyone.
 * @param {HTMLElement} trigger The button.
 * @returns {Promise<void>}
 */
const act = async(list, realuserid, trigger) => {
    const {action, id} = trigger.dataset;
    const ids = () => (id ? [Number(id)] : selectedIds(list));
    switch (action) {
        case 'edit':
        case 'bulk-edit':
            openPeriod({
                realuserid,
                ids: await ids(),
                trigger,
                onDone: async(result) => {
                    await refresh(list);
                    await showResult(result);
                },
            });
            break;
        case 'revoke':
        case 'bulk-revoke':
            await confirmRevoke({
                ids: await ids(),
                trigger,
                onDone: async(count) => {
                    await refresh(list);
                    await toast(await getString('revoked_count', 'local_delegateaccount', count));
                },
            });
            break;
        case 'bulk-permissions':
            await openBulkPermissions({
                selection: list.selection(),
                count: list.selectionCount(),
                trigger,
                onApplied: () => refresh(list),
            });
            break;
    }
};

/**
 * Starts a list of delegations.
 *
 * @param {HTMLElement} root Element of the list.
 * @returns {Promise<List>}
 */
export const init = async(root) => {
    const {realuserid, status, canbulk} = JSON.parse(root.dataset.config);
    const filters = (state) => ({realuserid, status: state.status, search: state.search});
    const [title, text] = await getStrings([
        {key: 'empty_delegations_title', component: 'local_delegateaccount'},
        {key: 'empty_delegations_text', component: 'local_delegateaccount'},
    ]);
    const list = new List(root, {
        template: 'local_delegateaccount/list/delegations_table',
        defaults: {search: '', status, sort: 'account', direction: 'asc', page: 0, perpage: 12},
        fetch: (state) => getDelegations({
            filters: filters(state),
            sort: state.sort,
            direction: state.direction,
            page: state.page,
            perpage: state.perpage,
        }),
        selectionFilters: filters,
        context: (rows) => ({rows, showrealuser: !realuserid, canselect: canbulk}),
        empty: () => ({icon: 'i/users', title, text}),
    });
    root.addEventListener('click', (event) => {
        const button = event.target.closest(Selectors.actions.any);
        if (button) {
            act(list, realuserid, button).catch((error) => toast(describeError(error), 'danger'));
        }
    });
    onDelegationsChanged(root, () => list.load());
    await list.init();
    return list;
};
