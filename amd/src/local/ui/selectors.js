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
 * What the shared controls of the screens look for: the menus that filter, the search fields and the lists of the selects.
 *
 * @module     local_delegateaccount/local/ui/selectors
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

export default {
    regions: {
        scope: ':is(.lda, .modal)',
        filterMenu: '[data-region="select-filter"]',
        menu: '[data-region="menu"]',
        menuOption: '[data-region="menu-option"]',
        openMenu: '[data-region="menu"]:not([hidden])',
        selectMenu: '[data-region="select-menu"]',
        select: ':is(.lda, .modal) select:is(.form-select, .custom-select)',
        searchField: ':is(.lda, .modal) [role="search"] input[type="search"]',
        searchIcon: '[role="search"] .icon',
    },
    actions: {
        toggleMenu: '[data-action="toggle-menu"]',
        clearMenu: '[data-action="clear-menu"]',
        clearSearch: '[data-action="clear-search"]',
        cancel: '[data-action="cancel"]',
        save: '[data-action="save"]',
    },
    tips: {
        // The screens of the plugin, the dialogs of its pages and its submenu of the user menu.
        own: '.lda, #carousel-item-delegatedaccounts, :is(.path-local-delegateaccount, .path-admin-local-delegateaccount, '
            + '#page-admin-setting-local_delegateaccount_settings) .modal',
        titled: '[title]:not([title=""])',
        // What keeps its title: a frame needs it as its name, and Bootstrap reads the one of a popover.
        apart: 'iframe, [data-toggle="popover"], [data-bs-toggle="popover"]',
    },
    dialog: {
        acknowledge: '[data-region="acknowledge"]',
        error: '[data-region="confirm-error"]',
    },
};
