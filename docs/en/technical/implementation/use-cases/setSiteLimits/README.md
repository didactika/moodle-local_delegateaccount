---
id: UC-014
name: setSiteLimits
title: Set the limits of the site
status: draft
origin: code
sourceOfTruth: code
---

# UC-014 Set the limits of the site — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/setSiteLimits/README.md) | [Analysis](../../../analysis/use-cases/setSiteLimits/README.md) | [Design](../../../design/use-cases/setSiteLimits/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/setSiteLimits/README.md#tests) |

Design: [README](../../../design/use-cases/setSiteLimits/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `settings.php` | page | `settings.php:39` | yes |
| `manager::get_delegation_limit_error` | method | `classes/manager.php:1494` | yes |
| `manager::get_bulk_operation_error` | method | `classes/manager.php:1543` | yes |
| `manager::protect_privileged_targets` | method | `classes/manager.php:507` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| delegation_limit_is_enforced_per_authorised_user | main flow | `tests/manager_test.php:396` | passing |
| open_ended_delegation_can_be_disabled | A1 | `tests/manager_test.php:380` | passing |
| ineligible_and_privileged_targets_are_rejected | A3, RN-004 | `tests/manager_test.php:415` | passing |
| No automated test | A2 |  | not run |
