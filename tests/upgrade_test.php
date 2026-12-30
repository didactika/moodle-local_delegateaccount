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
 * Tests for the upgrade steps, run against the tables as each earlier step left them.
 *
 * @package    local_delegateaccount
 * @category   test
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[\PHPUnit\Framework\Attributes\CoversFunction('xmldb_local_delegateaccount_upgrade')]
final class upgrade_test extends \advanced_testcase {
    /** @var int[] The version of the first release and the savepoint of each upgrade step, in order. */
    private const SAVEPOINTS = [
        2026072900,
        2026082100,
        2026100800,
        2026110500,
        2026110600,
        2026110701,
        2026111104,
        2026121003,
        2026121004,
        2026121005,
        2026121007,
        2026121012,
    ];

    /** @var string[] Tables of the plugin. */
    private const TABLES = ['local_delegateaccount', 'local_delegateaccount_caps', 'local_delegateaccount_sess'];

    /**
     * Loads the upgrade function and the savepoint functions it calls.
     */
    public static function setUpBeforeClass(): void {
        global $CFG;

        parent::setUpBeforeClass();
        require_once($CFG->libdir . '/upgradelib.php');
        require_once(__DIR__ . '/../db/upgrade.php');
    }

    /**
     * The tests change the structure of the tables, which a transaction cannot undo.
     */
    protected function setUp(): void {
        parent::setUp();
        $this->resetAfterTest();
        $this->preventResetByRollback();
    }

    /**
     * Leaves the tables as a new installation creates them.
     */
    protected function tearDown(): void {
        global $DB;

        $dbman = $DB->get_manager();
        foreach (self::TABLES as $name) {
            $table = new \xmldb_table($name);
            if ($dbman->table_exists($table)) {
                $dbman->drop_table($table);
            }
        }
        $dbman->install_from_xmldb_file(__DIR__ . '/../db/install.xml');
        parent::tearDown();
    }

    /**
     * Every upgrade step that a site may start from.
     *
     * @return array[] The savepoint of the first step that runs.
     */
    public static function upgrade_step_provider(): array {
        $cases = [];
        foreach (array_slice(self::SAVEPOINTS, 1) as $step) {
            $cases["from before {$step}"] = [$step];
        }

        return $cases;
    }

    /**
     * From every step the tables end as a new installation creates them, with the rows they had.
     *
     * @param int $step Savepoint of the first step that runs.
     */
    #[\PHPUnit\Framework\Attributes\DataProvider('upgrade_step_provider')]
    public function test_upgrade_keeps_the_data(int $step): void {
        global $DB;

        $this->shape_before($step);
        $generator = $this->getDataGenerator();
        $real = (int)$generator->create_user()->id;
        $this->insert_delegation($real, (int)$generator->create_user()->id, ['timeend' => 1900000000]);
        $revoked = $this->insert_delegation($real, (int)$generator->create_user()->id, [
            'timerevoked' => 1700000500,
            'notificationmode' => 'never',
        ]);
        if (isset($DB->get_columns('local_delegateaccount')['activekey'])) {
            $DB->set_field('local_delegateaccount', 'activekey', $revoked, ['id' => $revoked]);
        }
        $dbman = $DB->get_manager();
        if ($dbman->table_exists('local_delegateaccount_caps')) {
            $DB->insert_record('local_delegateaccount_caps', (object)[
                'delegationid' => $revoked,
                'capability' => 'moodle/user:editownprofile',
                'permission' => CAP_PROHIBIT,
            ]);
        }
        if ($dbman->table_exists('local_delegateaccount_sess')) {
            $DB->insert_record('local_delegateaccount_sess', (object)['delegationid' => $revoked, 'sid' => 'abc']);
        }
        $before = [];
        foreach (self::TABLES as $name) {
            if ($dbman->table_exists($name)) {
                $before[$name] = $DB->get_records($name, null, 'id');
            }
        }

        $this->upgrade_from($step);

        foreach ($before as $name => $records) {
            $after = $DB->get_records($name, null, 'id');
            $this->assertSame(array_keys($records), array_keys($after));
            foreach ($records as $id => $record) {
                foreach ((array)$record as $column => $value) {
                    $this->assertEquals($value, $after[$id]->{$column}, "{$name}.{$column}");
                }
            }
        }
    }

