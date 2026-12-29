---
id: UC-009
name: findAccounts
title: Find my delegated accounts
status: draft
origin: code
sourceOfTruth: code
---

# UC-009 Find my delegated accounts — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/findAccounts/README.md) | [Analysis](../../../analysis/use-cases/findAccounts/README.md) | [Design](../../../design/use-cases/findAccounts/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/findAccounts/README.md#tests) |

Design: [README](../../../design/use-cases/findAccounts/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `pages/accounts.php` | page | `pages/accounts.php:32` | yes |
| `MyAccounts` | component | `js/esm/src/MyAccounts.tsx:82` | yes |
| `get_my_accounts::execute` | web service | `classes/external/get_my_accounts.php:56` | yes |
| `listing::my_accounts` | method | `classes/local/listing.php:263` | yes |
| `extend_user_menu::execute` | method | `classes/hook/extend_user_menu.php:35` | yes |
| `local_delegateaccount_import_tours` | function | `lib.php:35` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| An authorised user searches their accounts | main flow | `tests/behat/list_filters.feature:199` | passing |
| user_without_active_delegation_has_no_fallback_link | A1 | `tests/extend_user_menu_test.php:69` | passing |
| active_delegations_add_one_native_fallback_link | A2 | `tests/extend_user_menu_test.php:32` | passing |
| No automated test | A3 |  | not run |
