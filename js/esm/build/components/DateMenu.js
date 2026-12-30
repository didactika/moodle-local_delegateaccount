import{useState as x}from"react";import y from"./FilterMenu";import{PRESETS as N,orderedDays as u,periodOf as $,periods as h,today as v}from"../common/period";import D from"../hooks/useText";import{jsx as l,jsxs as m}from"react/jsx-runtime";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The menu of a date: the usual periods and, under them, the two days for any other one, which never go the wrong way
 * round.
 *
 * @module     local_delegateaccount/components/DateMenu
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function F({label:n,from:t,to:a,min:d,max:f,timezone:p,onChange:o}){const r=D(),[b,_]=x(""),c=$(t,a,b,v(p));let s="";return c?s=r(`filter_date_${c}`):t&&a?s=r("filter_date_range",{from:t,to:a}):(t||a)&&(s=r(t?"filter_date_since":"filter_date_until",t||a)),l(y,{name:"date",label:n,value:s,onClear:()=>o(["",""]),children:({id:i,close:g})=>m("div",{id:i,"data-region":"menu",role:"group","aria-label":n,children:[N.map(e=>l("button",{type:"button",className:"dropdown-item","data-preset":e,onClick:()=>{g(),_(e),o(h(v(p))[e])},children:r(`filter_date_${e}`)},e)),l("hr",{}),m("div",{className:"d-flex flex-wrap gap-2 px-3 pt-2 pb-3",children:[m("div",{className:"flex-fill",children:[l("label",{className:"form-label mb-1",htmlFor:`${i}-from`,children:r("activity_filter_datefrom")}),l("input",{className:"form-control form-control-sm",type:"date",id:`${i}-from`,value:t,min:d,max:f,onChange:e=>o(u(e.target.value,a,"from"))})]}),m("div",{className:"flex-fill",children:[l("label",{className:"form-label mb-1",htmlFor:`${i}-to`,children:r("activity_filter_dateto")}),l("input",{className:"form-control form-control-sm",type:"date",id:`${i}-to`,value:a,min:d,max:f,onChange:e=>o(u(t,e.target.value,"to"))})]})]})]})})}export{F as default};
