// This file is part of Moodle - https://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <https://www.gnu.org/licenses/>.

/**
 * What the permission editor and the dialogs of the session permissions look for in their markup.
 *
 * @module     local_delegateaccount/local/permissions/selectors
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

export default {
    regions: {
        readonly: '[data-region="readonly"]',
        notice: '[data-region="notice"]',
        search: '[data-region="search"]',
        componentMenu: '[data-menu="component"]',
        permissionMenu: '[data-menu="permission"]',
        menuOption: '[data-region="menu-option"]',
        count: '[data-region="count"]',
        capabilities: '[data-region="capabilities"]',
        rows: '[data-region="rows"]',
        empty: '[data-region="empty"]',
        error: '[data-region="error"]',
        perpage: '[data-region="perpage"]',
        savebar: '[data-region="savebar"]',
        unsaved: '[data-region="unsaved"]',
        capability: '[data-capability]',
        option: '[role="radio"][data-permission]',
        change: '[data-region="change"]',
        copy: '[data-region="copy"]',
        changes: '[data-region="changes"]',
        changeCount: '[data-region="changecount"]',
        capabilitySearch: '[data-region="capsearch"]',
        capabilityChoices: '[data-region="capresults"]',
        sourceSearch: '[data-region="sourcesearch"]',
        sourceChoices: '[data-region="sourceresults"]',
    },
    actions: {
        any: '[data-action]',
        toggleMenu: '[data-action="toggle-menu"]',
        clearFilters: '[data-region="filters"] [data-action="clearfilters"]',
        copyFrom: '[data-action="copyfrom"]',
        filter: '[data-filter]',
        mode: '[data-mode]',
        choose: '[data-action="choose"]',
        discardChange: '[data-action="discard-change"]',
        save: '[data-action="save"]',
    },
};
