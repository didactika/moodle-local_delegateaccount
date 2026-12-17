import{Suspense as p,useEffect as r}from"react";import{installTips as n}from"../common/tips";import{Icons as a}from"./Icon";import{jsx as e}from"react/jsx-runtime";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * What every screen of the plugin needs around it: its icons, and something to show while its texts are read.
 *
 * @module     local_delegateaccount/components/Screen
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function f({icons:o,fallback:t=null,children:c}){return r(n,[]),e(a,{value:o,children:e(p,{fallback:t,children:c})})}export{f as default};
