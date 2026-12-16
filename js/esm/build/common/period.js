/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The period a list is narrowed to: the usual ones, and two days in order.
 *
 * @module     local_delegateaccount/common/period
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const a=["today","week","month","last30"],o=t=>[t.getFullYear(),String(t.getMonth()+1).padStart(2,"0"),String(t.getDate()).padStart(2,"0")].join("-"),p=(t,e,r=new Date)=>{const i=s=>o(new Date(r.getFullYear(),r.getMonth(),r.getDate()-s)),g=s=>t&&s<t?t:e&&s>e?e:s,n=g(o(r));return{today:[n,n],week:[g(i(6)),n],month:[g(o(new Date(r.getFullYear(),r.getMonth(),1))),n],last30:[g(i(29)),n]}},c=(t,e,r)=>t===""||e===""||t<=e?[t,e]:r==="from"?[t,t]:[e,e];export{a as PRESETS,c as orderedDays,p as periods};
