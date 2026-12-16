import _ from"./FilterMenu";import{PRESETS as c,orderedDays as v,periods as g}from"../common/period";import x from"../hooks/useText";import{jsx as r,jsxs as n}from"react/jsx-runtime";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The menu of a date: the usual periods and, under them, the two days for any other one, which never go the wrong way
 * round.
 *
 * @module     local_delegateaccount/components/DateMenu
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function N({label:p,from:e,to:l,min:m,max:d,onChange:o}){const i=x(),f=g(m,d),u=c.find(t=>f[t][0]===e&&f[t][1]===l);let s="";return u?s=i(`filter_date_${u}`):e&&l?s=i("filter_date_range",{from:e,to:l}):(e||l)&&(s=i(e?"filter_date_since":"filter_date_until",e||l)),r(_,{name:"date",label:p,value:s,onClear:()=>o(["",""]),children:({id:t,close:b})=>n("div",{id:t,"data-region":"menu",role:"group","aria-label":p,children:[c.map(a=>r("button",{type:"button",className:"dropdown-item","data-preset":a,onClick:()=>{b(),o(f[a])},children:i(`filter_date_${a}`)},a)),r("hr",{}),n("div",{className:"d-flex flex-wrap gap-2 px-3 pt-2 pb-3",children:[n("div",{className:"flex-fill",children:[r("label",{className:"form-label mb-1",htmlFor:`${t}-from`,children:i("activity_filter_datefrom")}),r("input",{className:"form-control form-control-sm",type:"date",id:`${t}-from`,value:e,min:m,max:d,onChange:a=>o(v(a.target.value,l,"from"))})]}),n("div",{className:"flex-fill",children:[r("label",{className:"form-label mb-1",htmlFor:`${t}-to`,children:i("activity_filter_dateto")}),r("input",{className:"form-control form-control-sm",type:"date",id:`${t}-to`,value:l,min:m,max:d,onChange:a=>o(v(e,a.target.value,"to"))})]})]})]})})}export{N as default};
