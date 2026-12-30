---
id: UC-019
name: revokeDeletedAccount
title: Revoke the delegations of a deleted account
status: draft
origin: code
sourceOfTruth: code
---

# UC-019 Revoke the delegations of a deleted account — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/revokeDeletedAccount/README.md) | [Analysis](../../../analysis/use-cases/revokeDeletedAccount/README.md) | [Design](../../../design/use-cases/revokeDeletedAccount/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/revokeDeletedAccount/README.md#tests) |

Design: [README](../../../design/use-cases/revokeDeletedAccount/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `observer::user_deleted` | method | `classes/observer.php:43` | yes |
| `manager::revoke_delegations_of_user` | method | `classes/manager.php:700` | yes |
| `environment::installed` | method | `classes/environment.php:38` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| deleting_authorised_user_revokes_delegations | main flow, RN-017 | `tests/manager_test.php:669` | passing |
| the_observer_waits | A2 | `tests/environment_test.php:123` | passing |
| No automated test | A1 |  | not run |
