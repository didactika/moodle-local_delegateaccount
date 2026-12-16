import{Suspense as n}from"react";import{Icons as p}from"./Icon";import{jsx as e}from"react/jsx-runtime";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * What every screen of the plugin needs around it: its icons, and something to show while its texts are read.
 *
 * @module     local_delegateaccount/components/Screen
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function r({icons:o,fallback:c=null,children:t}){return e(p,{value:o,children:e(n,{fallback:c,children:t})})}export{r as default};
