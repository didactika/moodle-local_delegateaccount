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
 * What the screens of the delegations look for in their markup.
 *
 * @module     local_delegateaccount/local/delegations/selectors
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

export default {
    regions: {
        manage: '[data-region="lda-manage"]',
        panel: '[data-region="tabpanel"]',
        tabCount: '[data-region="tab-count"]',
    },
    actions: {
        any: '[data-action]',
        create: '[data-action="local-delegateaccount-create"]',
        tab: '[data-action="open-tab"]',
    },
    people: '#lda-people',
    delegations: '#lda-delegations',
    getTabPanel: (key) => `template[data-tab-panel="${key}"]`,
};
