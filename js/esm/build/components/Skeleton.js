import{DEFAULT_PAGE_SIZE as l}from"../common/paging";import{jsx as e,jsxs as r}from"react/jsx-runtime";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The shape of what is loading: bars in the place of the texts of a row.
 *
 * @module     local_delegateaccount/components/Skeleton
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const m=a=>Array.from({length:Math.min(a||l,l)},(s,n)=>n);function p({width:a=75}){return e("span",{className:`placeholder w-${a}`})}function t(){return r("span",{className:"d-flex flex-column",children:[e("span",{className:"placeholder w-75"}),e("span",{className:"placeholder w-50 small"})]})}export{p as Bar,t as NameBars,m as skeletonRows};
