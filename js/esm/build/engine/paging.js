/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The sizes a page of a list may have, and which rows a page shows.
 *
 * @module     local_delegateaccount/engine/paging
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const u=[12,24,48,96,0],b=1e3,c=12,i=(n,e=c)=>u.includes(n)?n:e,a=(n,e,t)=>{const r=e>0?e:Math.max(Math.min(t,b),1),m=Math.max(0,Math.ceil(t/r)-1),s=Math.min(n,m)*r,o=Math.min(t,s+r);return{from:t?s+1:0,to:o,lastpage:m,start:s,end:o}},h=(n,e)=>({sizes:u.filter(t=>t===0||t<e),shown:n>0&&n<e?n:0});export{c as DEFAULT_PAGE_SIZE,b as MAX_ALL_ROWS,u as PAGE_SIZES,h as fitPageSizes,a as pageRange,i as pageSize};
