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

namespace local_delegateaccount\output;

use core_external\external_api;
use local_delegateaccount\external\get_delegation_list;
use local_delegateaccount\external\get_user_list;
use local_delegateaccount\external\list_service;
use local_delegateaccount\local\listing;
use local_delegateaccount\permission;

/**
 * The parts the pages of the plugin are made of: each list with what it may do, and the scripts that draw them.
 *
 * @package    local_delegateaccount
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class page {
    /**
     * The list of people of the management page.
     *
     * @param string $scope authorised or historical.
     * @param string $id Identifier of the element of the list.
     * @return array Context of local_delegateaccount/list/people.
     */
    public static function people_list(string $scope, string $id): array {
        return [
            'id' => $id,
            'config' => json_encode(['scope' => $scope]),
            'initial' => self::first(get_user_list::class, ['scope' => $scope]),
            'searchlabel' => get_string('search_people', 'local_delegateaccount'),
            'hasstatuses' => true,
            'statuses' => self::statuses(array_merge(listing::STATUSES, ['none'])),
            'skeleton' => self::skeleton(),
        ];
    }

    /**
     * A list of delegations, of one person or of everyone.
     *
     * @param int $realuserid The authorised user, or zero for everyone.
     * @param string $id Identifier of the element of the list.
     * @param bool $start Whether the page starts the list; the tabs of the management page start the list of the open tab.
     * @return array Context of local_delegateaccount/list/delegations.
     */
    public static function delegation_list(int $realuserid, string $id, bool $start = true): array {
        global $PAGE;

        $canupdate = permission::has(permission::UPDATE);
        $canrevoke = permission::has(permission::REVOKE);
        $canpermissions = has_capability(list_service::MANAGE_PERMISSIONS, \context_system::instance());
        $canbulk = $canupdate || $canrevoke || $canpermissions;
        if ($start) {
            $PAGE->requires->js_call_amd('local_delegateaccount/delegations', 'init', ['#' . $id]);
        }

        return [
            'id' => $id,
            'config' => json_encode([
                'realuserid' => $realuserid,
                'canbulk' => $canbulk,
                // On the page of one person the list opens with every status, so nothing of theirs is hidden at first.
                'status' => $realuserid > 0 ? '' : 'active',
            ]),
            'initial' => self::first(get_delegation_list::class, ['filters' => [
                'realuserid' => $realuserid,
                'status' => $realuserid > 0 ? '' : 'active',
                'search' => '',
            ]]),
            'searchlabel' => get_string($realuserid > 0 ? 'search_accounts' : 'search_delegations', 'local_delegateaccount'),
            'hasstatuses' => true,
            'statuses' => self::statuses(listing::STATUSES),
            'canbulk' => $canbulk,
            'canupdate' => $canupdate,
            'canrevoke' => $canrevoke,
            'canpermissions' => $canpermissions,
            'skeleton' => self::skeleton(),
            'showrealuser' => $realuserid === 0,
            'canselect' => $canbulk,
        ];
    }

    /**
     * The rows that stand for the ones of a list while it loads, so the page keeps its height.
     *
     * @return bool[] One item for each row.
     */
    public static function skeleton(): array {
        return array_fill(0, 6, true);
    }

    /**
     * Starts the buttons that create delegations.
     */
    public static function require_create(): void {
        global $PAGE;

        $PAGE->requires->js_call_amd('local_delegateaccount/create', 'init');
    }

    /**
     * The first page of a list, as its web service returns it, so the page shows its rows without waiting for a request.
     *
     * @param string $service Class of the web service of the list.
     * @param array $args Its arguments for the first page; the rest take their defaults.
     * @return string The response, in JSON, or empty when it cannot be had here.
     */
    private static function first(string $service, array $args): string {
        try {
            $response = external_api::clean_returnvalue($service::execute_returns(), $service::execute(...$args));
            return json_encode($response);
        } catch (\moodle_exception $e) {
            // The list asks for its rows itself, and shows the error there.
            return '';
        }
    }

    /**
     * The statuses a list is narrowed to, for its menu.
     *
     * @param string[] $keys Statuses of listing::STATUSES, and none for the people without delegations.
     * @return array[] The key and the name of each.
     */
    private static function statuses(array $keys): array {
        return array_map(fn(string $key): array => [
            'key' => $key,
            'label' => get_string($key === 'none' ? 'no_delegations' : 'delegation_status_' . $key, 'local_delegateaccount'),
        ], $keys);
    }
}
