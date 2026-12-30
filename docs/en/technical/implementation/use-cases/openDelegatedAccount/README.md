---
id: UC-002
name: openDelegatedAccount
title: Open a delegated account
status: draft
origin: code
sourceOfTruth: code
---

# UC-002 Open a delegated account — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openDelegatedAccount/README.md) | [Analysis](../../../analysis/use-cases/openDelegatedAccount/README.md) | [Design](../../../design/use-cases/openDelegatedAccount/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/openDelegatedAccount/README.md#tests) |

Design: [README](../../../design/use-cases/openDelegatedAccount/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `pages/loginas.php` | page | `pages/loginas.php:29` | yes |
| `before_top_of_body::execute` | method | `classes/hook/before_top_of_body.php:35` | yes |
| `extend_user_menu::execute` | method | `classes/hook/extend_user_menu.php:35` | yes |
| `manager::get_delegated_access_error` | method | `classes/manager.php:328` | yes |
| `manager::start_delegated_session` | method | `classes/manager.php:370` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| An authorised user opens a delegated account from the user menu | main flow | `tests/behat/delegated_accounts.feature:36` | passing |
| access_is_allowed_for_valid_delegation | main flow, RN-003 | `tests/delegated_session_test.php:66` | passing |
| access_is_refused_for_unavailable_targets | A2 | `tests/delegated_session_test.php:88` | passing |
| access_is_refused_when_target_becomes_site_admin | A3 | `tests/delegated_session_test.php:73` | passing |
| real_user_enters_the_courses_of_the_account | RN-026 | `tests/session_capabilities_test.php:357` | passing |
| record_use | RN-027 | `tests/delegated_session_test.php:366` | passing |
| No automated test | A1, A4 |  | not run |
