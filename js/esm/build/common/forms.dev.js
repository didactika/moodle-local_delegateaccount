var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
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
import Pending from "@moodle/lms/core/pending";
import { loadAmd } from "./amd";
const normalise = /* @__PURE__ */ __name((root) => {
  const narrow = window.matchMedia("(max-width: 575.98px)").matches;
  root.querySelectorAll(".fdate_selector, .fdate_time_selector").forEach((controls) => {
    controls.classList.toggle("flex-wrap", narrow);
    controls.classList.toggle("flex-nowrap", !narrow);
    Array.from(controls.children).forEach((control) => {
      control.classList.remove("mx-1", "mx-2", "ms-1", "ms-2", "me-1", "me-2");
    });
  });
}, "normalise");
const openForm = /* @__PURE__ */ __name(async (formClass, args, title, trigger, onSubmitted) => {
  const pending = new Pending("local_delegateaccount/forms:open");
  try {
    const ModalForm = await loadAmd("core_form/modalform");
    const form = new ModalForm({ modalConfig: { title, large: true }, formClass, args, returnFocus: trigger });
    form.addEventListener(form.events.LOADED, () => normalise(form.modal.getRoot()[0]));
    form.addEventListener(form.events.FORM_SUBMITTED, (event) => onSubmitted(event.detail || {}));
    await form.show();
  } finally {
    pending.resolve();
  }
}, "openForm");
export {
  openForm
};
//# sourceMappingURL=forms.dev.js.map
