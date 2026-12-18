import{DEFAULT_PAGE_SIZE as d}from"../common/paging";import{Bar as e,NameBars as i,skeletonRows as r}from"./Skeleton";import{jsx as a,jsxs as s}from"react/jsx-runtime";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The permission editor while its texts are read: the skeleton of its introduction, its legend, its filters and its list,
 * so the screen is not empty and does not move when the editor comes.
 *
 * @module     local_delegateaccount/components/EditorPlaceholder
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const o=[0,1,2,3];function t(){return s("div",{className:"lda","aria-hidden":"true","data-region":"permission-editor-placeholder",children:[a(e,{}),a("ul",{className:"small","data-region":"legend",children:o.map(l=>a("li",{children:a(i,{})},l))}),a(e,{width:50}),s("div",{className:"d-grid gap-3",children:[a("div",{className:"table-toolbar",children:a("span",{className:"placeholder"})}),a("div",{className:"card",children:a("ul",{className:"list-group list-group-flush",children:r(d).map(l=>a("li",{className:"list-group-item",children:a(i,{})},l))})})]})]})}export{t as default};
