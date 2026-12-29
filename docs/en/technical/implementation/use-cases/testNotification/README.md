---
id: UC-013
name: testNotification
title: Send a test notification
status: draft
origin: code
sourceOfTruth: code
---

# UC-013 Send a test notification — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/testNotification/README.md) | [Analysis](../../../analysis/use-cases/testNotification/README.md) | [Design](../../../design/use-cases/testNotification/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/testNotification/README.md#tests) |

Design: [README](../../../design/use-cases/testNotification/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `pages/testnotification.php` | page | `pages/testnotification.php:32` | yes |
| `test_notification_form` | class | `classes/form/test_notification_form.php:32` | yes |
| `notification_manager::send_test` | method | `classes/notification_manager.php:129` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| An administrator sends a test notification from the settings | main flow | `tests/behat/delegated_accounts.feature:163` | passing |
| test_notification_uses_the_saved_message | main flow | `tests/notification_test.php:304` | passing |
| No automated test | A1, A2 |  | not run |
