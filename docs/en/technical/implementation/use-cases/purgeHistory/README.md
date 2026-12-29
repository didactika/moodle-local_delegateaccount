---
id: UC-020
name: purgeHistory
title: Delete old ended delegations
status: draft
origin: code
sourceOfTruth: code
---

# UC-020 Delete old ended delegations — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/purgeHistory/README.md) | [Analysis](../../../analysis/use-cases/purgeHistory/README.md) | [Design](../../../design/use-cases/purgeHistory/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/purgeHistory/README.md#tests) |

Design: [README](../../../design/use-cases/purgeHistory/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `db/tasks.php` | declaration | `db/tasks.php:29` | yes |
| `purge_history::execute` | method | `classes/task/purge_history.php:41` | yes |
| `manager::purge_history` | method | `classes/manager.php:726` | yes |
| `settings.php` | page | `settings.php:97` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| it_deletes_only_the_delegations_that_ended_before_the_retention | main flow, RN-028 | `tests/history_retention_test.php:35` | passing |
| it_deletes_the_session_permissions_and_sessions_of_what_it_deletes | main flow | `tests/history_retention_test.php:68` | passing |
| it_goes_on_until_no_batch_is_left | main flow | `tests/history_retention_test.php:101` | passing |
| it_keeps_everything_by_default | A1 | `tests/history_retention_test.php:117` | passing |
| the_task_is_scheduled | main flow | `tests/history_retention_test.php:133` | passing |
