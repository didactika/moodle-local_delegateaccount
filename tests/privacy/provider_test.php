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

namespace local_delegateaccount\privacy;

use core_privacy\local\metadata\collection;
use core_privacy\local\metadata\types\database_table;
use core_privacy\local\metadata\types\subsystem_link;
use core_privacy\local\request\approved_contextlist;
use core_privacy\local\request\approved_userlist;
use core_privacy\local\request\transform;
use core_privacy\local\request\writer;
use core_privacy\tests\provider_testcase;
use local_delegateaccount\session_capabilities;

/**
 * Tests for the privacy provider.
 *
 * @package    local_delegateaccount
 * @category   test
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[\PHPUnit\Framework\Attributes\CoversClass(provider::class)]
final class provider_test extends provider_testcase {
    /** Time at which the remembered sessions of these tests were opened. */
    private const OPENED = 1700000000;

    /**
     * Creates a person who may use delegated accounts.
     *
     * @return \stdClass The user.
     */
    private function create_authorised_user(): \stdClass {
        $user = $this->getDataGenerator()->create_user();
        $roleid = $this->getDataGenerator()->create_role();
        assign_capability('local/delegateaccount:use', CAP_ALLOW, $roleid, \context_system::instance()->id);
        role_assign($roleid, $user->id, \context_system::instance()->id);

        return $user;
    }

    /**
     * Creates a delegation with one remembered session.
     *
     * @param \stdClass $realuser Authorised user.
     * @param \stdClass $target Delegated account.
     * @param string $sid Session identifier.
     * @return int Delegation identifier.
     */
    private function create_delegation_with_session(\stdClass $realuser, \stdClass $target, string $sid): int {
        global $DB;

        $delegation = $this->getDataGenerator()->get_plugin_generator('local_delegateaccount')->create_delegation([
            'realuserid' => $realuser->id,
            'delegateduserid' => $target->id,
        ]);
        $DB->insert_record('local_delegateaccount_sess', (object) [
            'delegationid' => $delegation->id,
            'sid' => $sid,
            'timecreated' => self::OPENED,
        ]);

        return (int) $delegation->id;
    }

    /**
     * Exports the data of a user and returns their delegations.
     *
     * @param \stdClass $user User to export.
     * @return \stdClass[] Exported delegations.
     */
    private function export_delegations(\stdClass $user): array {
        writer::reset();
        $context = \context_user::instance($user->id);
        provider::export_user_data(new approved_contextlist($user, 'local_delegateaccount', [$context->id]));
        $data = writer::with_context($context)->get_data([
            get_string('privacy:path:delegations', 'local_delegateaccount'),
        ]);

        return $data->delegations;
    }

    /**
     * Exports the data of a user and returns their session permission overrides.
     *
     * @param \stdClass $user User to export.
     * @return \stdClass[] Exported overrides.
     */
    private function export_overrides(\stdClass $user): array {
        writer::reset();
        $context = \context_user::instance($user->id);
        provider::export_user_data(new approved_contextlist($user, 'local_delegateaccount', [$context->id]));
        $data = writer::with_context($context)->get_data([
            get_string('privacy:path:overrides', 'local_delegateaccount'),
        ]);

        return $data ? $data->overrides : [];
    }

    /**
     * Every table of the plugin holds personal data, so every one is declared, with strings for it and its fields.
     */
    public function test_metadata_declares_every_table(): void {
        global $CFG;

        require_once($CFG->libdir . '/ddllib.php');
        $file = new \xmldb_file(\core_component::get_component_directory('local_delegateaccount') . '/db/install.xml');
        $this->assertTrue($file->loadXMLStructure());
        $structure = $file->getStructure();
        $tables = array_map(static fn(\xmldb_table $table): string => $table->getName(), $structure->getTables());

        $items = provider::get_metadata(new collection('local_delegateaccount'))->get_collection();
        $declared = [];
        foreach ($items as $item) {
            $this->assertTrue(get_string_manager()->string_exists($item->get_summary(), 'local_delegateaccount'));
            if (!$item instanceof database_table) {
                continue;
            }
            $declared[] = $item->get_name();
            foreach ($item->get_privacy_fields() as $field => $identifier) {
                $this->assertNotNull($structure->getTable($item->get_name())->getField($field), $field);
                $this->assertTrue(get_string_manager()->string_exists($identifier, 'local_delegateaccount'), $identifier);
            }
        }

        $this->assertEqualsCanonicalizing($tables, $declared);
    }

    /**
     * Every field of the delegations is declared, except the internal keys.
     */
    public function test_metadata_declares_the_fields_of_the_delegations(): void {
        global $CFG;

        require_once($CFG->libdir . '/ddllib.php');
        $file = new \xmldb_file(\core_component::get_component_directory('local_delegateaccount') . '/db/install.xml');
        $this->assertTrue($file->loadXMLStructure());
        $fields = array_map(
            static fn(\xmldb_field $field): string => $field->getName(),
            $file->getStructure()->getTable('local_delegateaccount')->getFields()
        );

        $declared = [];
        foreach (provider::get_metadata(new collection('local_delegateaccount'))->get_collection() as $item) {
            if ($item->get_name() === 'local_delegateaccount') {
                $declared = array_keys($item->get_privacy_fields());
            }
        }

        $this->assertEqualsCanonicalizing(array_diff($fields, ['id', 'activekey']), $declared);
    }

    /**
     * The notifications are declared as a use of the messaging system.
     */
    public function test_metadata_declares_messaging(): void {
        $items = provider::get_metadata(new collection('local_delegateaccount'))->get_collection();
        $links = array_filter($items, static fn($item): bool => $item instanceof subsystem_link);

        $this->assertSame(['core_message'], array_values(array_map(static fn($link): string => $link->get_name(), $links)));
    }

    /**
     * The time of the notification is exported, and is empty when nothing was notified.
     */
    public function test_export_of_notification_time(): void {
        global $DB;

        $this->resetAfterTest();
        $this->setAdminUser();
        $realuser = $this->create_authorised_user();
        $id = $this->create_delegation_with_session($realuser, $this->getDataGenerator()->create_user(), 'sid');

        $DB->set_field('local_delegateaccount', 'timenotified', 0, ['id' => $id]);
        $this->assertNull($this->export_delegations($realuser)[0]->timenotified);

        $DB->set_field('local_delegateaccount', 'timenotified', self::OPENED, ['id' => $id]);
        $this->assertSame(transform::datetime(self::OPENED), $this->export_delegations($realuser)[0]->timenotified);
    }

    /**
     * The restrictions of a delegation go to its two people and to their author, those of the site only to their author,
     * and nobody is told who else changed one.
     */
    public function test_export_of_overrides(): void {
        global $DB;

        $this->resetAfterTest();
        $this->setAdminUser();
        $generator = $this->getDataGenerator();
        $realuser = $this->create_authorised_user();
        $target = $generator->create_user();
        $author = $generator->create_user();
        $unrelated = $generator->create_user();
        $id = $this->create_delegation_with_session($realuser, $target, 'first');
        $other = $this->create_delegation_with_session($this->create_authorised_user(), $generator->create_user(), 'second');
        $overrides = [
            [$id, 'moodle/course:view', $author],
            [$id, 'moodle/course:update', $realuser],
            [$other, 'moodle/course:delete', $author],
            [session_capabilities::SITE, 'moodle/course:create', $author],
        ];
        foreach ($overrides as $position => [$delegationid, $capability, $user]) {
            $DB->insert_record('local_delegateaccount_caps', (object) [
                'delegationid' => $delegationid,
                'capability' => $capability,
                'permission' => CAP_PREVENT,
                'timemodified' => self::OPENED + $position,
                'usermodified' => $user->id,
            ]);
        }

        $own = ['moodle/course:view', 'moodle/course:update'];
        foreach ([$realuser, $target] as $user) {
            $exported = $this->export_overrides($user);
            $this->assertSame($own, array_column($exported, 'capability'));
            $this->assertSame([$id, $id], array_column($exported, 'delegationid'));
            $this->assertSame($id, $this->export_delegations($user)[0]->delegationid);
            foreach ($exported as $override) {
                $this->assertObjectNotHasProperty('usermodified', $override);
            }
        }

        $this->assertSame(
            ['moodle/course:view', 'moodle/course:delete', 'moodle/course:create'],
            array_column($this->export_overrides($author), 'capability')
        );
        $this->assertSame([], $this->export_overrides($unrelated));
    }

    /**
     * The authorised user and the delegated account get when the sessions were opened, and never their identifiers.
     */
    public function test_export_of_sessions(): void {
        $this->resetAfterTest();
        $this->setAdminUser();
        $realuser = $this->create_authorised_user();
        $target = $this->getDataGenerator()->create_user();
        $this->create_delegation_with_session($realuser, $target, 'secretsessionid');

        foreach ([$realuser, $target] as $user) {
            $delegations = $this->export_delegations($user);
            $this->assertCount(1, $delegations);
            $this->assertSame([transform::datetime(self::OPENED)], $delegations[0]->sessions);
            $this->assertStringNotContainsString('secretsessionid', json_encode($delegations));
        }

        $delegations = $this->export_delegations(get_admin());
        $this->assertCount(1, $delegations);
        $this->assertObjectNotHasProperty('sessions', $delegations[0]);
    }

    /**
     * Every way of deleting the data of a user removes the sessions of their delegations, and keeps the ones of other people.
     */
    public function test_deletion_of_sessions(): void {
        global $DB;

        $this->resetAfterTest();
        $this->setAdminUser();
        $generator = $this->getDataGenerator();

        foreach (['context', 'user', 'users'] as $request) {
            $user = $this->create_authorised_user();
            $asrealuser = $this->create_delegation_with_session($user, $generator->create_user(), "{$request}-first");
            $astarget = $this->create_delegation_with_session($this->create_authorised_user(), $user, "{$request}-second");
            $other = $this->create_delegation_with_session(
                $this->create_authorised_user(),
                $generator->create_user(),
                "{$request}-third"
            );
            $context = \context_user::instance($user->id);

            match ($request) {
                'context' => provider::delete_data_for_all_users_in_context($context),
                'user' => provider::delete_data_for_user(
                    new approved_contextlist($user, 'local_delegateaccount', [$context->id])
                ),
                'users' => provider::delete_data_for_users(
                    new approved_userlist($context, 'local_delegateaccount', [$user->id])
                ),
            };

            $this->assertFalse($DB->record_exists_select(
                'local_delegateaccount_sess',
                'delegationid IN (?, ?)',
                [$asrealuser, $astarget]
            ), $request);
            $this->assertTrue($DB->record_exists('local_delegateaccount_sess', ['delegationid' => $other]), $request);
        }
    }
}
