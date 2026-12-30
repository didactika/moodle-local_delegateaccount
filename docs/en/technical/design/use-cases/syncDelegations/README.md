---
id: UC-016
name: syncDelegations
title: Sync delegations with another system
status: draft
origin: code
sourceOfTruth: code
---

# UC-016 Sync delegations with another system — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/syncDelegations/README.md) | [Analysis](../../../analysis/use-cases/syncDelegations/README.md) | **Design** | [Implementation](../../../implementation/use-cases/syncDelegations/README.md) | [Tests](../../../implementation/use-cases/syncDelegations/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/syncDelegations/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `services` | declaration | `db/services.php:167` |
| `delegation_service::require_permission` | method | `classes/external/delegation_service.php:46` |
| `get_delegations::execute` | web service | `classes/external/get_delegations.php:57` |
| `create_delegations::execute` | web service | `classes/external/create_delegations.php:69` |
| `update_delegations::execute` | web service | `classes/external/update_delegations.php:67` |
| `get_delegation_activity::execute` | web service | `classes/external/get_delegation_activity.php:64` |
| `get_real_users_for_delegated_accounts::execute` | web service | `classes/external/get_real_users_for_delegated_accounts.php:58` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_delegateaccount_get_delegations` | `page`, `perpage`, `status`, `search` | total and records | `invalidparameter`, `nopermissions` |
| `local_delegateaccount_create_delegation` | `realuserid`, `delegateduserid`, `timestart`, `timeend`, `notificationmode` | result of the pair | `error_unauthorised_realuser`, `error_ineligibleuser` |
| `local_delegateaccount_get_real_users_for_delegated_accounts` | `delegateduserids`, `page`, `perpage` | who uses each account | `nopermissions` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_delegateaccount` | create, read, update |
