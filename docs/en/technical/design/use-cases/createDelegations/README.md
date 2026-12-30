---
id: UC-001
name: createDelegations
title: Create delegations
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Create delegations — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/createDelegations/README.md) | [Analysis](../../../analysis/use-cases/createDelegations/README.md) | **Design** | [Implementation](../../../implementation/use-cases/createDelegations/README.md) | [Tests](../../../implementation/use-cases/createDelegations/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/createDelegations/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `CreateButton` | component | `js/esm/src/CreateButton.tsx:38` |
| `assign_dynamic_form::validation` | method | `classes/form/assign_dynamic_form.php:100` |
| `assign_dynamic_form::process_dynamic_submission` | method | `classes/form/assign_dynamic_form.php:164` |
| `manager::create_delegations` | method | `classes/manager.php:519` |
| `get_authorised_user_options::execute` | web service | `classes/external/get_authorised_user_options.php:54` |
| `get_delegated_account_options::execute` | web service | `classes/external/get_delegated_account_options.php:54` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_delegateaccount_create_delegations` | `realuserids`, `delegateduserids`, `timestart`, `timeend`, `notificationmode` | one result for each pair | `error_invalidperiod`, `error_maxbulkoperations`, `error_maxdelegations`, `error_ineligibleuser`, `error_privilegedtarget` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_delegateaccount` | create; close the expired one |
| `local_delegateaccount_caps` | create the copy |
