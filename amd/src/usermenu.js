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
 * Turns the link to the delegated accounts of the user menu into a submenu of Moodle's own carousel, and keeps the guided
 * tour of the delegated accounts open until it is finished.
 *
 * @module     local_delegateaccount/usermenu
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import $ from 'jquery';
import {init as initTips} from 'local_delegateaccount/local/ui/tips';
import Selectors from 'local_delegateaccount/local/usermenu/selectors';

/**
 * Stops the guided tour from being closed by clicking anywhere except the control the current step asks for,
 * or by pressing Escape.
 *
 * The padding the tour leaves around the highlighted control, the dark area, the rest of the page, the other
 * links of the user menu and the popover text are blocked.
 *
 * It only applies to the delegated-account tour: one of its controls must be highlighted and the delegated
 * submenu must exist, which is the case only for people who hold an active delegation. The listeners run in
 * the capture phase, before the tour and the user menu see the event.
 */
const keepTourOpen = () => {
    const tourIsActive = () => document.querySelector(Selectors.tour.targets) !== null
        && document.querySelector(`${Selectors.regions.panel}, ${Selectors.regions.source}`) !== null;

    document.addEventListener('click', (event) => {
        if (tourIsActive() && !event.target.closest(Selectors.tour.clickable)) {
            event.preventDefault();
            event.stopPropagation();
        }
    }, true);
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && tourIsActive()) {
            event.stopPropagation();
        }
    }, true);
};

/**
 * Adds the prepared submenu to the carousel of the user menu.
 */
export const init = () => {
    keepTourOpen();

    const source = document.querySelector(Selectors.regions.source);
    const items = document.querySelector(Selectors.regions.items);
    const trigger = document.querySelector(Selectors.regions.main)?.querySelector(Selectors.actions.link);
    if (!source || !items || !trigger || items.querySelector(Selectors.regions.panel)) {
        return;
    }

    trigger.href = '#';
    trigger.classList.add('carousel-navigation-link');
    trigger.dataset.carouselTargetId = Selectors.panelId;
    items.append(source.content.cloneNode(true));
    source.remove();
    initTips();

    const openSubmenu = (event) => {
        event.preventDefault();
        event.stopPropagation();
        const index = Array.from(items.children).indexOf(items.querySelector(Selectors.regions.panel));
        // The carousel of Moodle is a plugin of jQuery in every version this branch supports.
        $(items.closest(Selectors.regions.carousel)).carousel(index);
    };
    trigger.addEventListener('click', openSubmenu);
    trigger.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            openSubmenu(event);
        }
    });
};
