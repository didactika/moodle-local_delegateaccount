/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The period a list is narrowed to: the usual ones, and two days in order.
 *
 * @module     local_delegateaccount/common/period
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const g=["today","week","month","last30"],i=t=>[t.getFullYear(),String(t.getMonth()+1).padStart(2,"0"),String(t.getDate()).padStart(2,"0")].join("-"),u=t=>{const r=new Date;try{const e=new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(r),n=s=>Number(e.find(a=>a.type===s)?.value);return new Date(n("year"),n("month")-1,n("day"))}catch(e){if(e instanceof RangeError)return r;throw e}},c=t=>{const r=n=>i(new Date(t.getFullYear(),t.getMonth(),t.getDate()-n)),e=i(t);return{today:[e,e],week:[r(6),e],month:[i(new Date(t.getFullYear(),t.getMonth(),1)),e],last30:[r(29),e]}},p=(t,r,e,n)=>{const s=c(n),a=g.filter(o=>s[o][0]===t&&s[o][1]===r);return a.find(o=>o===e)??a[0]},D=(t,r,e)=>t===""||r===""||t<=r?[t,r]:e==="from"?[t,t]:[r,r];export{g as PRESETS,D as orderedDays,p as periodOf,c as periods,u as today};
