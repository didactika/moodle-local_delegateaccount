---
id: UC-008
name: openDelegation
title: Open a delegation
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Open a delegation — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openDelegation/README.md) | [Analysis](../../../analysis/use-cases/openDelegation/README.md) | [Design](../../../design/use-cases/openDelegation/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/openDelegation/README.md#tests) |

Design: [README](../../../design/use-cases/openDelegation/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `pages/delegation.php` | page | `pages/delegation.php:34` | yes |
| `manager::get_delegation_status` | method | `classes/manager.php:853` | yes |
| `manager::get_delegation_display_end` | method | `classes/manager.php:901` | yes |
| `session_capabilities::get_overrides` | method | `classes/session_capabilities.php:72` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| The pages of a person, of a delegation and of its activity | main flow | `tests/behat/accessibility.feature:38` | passing |
| No automated test | A1, A2, A3 |  | not run |
