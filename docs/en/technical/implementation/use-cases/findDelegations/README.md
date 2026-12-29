---
id: UC-007
name: findDelegations
title: Find people and delegations
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Find people and delegations — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/findDelegations/README.md) | [Analysis](../../../analysis/use-cases/findDelegations/README.md) | [Design](../../../design/use-cases/findDelegations/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/findDelegations/README.md#tests) |

Design: [README](../../../design/use-cases/findDelegations/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `pages/manage.php` | page | `pages/manage.php:35` | yes |
| `pages/delegations.php` | page | `pages/delegations.php:33` | yes |
| `PeopleList` | component | `js/esm/src/PeopleList.tsx:95` | yes |
| `get_user_list::execute` | web service | `classes/external/get_user_list.php:65` | yes |
| `get_delegation_list::execute` | web service | `classes/external/get_delegation_list.php:62` | yes |
| `listing::delegations` | method | `classes/local/listing.php:170` | yes |
| `listing::users` | method | `classes/local/listing.php:65` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| The authorised users are filtered by each status, by several and by search | main flow | `tests/behat/list_filters.feature:39` | passing |
| role_setup_help_icon_until_a_role_grants_use | A1 | `tests/manager_test.php:565` | passing |
| The delegations of one person are filtered by status and by search | A2, A3 | `tests/behat/list_filters.feature:162` | passing |
| manage_grants_every_management_action | RN-023 | `tests/permission_test.php:57` | passing |
