import w from"./PermissionOptions";import{ALLOW as t,INHERIT as r,PERMISSIONS as d}from"../common/capabilities";import C from"../hooks/useText";import{jsx as s,jsxs as i}from"react/jsx-runtime";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * One capability of the permission editor: its name, its technical name and risks, the permission of the site when
 * the delegation sets none, and the control that chooses its permission.
 *
 * @module     local_delegateaccount/components/CapabilityRow
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function _({capability:c,permission:n,changed:b,canedit:f,sitepermission:g,onChange:u}){const e=C(),{name:o,label:l,risks:y,canallow:p}=c,m=n===r?d.find(({value:a})=>a!==r&&a===g):void 0,x=d.map(({value:a,key:N,tone:h})=>({value:a,tone:h,label:e(N),disabled:!f||a===t&&!p&&n!==t,hint:a===t&&!p?e("cannotallow_hint"):void 0}));return i("li",{className:`list-group-item${b?" list-group-item-primary":""}`,"data-capability":o,children:[i("span",{className:"d-flex flex-column",children:[s("span",{className:"fw-semibold",children:l}),i("span",{className:"d-flex flex-wrap align-items-center gap-1 small text-muted",children:[s("span",{className:"me-1",children:o}),y.map(a=>s("span",{className:"badge badge-soft rounded-pill text-bg-warning",children:e(`core:risk${a}short`)},a)),m&&s("span",{className:"badge badge-soft rounded-pill text-bg-secondary",children:e("perm_site_value",e(m.key))})]})]}),s(w,{label:e("perm_permission_for",l),options:x,value:n,onChange:u})]})}export{_ as default};
