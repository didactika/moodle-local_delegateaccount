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
 * What the user menu looks for in its markup, which is Moodle's except for the submenu of the delegated accounts.
 *
 * @module     local_delegateaccount/local/usermenu/selectors
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/** Identifier of the submenu of the delegated accounts. */
const PANEL = 'carousel-item-delegatedaccounts';

/** The link to the page of the delegated accounts, which works without the submenu. */
const LINK = 'a[href*="/local/delegateaccount/pages/accounts.php"]';

/** The link that opens the submenu. It is found by this attribute because its address becomes "#" once the submenu is built. */
const SUBMENU_LINK = `a[data-carousel-target-id="${PANEL}"]`;

export default {
    panelId: PANEL,
    regions: {
        source: '[data-region="local-delegateaccount-usermenu-source"]',
        carousel: '.usermenu #usermenu-carousel',
        items: '.usermenu #usermenu-carousel .carousel-inner',
        main: '.usermenu #carousel-item-main',
        panel: `#${PANEL}`,
    },
    actions: {
        link: LINK,
    },
    tour: {
        // Controls that the guided tour highlights while it waits for the person to click them.
        targets: ['#user-menu-toggle', SUBMENU_LINK, '#user-action-menu']
            .map((selector) => `${selector}[data-flexitour="highlight"]`).join(', '),
        // The only places that stay clickable while the tour runs: the control of the current step, the delegated accounts in the
        // last step (the highlighted user menu also holds the back arrow and the "view all" link), and the buttons of the tour
        // popover. A click anywhere else in the popover is blocked too, because it lies outside the open user menu and would make
        // Bootstrap close the menu under the tour.
        clickable: [
            '#user-menu-toggle[data-flexitour="highlight"]',
            `${SUBMENU_LINK}[data-flexitour="highlight"]`,
            `#user-action-menu[data-flexitour="highlight"] #${PANEL} .items a:not(${LINK})`,
            '[data-flexitour="container"] button[data-role]',
        ].join(', '),
    },
};
