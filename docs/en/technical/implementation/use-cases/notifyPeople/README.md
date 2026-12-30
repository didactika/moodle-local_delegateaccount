---
id: UC-012
name: notifyPeople
title: Notify the people of a delegation
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Notify the people of a delegation — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/notifyPeople/README.md) | [Analysis](../../../analysis/use-cases/notifyPeople/README.md) | [Design](../../../design/use-cases/notifyPeople/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/notifyPeople/README.md#tests) |

Design: [README](../../../design/use-cases/notifyPeople/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `notification_manager::notify` | method | `classes/notification_manager.php:60` | yes |
| `notification_manager::should_notify` | method | `classes/notification_manager.php:250` | yes |
| `notification_manager::render_message` | method | `classes/notification_manager.php:371` | yes |
| `messageproviders` | declaration | `db/messages.php:27` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| granted_message_is_worded_for_each_recipient | main flow | `tests/notification_test.php:66` | passing |
| never_policy_applies_to_existing_delegations | A1, RN-021 | `tests/notification_test.php:264` | passing |
| site_language_is_used_when_profile_language_is_unavailable | A3 | `tests/notification_test.php:160` | passing |
| No automated test | A2, A4 |  | not run |
