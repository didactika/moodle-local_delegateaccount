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
 * Opens the Moodle forms of the plugin in a dialog.
 *
 * @module     local_delegateaccount/local/forms/modal_form
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import ModalEvents from 'core/modal_events';
import ModalForm from 'core_form/modalform';
import {getString} from 'core/str';

/** @var {string[]} YUI modules that the scripts of a Moodle form with dates load once the form is in the page. */
const FORM_MODULES = ['mform', 'moodle-form-dateselector'];

/** @var {number} Milliseconds given to the scripts of the form to start, once their modules are loaded. */
const SETTLE_DELAY = 500;

/** @var {boolean} Whether a dialog is on its way, so that a double click opens only one. */
let opening = false;

/**
 * Keeps a dialog that is closed early in the page, hidden, until the scripts of its form have run: Moodle runs them when the
 * form arrives even if the dialog is gone, and they fail without it.
 *
 * @param {ModalForm} form The form, with its dialog already created.
 */
const removeWhenSettled = (form) => {
    const modal = form.modal;
    const root = modal.getRoot();
    const destroy = modal.destroy.bind(modal);
    let settled = false;
    let closed = false;
    let timer = 0;

    const settle = () => {
        settled = true;
        if (closed) {
            root.remove();
        }
    };

    modal.destroy = () => {
        if (settled && !closed) {
            destroy();
        } else if (!closed) {
            closed = true;
            modal.hide();
        }
    };

    root.on(ModalEvents.bodyRendered, () => window.Y.use(...FORM_MODULES, () => {
        timer = setTimeout(settle, SETTLE_DELAY);
    }));
    form.addEventListener(form.events.SUBMIT_BUTTON_PRESSED, () => {
        clearTimeout(timer);
        settled = false;
    });
    [form.events.CLIENT_VALIDATION_ERROR, form.events.FORM_SUBMITTED, form.events.ERROR].forEach((name) => {
        form.addEventListener(name, settle);
    });
};

/**
 * Opens one of the Moodle forms of the plugin in a dialog.
 *
 * @param {Object} options The form.
 * @param {string} options.formClass Class of the dynamic form.
 * @param {Object} options.args Arguments of the form.
 * @param {string|Promise<string>} options.title Title of the dialog, the same words as the button that opens it.
 * @param {HTMLElement} options.trigger Element that gets the focus back.
 * @param {Function} options.onSubmitted Called with the result of the form.
 */
export const openForm = async({formClass, args, title, trigger, onSubmitted}) => {
    if (opening) {
        return;
    }
    opening = true;
    try {
        const form = new ModalForm({
            modalConfig: {title, large: true},
            formClass,
            args,
            saveButtonText: getString('savechanges'),
            returnFocus: trigger,
        });
        form.addEventListener(form.events.LOADED, () => removeWhenSettled(form));
        form.addEventListener(form.events.FORM_SUBMITTED, (event) => onSubmitted(event.detail || {}));
        await form.show();
    } finally {
        opening = false;
    }
};