    /**
     * The delegations of the first release get a lifecycle that starts when they were created.
     */
    public function test_upgrade_adds_the_lifecycle_of_old_delegations(): void {
        global $DB;

        $this->shape_before(2026082100);
        $generator = $this->getDataGenerator();
        $id = $this->insert_delegation((int)$generator->create_user()->id, (int)$generator->create_user()->id);

        $this->upgrade_from(2026082100);

        $record = $DB->get_record('local_delegateaccount', ['id' => $id], '*', MUST_EXIST);
        $this->assertEquals(1700000000, $record->timestart);
        $this->assertEquals(1700000000, $record->timemodified);
        $this->assertEquals($record->usercreated, $record->usermodified);
        $this->assertEquals(0, $record->timeend);
        $this->assertEquals(0, $record->activekey);
        $this->assertEquals(0, $record->timelastused);
        $this->assertSame('always', $record->notificationmode);
    }

    /**
     * Delegations that followed the site setting are notified, and the rest keep their choice.
     */
    public function test_upgrade_replaces_the_site_notification_mode(): void {
        global $DB;

        $this->shape_before(2026100800);
        $generator = $this->getDataGenerator();
        $real = (int)$generator->create_user()->id;
        $site = $this->insert_delegation($real, (int)$generator->create_user()->id, ['notificationmode' => 'site']);
        $never = $this->insert_delegation($real, (int)$generator->create_user()->id, ['notificationmode' => 'never']);

        $this->upgrade_from(2026100800);

        $this->assertSame('always', $DB->get_field('local_delegateaccount', 'notificationmode', ['id' => $site]));
        $this->assertSame('never', $DB->get_field('local_delegateaccount', 'notificationmode', ['id' => $never]));
    }

    /**
     * A site without the guided tours gets them.
     */
    public function test_upgrade_imports_the_guided_tours(): void {
        global $DB;

        $this->shape_before(2026110500);
        $DB->delete_records('tool_usertours_steps');
        $DB->delete_records('tool_usertours_tours');

        $this->upgrade_from(2026110500);

        $this->assertEqualsCanonicalizing(
            ['tour_my_name,local_delegateaccount', 'tour_use_name,local_delegateaccount'],
            $DB->get_fieldset('tool_usertours_tours', 'name')
        );
    }

    /**
     * The permissions that were saved in a setting become overrides of the site, leaving out what no longer applies.
     */
    public function test_upgrade_moves_the_session_capabilities_setting(): void {
        global $DB;

        $this->shape_before(2026110600);
        set_config('sessioncapabilities', json_encode([
            'moodle/user:editownprofile' => CAP_PROHIBIT,
            'moodle/user:editprofile' => CAP_INHERIT,
            'local/delegateaccount:doesnotexist' => CAP_PREVENT,
        ]), 'local_delegateaccount');

        $this->upgrade_from(2026110600);

        $records = array_values($DB->get_records('local_delegateaccount_caps'));
        $this->assertCount(1, $records);
        $this->assertEquals(0, $records[0]->delegationid);
        $this->assertSame('moodle/user:editownprofile', $records[0]->capability);
        $this->assertEquals(CAP_PROHIBIT, $records[0]->permission);
        $this->assertFalse(get_config('local_delegateaccount', 'sessioncapabilities'));
    }

    /**
     * A guided tour in the English text of earlier versions moves to language strings, unless someone edited it.
     */
    public function test_upgrade_translates_the_untouched_guided_tours(): void {
        global $DB;

        $this->shape_before(2026110701);
        $DB->delete_records('tool_usertours_steps');
        $DB->delete_records('tool_usertours_tours');
        $json = file_get_contents(__DIR__ . '/fixtures/legacy_tour_use_delegated_accounts.json');
        $untouched = \tool_usertours\manager::import_tour_from_json($json)->get_id();
        $data = json_decode($json);
        $data->description = 'Edited by an administrator.';
        $edited = \tool_usertours\manager::import_tour_from_json(json_encode($data))->get_id();

        $this->upgrade_from(2026110701);

        $this->assertSame(
            'tour_use_name,local_delegateaccount',
            $DB->get_field('tool_usertours_tours', 'name', ['id' => $untouched])
        );
        $this->assertSame($data->name, $DB->get_field('tool_usertours_tours', 'name', ['id' => $edited]));
    }

