---
id: UC-015
name: configureNotifications
title: Configure the notifications
status: draft
origin: code
sourceOfTruth: code
---

# UC-015 Configure the notifications — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/configureNotifications/README.md) | [Analysis](../../../analysis/use-cases/configureNotifications/README.md) | [Design](../../../design/use-cases/configureNotifications/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/configureNotifications/README.md#tests) |

Design: [README](../../../design/use-cases/configureNotifications/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `settings.php` | page | `settings.php:43` | yes |
| `admin_setting_notificationtemplate` | class | `classes/admin_setting_notificationtemplate.php:26` | yes |
| `admin_setting_notificationsubject` | class | `classes/admin_setting_notificationsubject.php:26` | yes |
| `admin_setting_messagechooser` | class | `classes/admin_setting_messagechooser.php:32` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| messages_and_subjects_are_set_apart_for_each_recipient | main flow | `tests/notification_test.php:325` | passing |
| unknown_placeholders_are_refused | A2 | `tests/notification_test.php:357` | passing |
| built_in_message_links_to_the_accounts_and_the_preferences | A3 | `tests/notification_test.php:370` | passing |
| No automated test | A1 |  | not run |
