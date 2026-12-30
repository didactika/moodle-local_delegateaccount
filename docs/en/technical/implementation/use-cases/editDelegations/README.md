---
id: UC-006
name: editDelegations
title: Edit the period of delegations
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 Edit the period of delegations — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/editDelegations/README.md) | [Analysis](../../../analysis/use-cases/editDelegations/README.md) | [Design](../../../design/use-cases/editDelegations/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/editDelegations/README.md#tests) |

Design: [README](../../../design/use-cases/editDelegations/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `DelegationActions` | component | `js/esm/src/DelegationActions.tsx:63` | yes |
| `bulk_edit_dynamic_form::validation` | method | `classes/form/bulk_edit_dynamic_form.php:56` | yes |
| `bulk_edit_dynamic_form::process_dynamic_submission` | method | `classes/form/bulk_edit_dynamic_form.php:90` | yes |
| `manager::update_delegations` | method | `classes/manager.php:762` | yes |
| `manager::validate_update` | method | `classes/manager.php:1429` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| bulk_update_is_scoped_to_one_authorised_user | main flow | `tests/manager_test.php:219` | passing |
| end_date_is_later_than_the_start_date | A1, RN-022 | `tests/manager_test.php:480` | passing |
| bulk_update_rejects_mixed_owner_selection_atomically | A2 | `tests/manager_test.php:270` | passing |
| update_reactivation_respects_delegation_limit | A3 | `tests/delegated_session_test.php:298` | passing |
