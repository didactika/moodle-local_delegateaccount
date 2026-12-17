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
 * Starts the controls every screen of the plugin shares, once per page.
 *
 * @module     local_delegateaccount/local/ui/controls
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {init as initFilterMenus} from 'local_delegateaccount/local/ui/filter_menu';
import {init as initSearchClear} from 'local_delegateaccount/local/ui/search_clear';
import {init as initSelectMenus} from 'local_delegateaccount/local/ui/select_menu';
import {init as initTips} from 'local_delegateaccount/local/ui/tips';

/**
 * Starts the menus that filter, the lists of the selects, the button that empties a search field and the tooltips.
 */
export const init = () => {
    initFilterMenus();
    initSearchClear();
    initSelectMenus();
    initTips();
};
