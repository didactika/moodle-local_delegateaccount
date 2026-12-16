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
 * The list a select opens, as the design system draws it. The browser draws its own and a page cannot style it, so a select
 * of the screens of the plugin opens a dropdown menu instead, with the chosen option marked, below the select or above it,
 * wherever it fits. The select underneath keeps its value and fires input and change, so the markup does not change. A menu
 * that filters a list and has too many options for its markup opens the same list, with a search at its top.
 *
 * Keyboard: Enter, Space and the arrows open it; the arrows, Home and End move, Enter and Space choose, a letter jumps to the
 * next option that starts with it, Escape and Tab close it. The arrow down goes from the search to the options, and Enter
 * chooses the first one shown.
 *
 * @module     local_delegateaccount/local/ui/select_menu
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Selectors from 'local_delegateaccount/local/ui/selectors';

/** Room kept between the menu and the edge of the window, in pixels. */
const MARGIN = 8;

/** The tallest a menu gets, in pixels (17rem). */
const TALLEST = 272;

let current = null;
let registered = false;

/**
 * A text as the search of a menu compares it: in small letters and without accents.
 *
 * @param {string} value The text.
 * @returns {string}
 */
const fold = (value) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/**
 * Builds an element. The list opens at once, on the press of the mouse, so it cannot wait for a template.
 *
 * @param {string} tag Name of the element.
 * @param {string} className Its classes.
 * @param {Object<string, string>} attributes Its attributes.
 * @param {string} text Its text.
 * @returns {HTMLElement}
 */
const build = (tag, className, attributes = {}, text = '') => {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
    return element;
};

/**
 * Closes the open menu.
 *
 * @param {boolean} restoreFocus Whether its control gets the focus back.
 */
const close = (restoreFocus = false) => {
    if (!current) {
        return;
    }
    const {anchor, menu} = current;
    menu.remove();
    anchor.setAttribute('aria-expanded', 'false');
    current = null;
    if (restoreFocus) {
        anchor.focus();
    }
};

/**
 * The options that the search of the menu leaves.
 *
 * @returns {HTMLElement[]}
 */
const shown = () => current.buttons.filter((button) => !button.hidden);

/**
 * Chooses an option.
 *
 * @param {HTMLElement} button The option.
 */
const choose = (button) => {
    if (button) {
        const {options, buttons, onChoose} = current;
        const {value} = options[buttons.indexOf(button)];
        close(true);
        onChoose(value);
    }
};

/**
 * Moves the focus to an option.
 *
 * @param {HTMLElement} button The option.
 */
const activate = (button) => {
    button?.focus();
    button?.scrollIntoView({block: 'nearest'});
};

/**
 * Places the menu under its control, or over it when there is more room above. A menu that opens above is held by its foot,
 * so it stays next to its control when a search makes it shorter.
 */
const place = () => {
    const {anchor, menu} = current;
    const box = anchor.getBoundingClientRect();
    menu.style.minWidth = `${box.width}px`;
    const below = window.innerHeight - box.bottom - MARGIN;
    const above = box.top - MARGIN;
    const up = Math.min(menu.scrollHeight, TALLEST) > below && above > below;
    menu.style.maxHeight = `${Math.max(120, Math.min(TALLEST, up ? above : below))}px`;
    menu.style.top = up ? 'auto' : `${box.bottom + 2}px`;
    menu.style.bottom = up ? `${window.innerHeight - box.top + 2}px` : 'auto';
    menu.style.left = `${Math.max(MARGIN, Math.min(box.left, window.innerWidth - menu.offsetWidth - MARGIN))}px`;
};

/**
 * Adds the search of a menu with many options, which keeps the options that hold every word typed.
 *
 * @param {HTMLElement} menu The menu.
 * @param {HTMLElement[]} buttons Its options.
 * @param {{label: string, noresults: string}} search The texts of the search.
 * @returns {HTMLInputElement} The field.
 */
const addSearch = (menu, buttons, search) => {
    const box = build('div', 'position-relative mb-1', {role: 'search'});
    const icon = document.querySelector(`${Selectors.regions.scope} ${Selectors.regions.searchIcon}`);
    const field = build('input', 'form-control form-control-sm', {
        type: 'search',
        autocomplete: 'off',
        placeholder: search.label,
        'aria-label': search.label,
    });
    const none = build('p', 'text-muted small px-3 py-2 mb-0', {role: 'status'}, search.noresults);
    none.hidden = true;
    box.append(...(icon ? [icon.cloneNode(true)] : []), field);
    menu.prepend(box);
    menu.append(none);
    field.addEventListener('input', () => {
        const words = fold(field.value).split(/\s+/).filter(Boolean);
        buttons.forEach((button) => {
            button.hidden = !words.every((word) => fold(button.textContent).includes(word));
        });
        none.hidden = buttons.some((button) => !button.hidden);
    });
    return field;
};

