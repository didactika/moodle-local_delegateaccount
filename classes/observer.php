<?php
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

namespace local_delegateaccount;

/**
 * Event observers of the local_delegateaccount plugin.
 *
 * @package    local_delegateaccount
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class observer {
    /**
     * Keeps the overrides of a delegated session after a change of roles or permissions in the middle of a request.
     *
     * @param \core\event\base $event A role assignment, unassignment or permission change.
     */
    public static function access_changed(\core\event\base $event): void {
        if (environment::installed()) {
            session_capabilities::refresh();
        }
    }

    /**
     * Revokes the delegations of a person whose account is deleted, as authorised user or as delegated account.
     *
     * @param \core\event\user_deleted $event The deletion.
     */
    public static function user_deleted(\core\event\user_deleted $event): void {
        if (environment::installed()) {
            manager::revoke_delegations_of_user((int)$event->objectid);
        }
    }
}
