---
id: UC-001
name: createDelegations
title: Create delegations
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Create delegations — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/createDelegations/README.md) | [Analysis](../../../analysis/use-cases/createDelegations/README.md) | [Design](../../../design/use-cases/createDelegations/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/createDelegations/README.md#tests) |

Design: [README](../../../design/use-cases/createDelegations/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `CreateButton` | component | `js/esm/src/CreateButton.tsx:38` | yes |
| `assign_dynamic_form::validation` | method | `classes/form/assign_dynamic_form.php:100` | yes |
| `assign_dynamic_form::process_dynamic_submission` | method | `classes/form/assign_dynamic_form.php:164` | yes |
| `manager::create_delegations` | method | `classes/manager.php:516` | yes |
| `get_authorised_user_options::execute` | web service | `classes/external/get_authorised_user_options.php:54` | yes |
| `get_delegated_account_options::execute` | web service | `classes/external/get_delegated_account_options.php:54` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| An administrator creates a delegation from the management page | main flow | `tests/behat/delegated_accounts.feature:23` | passing |
| maximum_duration_applies_only_when_end_date_is_required | A1 | `tests/manager_test.php:494` | passing |
| delegation_limit_is_enforced_per_authorised_user | A2 | `tests/manager_test.php:396` | passing |
| ineligible_and_privileged_targets_are_rejected | A3 | `tests/manager_test.php:415` | passing |
| create_delegations_is_idempotent_and_excludes_self_delegation | A4, RN-025 | `tests/manager_test.php:32` | passing |
| expired_delegation_is_renewed | A5, RN-014 | `tests/manager_test.php:593` | passing |
