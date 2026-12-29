---
id: UC-017
name: exportUserData
title: Export the data of a person
status: draft
origin: code
sourceOfTruth: code
---

# UC-017 Export the data of a person — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/exportUserData/README.md) | [Analysis](../../../analysis/use-cases/exportUserData/README.md) | [Design](../../../design/use-cases/exportUserData/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/exportUserData/README.md#tests) |

Design: [README](../../../design/use-cases/exportUserData/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `provider::export_user_data` | method | `classes/privacy/provider.php:169` | yes |
| `provider::get_metadata` | method | `classes/privacy/provider.php:44` | yes |
| `provider::get_session_times` | method | `classes/privacy/provider.php:281` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| export_of_notification_time | main flow | `tests/privacy/provider_test.php:180` | passing |
| export_of_sessions | A2 | `tests/privacy/provider_test.php:248` | passing |
| export_of_overrides | A3 | `tests/privacy/provider_test.php:199` | passing |
| No automated test | A1 |  | not run |
