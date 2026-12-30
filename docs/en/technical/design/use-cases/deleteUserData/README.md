---
id: UC-018
name: deleteUserData
title: Delete the data of a person
status: draft
origin: code
sourceOfTruth: code
---

# UC-018 Delete the data of a person — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/deleteUserData/README.md) | [Analysis](../../../analysis/use-cases/deleteUserData/README.md) | **Design** | [Implementation](../../../implementation/use-cases/deleteUserData/README.md) | [Tests](../../../implementation/use-cases/deleteUserData/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/deleteUserData/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `provider::delete_data_for_user` | method | `classes/privacy/provider.php:317` |
| `provider::delete_user_data` | method | `classes/privacy/provider.php:351` |
| `session_capabilities::delete_for_delegations` | method | `classes/session_capabilities.php:273` |
| `manager::end_sessions` | method | `classes/manager.php:435` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `delete_data_for_user` | `approved_contextlist` | none | none |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_delegateaccount` | delete; update `usercreated`, `usermodified`, `userrevoked` |
| `local_delegateaccount_caps` | delete; update `usermodified` |
| `local_delegateaccount_sess` | delete |
