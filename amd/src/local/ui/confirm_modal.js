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
 * The dialog that asks before an action that takes something away: a small one, with the tile and the question in its title,
 * and the action named in its button.
 *
 * @module     local_delegateaccount/local/ui/confirm_modal
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import ModalSaveCancel from 'core/modal_save_cancel';

export default class ConfirmModal extends ModalSaveCancel {
    static TYPE = 'local_delegateaccount/confirm';

    static TEMPLATE = 'local_delegateaccount/dialog/confirm';
}
