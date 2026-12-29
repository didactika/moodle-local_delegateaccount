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

use local_delegateaccount\task\purge_history;

/**
 * Tests of the deletion of the ended delegations that are older than the retention of the site.
 *
 * @package    local_delegateaccount
 * @category   test
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers     \local_delegateaccount\task\purge_history
 * @covers     \local_delegateaccount\manager::purge_history
 */
final class history_retention_test extends \advanced_testcase {
    /**
     * Only what ended longer ago than the retention goes, counted from the revocation or else from the end date.
     */
    public function test_it_deletes_only_the_delegations_that_ended_before_the_retention(): void {
        global $DB;

        $this->resetAfterTest();
        set_config('historyretentiondays', 30, 'local_delegateaccount');
        $old = time() - 31 * DAYSECS;
        $recent = time() - 29 * DAYSECS;
        $deleted = [
            'expired' => $this->delegation(1, ['timeend' => $old]),
            'revoked' => $this->delegation(2, ['timerevoked' => $old, 'activekey' => 1]),
        ];
        $kept = [
            'recently expired' => $this->delegation(3, ['timeend' => $recent]),
            'recently revoked, with an old end' => $this->delegation(4, ['timeend' => $old, 'timerevoked' => $recent]),
            'without an end' => $this->delegation(5, ['timestart' => $old]),
            'current' => $this->delegation(6, ['timestart' => $old, 'timeend' => time() + DAYSECS]),
            'scheduled' => $this->delegation(7, ['timestart' => time() + DAYSECS]),
        ];

        $this->expectOutputString('local_delegateaccount: deleted 2 old delegation(s).' . PHP_EOL);
        (new purge_history())->execute();

        foreach ($deleted as $name => $id) {
            $this->assertFalse($DB->record_exists('local_delegateaccount', ['id' => $id]), $name);
        }
        foreach ($kept as $name => $id) {
            $this->assertTrue($DB->record_exists('local_delegateaccount', ['id' => $id]), $name);
        }
    }

    /**
     * A deleted delegation takes its session permissions and open sessions with it, and those of the site stay.
     */
    public function test_it_deletes_the_session_permissions_and_sessions_of_what_it_deletes(): void {
        global $DB;

        $this->resetAfterTest();
        set_config('historyretentiondays', 1, 'local_delegateaccount');
        $gone = $this->delegation(1, ['timeend' => time() - 2 * DAYSECS]);
        $stays = $this->delegation(2, []);
        foreach ([$gone, $stays, 0] as $delegationid) {
            $DB->insert_record('local_delegateaccount_caps', (object) [
                'delegationid' => $delegationid,
                'capability' => 'moodle/course:view',
                'permission' => CAP_PREVENT,
                'timemodified' => time(),
                'usermodified' => 2,
            ]);
        }
        $DB->insert_record(manager::SESSIONS_TABLE, (object) [
            'delegationid' => $gone,
            'sid' => 'ended-session',
            'timecreated' => time(),
        ]);

        $this->assertSame(1, manager::purge_history());

        $this->assertFalse($DB->record_exists('local_delegateaccount_caps', ['delegationid' => $gone]));
        $this->assertFalse($DB->record_exists(manager::SESSIONS_TABLE, ['delegationid' => $gone]));
        $this->assertTrue($DB->record_exists('local_delegateaccount_caps', ['delegationid' => $stays]));
        $this->assertTrue($DB->record_exists('local_delegateaccount_caps', ['delegationid' => 0]));
    }

    /**
     * More delegations than one batch holds are all deleted in the same run.
     */
    public function test_it_goes_on_until_no_batch_is_left(): void {
        global $DB;

        $this->resetAfterTest();
        set_config('historyretentiondays', 1, 'local_delegateaccount');
        for ($i = 1; $i <= 501; $i++) {
            $this->delegation($i, ['timeend' => 1000]);
        }

        $this->assertSame(501, manager::purge_history());
        $this->assertSame(0, $DB->count_records('local_delegateaccount'));
    }

    /**
     * Unset or zero, the retention keeps everything.
     */
    public function test_it_keeps_everything_by_default(): void {
        global $DB;

        $this->resetAfterTest();
        $this->delegation(1, ['timeend' => 1000]);

        $this->assertSame(0, manager::purge_history());
        set_config('historyretentiondays', 0, 'local_delegateaccount');
        $this->assertSame(0, manager::purge_history());

        $this->assertSame(1, $DB->count_records('local_delegateaccount'));
    }

    /**
     * The task is installed and has a name.
     */
    public function test_the_task_is_scheduled(): void {
        $task = \core\task\manager::get_scheduled_task('\\' . purge_history::class);

        $this->assertInstanceOf(purge_history::class, $task);
        $this->assertSame(get_string('task:purge_history', 'local_delegateaccount'), $task->get_name());
    }

    /**
     * Stores a delegation between two made-up accounts.
     *
     * @param int $pair Number that keeps the pair of accounts apart from the others.
     * @param array $values Values that replace the default ones.
     * @return int Identifier of the delegation.
     */
    private function delegation(int $pair, array $values): int {
        global $DB;

        return (int) $DB->insert_record('local_delegateaccount', (object) ($values + [
            'realuserid' => 1000 + $pair,
            'delegateduserid' => 2000 + $pair,
            'timecreated' => 1000,
            'usercreated' => 2,
            'timestart' => 1000,
            'timemodified' => 1000,
            'usermodified' => 2,
            'notificationmode' => 'never',
        ]));
    }
}
