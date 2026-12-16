import{openCreate as n}from"./common/delegations";import a from"./components/Icon";import u from"./components/Screen";import c from"./hooks/useText";import{jsx as r,jsxs as p}from"react/jsx-runtime";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The button that creates delegations, for several people or for one.
 *
 * @module     local_delegateaccount/CreateButton
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function i({realuserid:e}){const t=c();return p("button",{type:"button",className:"btn btn-primary","data-action":"local-delegateaccount-create",onClick:o=>void n(e,o.currentTarget,t),children:[r(a,{name:"t/add"})," ",t("create_delegations")]})}function m({icons:e,realuserid:t}){return r(u,{icons:e,children:r(i,{realuserid:t})})}export{m as default};
