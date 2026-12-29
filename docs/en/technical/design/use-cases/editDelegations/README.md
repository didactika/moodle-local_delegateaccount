---
id: UC-006
name: editDelegations
title: Edit the period of delegations
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 Edit the period of delegations — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/editDelegations/README.md) | [Analysis](../../../analysis/use-cases/editDelegations/README.md) | **Design** | [Implementation](../../../implementation/use-cases/editDelegations/README.md) | [Tests](../../../implementation/use-cases/editDelegations/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/editDelegations/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `DelegationActions` | component | `js/esm/src/DelegationActions.tsx:63` |
| `bulk_edit_dynamic_form::validation` | method | `classes/form/bulk_edit_dynamic_form.php:56` |
| `bulk_edit_dynamic_form::process_dynamic_submission` | method | `classes/form/bulk_edit_dynamic_form.php:90` |
| `manager::update_delegations` | method | `classes/manager.php:800` |
| `manager::validate_update` | method | `classes/manager.php:1467` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_delegateaccount_update_delegations` | `delegationids`, `realuserid`, `timestart`, `timeend`, `notificationmode` | `updatedcount` | `error_invaliddelegations`, `error_invalidperiod`, `error_maxdelegations` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_delegateaccount` | update `timestart`, `timeend`, `notificationmode` |
