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
 * The session permissions of many delegations at once: add, change or remove overrides on all of them, or copy the
 * overrides of one delegation to all of them. The server writes them in bounded batches, so the selection can be every
 * delegation that matches a list.
 *
 * The dialog keeps one size and shows its lists from the start: the capabilities of the site, narrowed as one types, and
 * the delegations to copy from.
 *
 * @module     local_delegateaccount/local/permissions/bulk
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import ModalEvents from 'core/modal_events';
import ModalSaveCancel from 'core/modal_save_cancel';
import Notification from 'core/notification';
import {getString, getStrings} from 'core/str';
import Templates from 'core/templates';
import {
    ALLOW,
    INHERIT,
    PERMISSIONS,
    PROHIBIT,
    matches,
    permissionNames,
    words,
} from 'local_delegateaccount/local/permissions/capabilities';
import {bindChoices, bindSources, drawChoices} from 'local_delegateaccount/local/permissions/choices';
import {bindOptions} from 'local_delegateaccount/local/permissions/options';
import {getPermissions, updatePermissions} from 'local_delegateaccount/local/permissions/repository';
import Selectors from 'local_delegateaccount/local/permissions/selectors';
import {confirmWeaken, needsWeakenConfirmation} from 'local_delegateaccount/local/ui/confirm';
import {describeError, toast} from 'local_delegateaccount/local/ui/feedback';

/** How many capabilities the list shows at once; typing narrows it. */
const LIMIT = 60;

/** Identifier of the fields of the dialog. Only one is open at a time. */
const ID = 'lda-bulk';

/** The strings of the dialog. */
const STRINGS = ['bulk_remove', 'bulk_add', 'bulk_added', 'bulk_search_noresults'];

class BulkDialog {
    /**
     * Creates the dialog.
     *
     * @param {Modal} modal The dialog of Moodle.
     * @param {Object} selection The delegations, as the web service takes them.
     * @param {Function} onApplied Called after the changes are saved.
     */
    constructor(modal, selection, onApplied) {
        this.modal = modal;
        this.root = modal.getRoot()[0];
        this.selection = selection;
        this.onApplied = onApplied;
        this.save = this.root.querySelector(Selectors.actions.save);
        this.changes = new Map();
        this.capabilities = new Map();
        this.mode = 'change';
        this.source = null;
    }

    /**
     * An element of the dialog.
     *
     * @param {string} selector One of the selectors of the session permissions.
     * @returns {HTMLElement}
     */
    find(selector) {
        return this.root.querySelector(selector);
    }

    /**
     * Loads the capabilities and the delegations, and wires the dialog.
     *
     * @returns {Promise<void>}
     */
    async init() {
        const [data, names, strings] = await Promise.all([
            getPermissions(0),
            permissionNames(),
            getStrings(STRINGS.map((key) => ({key, component: 'local_delegateaccount'}))),
        ]);
        this.capabilities = new Map(data.capabilities.map((capability) => [capability.name, capability]));
        this.names = names;
        [this.remove, this.add, this.added, this.nomatch] = strings;

        bindChoices(
            this.find(Selectors.regions.capabilitySearch),
            this.find(Selectors.regions.capabilityChoices),
            () => this.drawCapabilities(),
            (name) => this.toggle(name)
        );
        bindOptions(this.find(Selectors.regions.changes), (name, permission) => this.changes.set(name, permission));
        this.root.addEventListener('click', (event) => this.click(event));
        this.modal.getRoot().on(ModalEvents.save, (event) => {
            event.preventDefault();
            this.apply().catch(Notification.exception);
        });
        await Promise.all([
            this.drawCapabilities(),
            this.drawChanges(),
            bindSources(this.root, 0, (delegation) => {
                this.source = delegation;
                this.refresh();
            }),
        ]);
    }

    /**
     * Answers the clicks on the modes and on the buttons that take a change out.
     *
     * @param {Event} event The click.
     */
    click(event) {
        const mode = event.target.closest(Selectors.actions.mode);
        const discard = event.target.closest(Selectors.actions.discardChange);
        if (mode) {
            this.setMode(mode.dataset.mode);
        } else if (discard) {
            this.toggle(discard.closest(Selectors.regions.capability).dataset.capability);
            this.find(Selectors.regions.capabilitySearch).focus();
        }
    }

    /**
     * Shows what one of the two modes needs.
     *
     * @param {string} mode change or copy.
     */
    setMode(mode) {
        this.mode = mode;
        this.root.querySelectorAll(Selectors.actions.mode).forEach((button) => {
            const chosen = button.dataset.mode === mode;
            button.classList.toggle('active', chosen);
            button.setAttribute('aria-pressed', String(chosen));
        });
        this.find(Selectors.regions.change).hidden = mode !== 'change';
        this.find(Selectors.regions.copy).hidden = mode !== 'copy';
        this.refresh();
    }