/**
 * Answers the keys in the open menu.
 *
 * @param {KeyboardEvent} event The key.
 */
const keydown = (event) => {
    const {field} = current;
    const buttons = shown();
    const at = buttons.indexOf(document.activeElement);
    const typing = field !== null && event.target === field;
    const moves = {
        ArrowDown: () => activate(buttons[(at + 1) % buttons.length]),
        ArrowUp: () => (at <= 0 && field ? field.focus() : activate(buttons.at(at <= 0 ? -1 : at - 1))),
        Home: typing ? null : () => activate(buttons[0]),
        End: typing ? null : () => activate(buttons.at(-1)),
        Enter: typing ? () => choose(buttons[0]) : null,
        Escape: () => close(true),
    };
    if (moves[event.key]) {
        event.preventDefault();
        event.stopPropagation();
        moves[event.key]();
    } else if (event.key === 'Tab') {
        close();
    } else if (!typing && event.key.length === 1 && /\S/.test(event.key)) {
        const letter = fold(event.key);
        activate([...buttons.slice(at + 1), ...buttons.slice(0, at + 1)]
            .find((button) => fold(button.textContent.trim()).startsWith(letter)));
    }
};

/**
 * Opens a list of options under a control, or closes it when it is the one that is open.
 *
 * @param {HTMLElement} anchor The control: a select, or the button of a menu.
 * @param {Object} config The list.
 * @param {Array<{value: string, label: string, selected: boolean}>} config.options The options.
 * @param {Function} config.onChoose Called with the value chosen.
 * @param {{label: string, noresults: string}} [config.search] The texts of the search, for a list with many options.
 */
export const openSelectMenu = (anchor, {options, onChoose, search = null}) => {
    const open = current?.anchor === anchor;
    close(open);
    if (open) {
        return;
    }
    const menu = build('div', 'dropdown-menu show', {'data-region': 'select-menu', role: 'listbox', tabindex: '-1'});
    const buttons = options.map(({label, selected}) => build('button', 'dropdown-item', {
        type: 'button',
        role: 'option',
        'aria-selected': String(selected),
    }, label));
    menu.append(...buttons);
    const field = search ? addSearch(menu, buttons, search) : null;
    anchor.closest(Selectors.regions.scope).append(menu);
    anchor.setAttribute('aria-expanded', 'true');
    current = {anchor, menu, options, buttons, onChoose, field};
    place();
    menu.addEventListener('click', (event) => choose(event.target.closest('[role="option"]')));
    menu.addEventListener('keydown', keydown);
    activate(buttons[Math.max(0, options.findIndex(({selected}) => selected))]);
    field?.focus({preventScroll: true});
};

/**
 * Opens the list of a select, and tells the page what is chosen as the select would.
 *
 * @param {HTMLSelectElement} select The select.
 */
const openSelect = (select) => openSelectMenu(select, {
    options: Array.from(select.options)
        .filter((option) => !option.hidden && !option.disabled)
        .map((option) => ({value: option.value, label: option.textContent, selected: option.selected})),
    onChoose: (value) => {
        if (select.value !== value) {
            select.value = value;
            select.dispatchEvent(new Event('input', {bubbles: true}));
            select.dispatchEvent(new Event('change', {bubbles: true}));
        }
    },
});

/**
 * The select an event reaches, when it opens the list of the design system.
 *
 * @param {Event} event The event.
 * @returns {HTMLSelectElement|null}
 */
const selectOf = (event) => {
    const select = event.target instanceof Element ? event.target.closest(Selectors.regions.select) : null;
    return select && !select.multiple && select.size <= 1 && !select.disabled ? select : null;
};

/**
 * Makes the selects of the screens of the plugin open the list of the design system.
 */
export const init = () => {
    if (registered) {
        return;
    }
    registered = true;
    // On mousedown, before the browser opens its own list.
    document.addEventListener('mousedown', (event) => {
        // Its own control closes it by itself.
        if (current && !current.menu.contains(event.target) && !current.anchor.contains(event.target)) {
            close();
        }
        const select = selectOf(event);
        if (select) {
            event.preventDefault();
            select.focus();
            openSelect(select);
        }
    });
    document.addEventListener('keydown', (event) => {
        const select = current ? null : selectOf(event);
        if (select && ['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) {
            event.preventDefault();
            openSelect(select);
        }
    });
    window.addEventListener('resize', () => close());
    window.addEventListener('scroll', (event) => {
        if (current && !(event.target instanceof Node && current.menu.contains(event.target))) {
            close();
        }
    }, {capture: true, passive: true});
};