    /**
     * The delegations of deleted accounts are revoked, and no others.
     */
    public function test_upgrade_revokes_the_delegations_of_deleted_accounts(): void {
        global $DB;

        $this->shape_before(2026121003);
        $generator = $this->getDataGenerator();
        $real = (int)$generator->create_user()->id;
        $gone = (int)$generator->create_user()->id;
        $lostaccount = $this->insert_delegation($real, $gone);
        $lostuser = $this->insert_delegation($gone, (int)$generator->create_user()->id);
        $kept = $this->insert_delegation($real, (int)$generator->create_user()->id);
        $DB->set_field('user', 'deleted', 1, ['id' => $gone]);

        $this->upgrade_from(2026121003);

        foreach ([$lostaccount, $lostuser] as $id) {
            $record = $DB->get_record('local_delegateaccount', ['id' => $id], '*', MUST_EXIST);
            $this->assertEquals($id, $record->activekey);
            $this->assertGreaterThan(0, $record->timerevoked);
        }
        $record = $DB->get_record('local_delegateaccount', ['id' => $kept], '*', MUST_EXIST);
        $this->assertEquals(0, $record->activekey);
        $this->assertEquals(0, $record->timerevoked);
    }

    /**
     * A saved subject or message goes to both people who receive the notification.
     */
    public function test_upgrade_sets_the_notification_texts_apart_by_recipient(): void {
        $this->shape_before(2026121004);
        set_config('notificationsubject_granted_en', 'Granted', 'local_delegateaccount');
        set_config('notificationtemplate_revoked_es', 'Retirado', 'local_delegateaccount');

        $this->upgrade_from(2026121004);

        foreach (['authorised', 'target'] as $audience) {
            $this->assertSame('Granted', get_config('local_delegateaccount', "notificationsubject_granted_{$audience}_en"));
            $this->assertSame('Retirado', get_config('local_delegateaccount', "notificationtemplate_revoked_{$audience}_es"));
        }
        $this->assertFalse(get_config('local_delegateaccount', 'notificationsubject_granted_en'));
        $this->assertFalse(get_config('local_delegateaccount', 'notificationtemplate_revoked_es'));
    }

    /**
     * The settings that no longer exist are removed.
     */
    public function test_upgrade_removes_the_retired_settings(): void {
        $this->shape_before(2026121005);
        $settings = ['realusercourseaccess', 'messagevariant', 'messagelanguage'];
        foreach ($settings as $setting) {
            set_config($setting, '1', 'local_delegateaccount');
        }

        $this->upgrade_from(2026121005);

        foreach ($settings as $setting) {
            $this->assertFalse(get_config('local_delegateaccount', $setting));
        }
    }

    /**
     * The last use of each delegation is read from the log, within the time the delegation gave access.
     */
    public function test_upgrade_reads_the_last_use_from_the_log(): void {
        global $DB;

        $this->shape_before(2026121007);
        $generator = $this->getDataGenerator();
        $real = (int)$generator->create_user()->id;
        $account = (int)$generator->create_user()->id;
        $active = $this->insert_delegation($real, $account, ['timestart' => 1000]);
        $revoked = $this->insert_delegation($real, $account, ['timestart' => 1000, 'timerevoked' => 2500, 'activekey' => 1]);
        $unused = $this->insert_delegation($real, (int)$generator->create_user()->id, ['timestart' => 1000]);
        $this->insert_log($account, $real, 500);
        $this->insert_log($account, $real, 2000);
        $this->insert_log($account, $real, 3000);
        $this->insert_log($account, $real, 4000, 1);
        $this->insert_log($account, (int)$generator->create_user()->id, 5000);

        $this->upgrade_from(2026121007);

        $this->assertEquals(3000, $DB->get_field('local_delegateaccount', 'timelastused', ['id' => $active]));
        $this->assertEquals(2000, $DB->get_field('local_delegateaccount', 'timelastused', ['id' => $revoked]));
        $this->assertEquals(0, $DB->get_field('local_delegateaccount', 'timelastused', ['id' => $unused]));
    }

