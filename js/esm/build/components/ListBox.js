import v from"./Empty";import y from"./Icon";import{describeError as u}from"../common/feedback";import N from"../hooks/useText";import{jsx as e,jsxs as s}from"react/jsx-runtime";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The box of a list, always as tall: its rows, the empty state, or the error that did not let them load, with the way
 * to try again.
 *
 * @module     local_delegateaccount/components/ListBox
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function x({ref:l,region:i="tablewrap",table:d,busy:m,error:r,onRetry:c,isEmpty:p,empty:b,onClear:o,surface:n,children:f}){const t=N();let a=e("div",{"data-region":"table",children:f});if(r!==null)a=e("div",{"data-region":"error",className:n,children:s("div",{className:"d-flex flex-column align-items-center gap-3 p-3",children:[e("div",{className:"alert alert-danger",role:"alert",children:t("error_loading",u(r))}),s("button",{type:"button",className:"btn btn-outline-secondary btn-sm","data-action":"retry",onClick:c,children:[e(y,{name:"i/reload"})," ",t("try_again")]})]})});else if(p){const g=o?{icon:"i/search",title:t("empty_search_title"),message:t("empty_search_text"),onClear:o}:b;a=e("div",{"data-region":"empty",className:n,children:e(v,{...g})})}return e("div",{ref:l,className:i==="tablewrap"?"table-responsive":void 0,"data-region":i,"data-table":d,"aria-busy":m||void 0,children:a})}export{x as default};
