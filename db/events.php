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

/**
 * Event observers of the local_delegateaccount plugin.
 *
 * @package    local_delegateaccount
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

$observers = [];

// Moodle reloads the access data of a session, without the overrides of a delegated session, after these changes.
foreach (['role_assigned', 'role_unassigned', 'role_capabilities_updated', 'role_deleted'] as $eventname) {
    $observers[] = [
        'eventname' => '\\core\\event\\' . $eventname,
        'callback' => [\local_delegateaccount\observer::class, 'access_changed'],
        'internal' => true,
    ];
}

$observers[] = [
    'eventname' => '\\core\\event\\user_deleted',
    'callback' => [\local_delegateaccount\observer::class, 'user_deleted'],
    'internal' => true,
];