    /**
     * Takes the tables back to how they were before an upgrade step.
     *
     * @param int $step Savepoint of the step.
     */
    private function shape_before(int $step): void {
        global $DB;

        $dbman = $DB->get_manager();
        $table = new \xmldb_table('local_delegateaccount');
        if ($step <= 2026121012) {
            $dbman->drop_index($table, new \xmldb_index('ended', XMLDB_INDEX_NOTUNIQUE, ['timerevoked', 'timeend']));
        }
        if ($step <= 2026121007) {
            $dbman->drop_index($table, new \xmldb_index('timelastused', XMLDB_INDEX_NOTUNIQUE, ['timelastused']));
            $dbman->drop_field($table, new \xmldb_field('timelastused'));
        }
        if ($step <= 2026121003) {
            $dbman->drop_table(new \xmldb_table('local_delegateaccount_sess'));
        }
        if ($step <= 2026110600) {
            $dbman->drop_table(new \xmldb_table('local_delegateaccount_caps'));
        }
        if ($step <= 2026100800) {
            $dbman->change_field_default(
                $table,
                new \xmldb_field('notificationmode', XMLDB_TYPE_CHAR, '10', null, XMLDB_NOTNULL, null, 'site', 'activekey')
            );
        }
        if ($step > 2026082100) {
            return;
        }
        $indexes = [
            [XMLDB_INDEX_UNIQUE, ['realuserid', 'delegateduserid', 'activekey']],
            [XMLDB_INDEX_NOTUNIQUE, ['realuserid', 'activekey']],
            [XMLDB_INDEX_NOTUNIQUE, ['delegateduserid', 'activekey']],
            [XMLDB_INDEX_NOTUNIQUE, ['activekey', 'timestart', 'timeend']],
        ];
        foreach ($indexes as [$type, $fields]) {
            $dbman->drop_index($table, new \xmldb_index('index', $type, $fields));
        }
        $fields = ['timestart', 'timeend', 'timemodified', 'usermodified', 'timerevoked', 'userrevoked', 'activekey',
            'notificationmode', 'timenotified'];
        foreach ($fields as $field) {
            $dbman->drop_field($table, new \xmldb_field($field));
        }
        $dbman->add_index(
            $table,
            new \xmldb_index('real_delegated_unique', XMLDB_INDEX_UNIQUE, ['realuserid', 'delegateduserid'])
        );
    }

    /**
     * Runs the upgrade of a site whose last savepoint is the one before a step, and checks the resulting tables.
     *
     * @param int $step Savepoint of the first step that runs.
     */
    private function upgrade_from(int $step): void {
        global $DB;

        $previous = self::SAVEPOINTS[array_search($step, self::SAVEPOINTS, true) - 1];
        set_config('version', $previous, 'local_delegateaccount');

        $this->assertTrue(xmldb_local_delegateaccount_upgrade($previous));

        $this->assertEquals(
            self::SAVEPOINTS[count(self::SAVEPOINTS) - 1],
            get_config('local_delegateaccount', 'version')
        );
        $file = new \xmldb_file(__DIR__ . '/../db/install.xml');
        $this->assertTrue($file->loadXMLStructure());
        $this->assertSame([], $DB->get_manager()->check_database_schema($file->getStructure(), ['extratables' => false]));
    }

    /**
     * Stores a delegation with the columns the table has at this moment; the values of the others are ignored.
     *
     * @param int $realuserid The authorised user.
     * @param int $delegateduserid The delegated account.
     * @param array $values Values that replace the default ones.
     * @return int Identifier of the delegation.
     */
    private function insert_delegation(int $realuserid, int $delegateduserid, array $values = []): int {
        global $DB;

        return (int)$DB->insert_record('local_delegateaccount', (object)($values + [
            'realuserid' => $realuserid,
            'delegateduserid' => $delegateduserid,
            'timecreated' => 1700000000,
            'usercreated' => 2,
            'timestart' => 1700000000,
            'timemodified' => 1700000000,
            'usermodified' => 2,
            'notificationmode' => 'always',
        ]));
    }

    /**
     * Stores an entry of the standard log made through a delegation.
     *
     * @param int $userid The delegated account.
     * @param int $realuserid The authorised user.
     * @param int $time When it happened.
     * @param int $anonymous Whether the entry is anonymous.
     */
    private function insert_log(int $userid, int $realuserid, int $time, int $anonymous = 0): void {
        global $DB;

        $context = \context_system::instance();
        $DB->insert_record('logstore_standard_log', (object)[
            'eventname' => '\core\event\dashboard_viewed',
            'component' => 'core',
            'action' => 'viewed',
            'target' => 'dashboard',
            'crud' => 'r',
            'edulevel' => 0,
            'contextid' => $context->id,
            'contextlevel' => CONTEXT_SYSTEM,
            'contextinstanceid' => 0,
            'userid' => $userid,
            'courseid' => 0,
            'anonymous' => $anonymous,
            'timecreated' => $time,
            'realuserid' => $realuserid,
        ]);
    }
}
