---
id: UC-010
name: verifySession
title: Verify a delegated session
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Verify a delegated session — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/verifySession/README.md) | [Analysis](../../../analysis/use-cases/verifySession/README.md) | [Design](../../../design/use-cases/verifySession/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/verifySession/README.md#tests) |

Design: [README](../../../design/use-cases/verifySession/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `after_config::execute` | method | `classes/hook/after_config.php:39` | yes |
| `manager::end_invalid_delegated_session` | method | `classes/manager.php:472` | yes |
| `session_capabilities::apply` | method | `classes/session_capabilities.php:357` | yes |
| `manager::record_use` | method | `classes/manager.php:394` | yes |
| `observer::access_changed` | method | `classes/observer.php:32` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| valid_delegated_session_is_kept | main flow | `tests/delegated_session_test.php:148` | passing |
| core_login_as_session_is_ignored | A1 | `tests/delegated_session_test.php:284` | passing |
| delegated_session_ends_after_expiry | A2, RN-006 | `tests/delegated_session_test.php:248` | passing |
| session_is_remembered_by_its_next_request | A4 | `tests/delegated_session_test.php:189` | passing |
| overrides_survive_a_role_change_in_the_request | RN-007 | `tests/session_capabilities_test.php:200` | passing |
| No automated test | A3 |  | not run |
