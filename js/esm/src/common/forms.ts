/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The dialogs of the Moodle forms of the plugin, which have no native ESM module yet. The forms that create and edit
 * delegations stay Moodle forms, as the design system asks.
 *
 * @module     local_delegateaccount/common/forms
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import Pending from '@moodle/lms/core/pending';
import {loadAmd} from './amd';
import type {Tone} from './feedback';

interface ModalFormEvents {
    LOADED: string;
    FORM_SUBMITTED: string;
}

interface ModalFormInstance {
    events: ModalFormEvents;
    modal: {getRoot(): ArrayLike<HTMLElement>};
    addEventListener(name: string, callback: (event: CustomEvent) => void): void;
    show(): Promise<void>;
}

type ModalFormClass = new (config: Record<string, unknown>) => ModalFormInstance;

/**
 * The date fields of Moodle forms fit a dialog: they wrap on a narrow screen and lose their inline margins.
 *
 * @param root The dialog.
 */
const normalise = (root: HTMLElement): void => {
    const narrow = window.matchMedia('(max-width: 575.98px)').matches;
    root.querySelectorAll<HTMLElement>('.fdate_selector, .fdate_time_selector').forEach((controls) => {
        controls.classList.toggle('flex-wrap', narrow);
        controls.classList.toggle('flex-nowrap', !narrow);
        Array.from(controls.children).forEach((control) => {
            control.classList.remove('mx-1', 'mx-2', 'ms-1', 'ms-2', 'me-1', 'me-2');
        });
    });
};

/** What a form of the plugin answers once it is saved. */
export interface FormResult {
    type?: Tone;
    message?: string;
}

/**
 * Open one of the Moodle forms of the plugin in a dialog.
 *
 * @param formClass Class of the dynamic form.
 * @param args Arguments of the form.
 * @param title Title of the dialog, the same words as the button that opens it.
 * @param trigger Element that gets the focus back.
 * @param onSubmitted Called with what the form answered.
 * @returns Resolves when the dialog is open.
 */
export const openForm = async(
    formClass: string,
    args: Record<string, string | number>,
    title: string,
    trigger: HTMLElement | null,
    onSubmitted: (result: FormResult) => void,
): Promise<void> => {
    const pending = new Pending('local_delegateaccount/forms:open');
    try {
        const ModalForm = await loadAmd<ModalFormClass>('core_form/modalform');
        const form = new ModalForm({modalConfig: {title, large: true}, formClass, args, returnFocus: trigger});
        form.addEventListener(form.events.LOADED, () => normalise(form.modal.getRoot()[0]));
        form.addEventListener(form.events.FORM_SUBMITTED, (event) => onSubmitted((event.detail || {}) as FormResult));
        await form.show();
    } finally {
        pending.resolve();
    }
};
