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

import ModalForm from 'core_form/modalform';
import {getString} from 'core/str';
import {normalise} from 'local_delegateaccount/local/forms/layout';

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
export const openForm = ({formClass, args, title, trigger, onSubmitted}) => {
    const form = new ModalForm({
        modalConfig: {title, large: true},
        formClass,
        args,
        saveButtonText: getString('savechanges'),
        returnFocus: trigger,
    });
    form.addEventListener(form.events.LOADED, () => normalise(form.modal.getRoot()[0]));
    form.addEventListener(form.events.FORM_SUBMITTED, (event) => onSubmitted(event.detail || {}));
    form.show();
};
