---
id: UC-005
name: reviewActivity
title: Review the activity of a delegation
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Review the activity of a delegation — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/reviewActivity/README.md) | [Analysis](../../../analysis/use-cases/reviewActivity/README.md) | [Design](../../../design/use-cases/reviewActivity/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/reviewActivity/README.md#tests) |

Design: [README](../../../design/use-cases/reviewActivity/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `pages/activity.php` | page | `pages/activity.php:33` | yes |
| `ActivityList` | component | `js/esm/src/ActivityList.tsx:122` | yes |
| `get_activity_list::execute` | web service | `classes/external/get_activity_list.php:67` | yes |
| `manager::get_delegation_activity_page` | method | `classes/manager.php:1256` | yes |
| `manager::get_delegation_log_selector` | method | `classes/manager.php:1220` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| The activity of a delegation is filtered by search and by date | main flow, RN-013 | `tests/behat/list_filters.feature:216` | passing |
| delegation_end_boundaries_are_unambiguous | RN-012 | `tests/manager_test.php:331` | passing |
| No automated test | A1, A2, A3 |  | not run |
