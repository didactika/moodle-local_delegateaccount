---
id: UC-016
name: syncDelegations
title: Sync delegations with another system
status: draft
origin: code
sourceOfTruth: code
---

# UC-016 Sync delegations with another system — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/syncDelegations/README.md) | [Analysis](../../../analysis/use-cases/syncDelegations/README.md) | [Design](../../../design/use-cases/syncDelegations/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/syncDelegations/README.md#tests) |

Design: [README](../../../design/use-cases/syncDelegations/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `services` | declaration | `db/services.php:167` | yes |
| `delegation_service::require_permission` | method | `classes/external/delegation_service.php:46` | yes |
| `get_delegations::execute` | web service | `classes/external/get_delegations.php:57` | yes |
| `create_delegations::execute` | web service | `classes/external/create_delegations.php:69` | yes |
| `update_delegations::execute` | web service | `classes/external/update_delegations.php:67` | yes |
| `get_delegation_activity::execute` | web service | `classes/external/get_delegation_activity.php:64` | yes |
| `get_real_users_for_delegated_accounts::execute` | web service | `classes/external/get_real_users_for_delegated_accounts.php:58` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| create_and_list_delegations_are_idempotent | main flow, A3 | `tests/delegation_api_test.php:162` | passing |
| service_functions_enforce_independent_capabilities | A1 | `tests/delegation_api_test.php:209` | passing |
| service_rejects_oversized_pages | A2 | `tests/delegation_api_test.php:312` | passing |
| service_revocation_requires_confirmation | A4 | `tests/delegation_api_test.php:227` | passing |
