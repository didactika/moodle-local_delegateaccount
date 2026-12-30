---
id: UC-018
name: deleteUserData
title: Delete the data of a person
status: draft
origin: code
sourceOfTruth: code
---

# UC-018 Delete the data of a person — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/deleteUserData/README.md) | [Analysis](../../../analysis/use-cases/deleteUserData/README.md) | [Design](../../../design/use-cases/deleteUserData/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/deleteUserData/README.md#tests) |

Design: [README](../../../design/use-cases/deleteUserData/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `provider::delete_data_for_user` | method | `classes/privacy/provider.php:317` | yes |
| `provider::delete_user_data` | method | `classes/privacy/provider.php:351` | yes |
| `session_capabilities::delete_for_delegations` | method | `classes/session_capabilities.php:273` | yes |
| `manager::end_sessions` | method | `classes/manager.php:435` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| deletion_of_sessions | main flow, RN-024 | `tests/privacy/provider_test.php:270` | passing |
| No automated test | A1, A2 |  | not run |