    /**
     * Writes how many changes there are, and whether there is anything to apply.
     */
    refresh() {
        const count = this.find(Selectors.regions.changeCount);
        count.textContent = this.changes.size;
        count.hidden = this.changes.size === 0;
        this.save.disabled = this.mode === 'change' ? this.changes.size === 0 : this.source === null;
    }

    /**
     * Draws the capabilities that match the search, the ones chosen marked.
     *
     * @returns {Promise<void>}
     */
    async drawCapabilities() {
        const typed = words(this.find(Selectors.regions.capabilitySearch).value);
        const found = Array.from(this.capabilities.values()).filter((capability) => matches(capability, typed)).slice(0, LIMIT);
        await drawChoices(this.find(Selectors.regions.capabilityChoices), found.map(({name, label, componentlabel}) => ({
            key: name,
            title: label,
            detail: `${name} · ${componentlabel}`,
            selected: this.changes.has(name),
            mark: this.changes.has(name) ? this.added : this.add,
        })), this.nomatch);
    }

    /**
     * Draws the changes, each with its new permission.
     *
     * @returns {Promise<void>}
     */
    async drawChanges() {
        this.refresh();
        // Removing the override is the last thing offered, after the three permissions.
        const offered = [
            ...PERMISSIONS.filter(({value}) => value !== INHERIT),
            ...PERMISSIONS.filter(({value}) => value === INHERIT),
        ];
        const takeout = await getString('remove');
        const changes = await Promise.all(Array.from(this.changes, async([name, permission]) => {
            const {label, canallow} = this.capabilities.get(name);
            return {
                name,
                label,
                removelabel: `${takeout}: ${label}`,
                grouplabel: await getString('perm_permission_for', 'local_delegateaccount', label),
                options: offered.map(({value, tone}) => ({
                    value,
                    tone,
                    label: value === INHERIT ? this.remove : this.names[value],
                    checked: value === permission,
                    disabled: value === ALLOW && !canallow,
                    hint: '',
                })),
            };
        }));
        const {html, js} = await Templates.renderForPromise('local_delegateaccount/permissions/changes', {
            haschanges: changes.length > 0,
            changes,
        });
        Templates.replaceNodeContents(this.find(Selectors.regions.changes), html, js);
    }

    /**
     * Adds a capability to the changes, or takes it out.
     *
     * @param {string} name Name of the capability.
     */
    toggle(name) {
        if (!this.changes.delete(name)) {
            this.changes.set(name, PROHIBIT);
        }
        Promise.all([this.drawCapabilities(), this.drawChanges()]).catch(Notification.exception);
    }

    /**
     * What the web service takes: the changes, or the delegation to copy from.
     *
     * @returns {Object}
     */
    request() {
        if (this.mode === 'copy') {
            const replace = this.find(`input[name="${ID}-replace"]:checked`).value === '1';
            return {selection: this.selection, copyfrom: this.source.id, replace};
        }
        return {
            selection: this.selection,
            changes: Array.from(this.changes, ([capability, permission]) => ({capability, permission})),
        };
    }

    /**
     * Applies the changes. Lifting a restriction of the site is only applied once the person confirms it a second time.
     *
     * @returns {Promise<void>}
     */
    async apply() {
        const alert = this.find(Selectors.regions.error);
        const args = this.request();
        const send = async(confirmweaken) => {
            const {count} = await updatePermissions(args, confirmweaken);
            this.modal.destroy();
            await this.onApplied();
            await toast(await getString(count === 1 ? 'bulk_applied_one' : 'bulk_applied', 'local_delegateaccount', count));
        };
        this.save.disabled = true;
        alert.hidden = true;
        try {
            await send(false);
        } catch (error) {
            this.save.disabled = false;
            if (needsWeakenConfirmation(error)) {
                await confirmWeaken({text: describeError(error), trigger: this.save, action: () => send(true)});
            } else {
                alert.textContent = describeError(error);
                alert.hidden = false;
            }
        }
    }
}

/**
 * Opens the dialog that changes the session permissions of many delegations.
 *
 * @param {Object} options What the dialog acts on.
 * @param {Object} options.selection The delegations, as the web services take them.
 * @param {number} options.count How many they are.
 * @param {HTMLElement} options.trigger Element that gets the focus back.
 * @param {Function} options.onApplied Called after the changes are saved.
 * @returns {Promise<void>}
 */
export const openBulkPermissions = async({selection, count, trigger, onApplied}) => {
    const one = count === 1;
    const component = 'local_delegateaccount';
    const [[title, save], body] = await Promise.all([
        getStrings([
            {key: one ? 'bulk_permissions_title_one' : 'bulk_permissions_title', component, param: count},
            {key: one ? 'apply_to_one' : 'apply_to_count', component, param: count},
        ]),
        Templates.render('local_delegateaccount/permissions/bulk', {id: ID, copyonly: false}),
    ]);
    const modal = await ModalSaveCancel.create({
        title,
        body,
        large: true,
        buttons: {save},
        removeOnClose: true,
        returnElement: trigger,
    });
    await new BulkDialog(modal, selection, onApplied).init();
    await modal.show();
};
