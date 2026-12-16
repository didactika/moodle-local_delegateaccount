import i from"@moodle/lms/core/pending";import{loadAmd as d}from"./amd";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The dialogs of the Moodle forms of the plugin, which have no native ESM module yet. The forms that create and edit
 * delegations stay Moodle forms, as the design system asks.
 *
 * @module     local_delegateaccount/common/forms
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const c=r=>{const t=window.matchMedia("(max-width: 575.98px)").matches;r.querySelectorAll(".fdate_selector, .fdate_time_selector").forEach(o=>{o.classList.toggle("flex-wrap",t),o.classList.toggle("flex-nowrap",!t),Array.from(o.children).forEach(n=>{n.classList.remove("mx-1","mx-2","ms-1","ms-2","me-1","me-2")})})},v=async(r,t,o,n,s)=>{const a=new i("local_delegateaccount/forms:open");try{const m=await d("core_form/modalform"),e=new m({modalConfig:{title:o,large:!0},formClass:r,args:t,returnFocus:n});e.addEventListener(e.events.LOADED,()=>c(e.modal.getRoot()[0])),e.addEventListener(e.events.FORM_SUBMITTED,l=>s(l.detail||{})),await e.show()}finally{a.resolve()}};export{v as openForm};
