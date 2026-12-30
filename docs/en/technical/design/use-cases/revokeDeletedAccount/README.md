---
id: UC-019
name: revokeDeletedAccount
title: Revoke the delegations of a deleted account
status: draft
origin: code
sourceOfTruth: code
---

# UC-019 Revoke the delegations of a deleted account — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/revokeDeletedAccount/README.md) | [Analysis](../../../analysis/use-cases/revokeDeletedAccount/README.md) | **Design** | [Implementation](../../../implementation/use-cases/revokeDeletedAccount/README.md) | [Tests](../../../implementation/use-cases/revokeDeletedAccount/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/revokeDeletedAccount/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `observer::user_deleted` | method | `classes/observer.php:43` |
| `manager::revoke_delegations_of_user` | method | `classes/manager.php:700` |
| `environment::installed` | method | `classes/environment.php:38` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `user_deleted` | `\core\event\user_deleted` | none | none |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_delegateaccount` | update `timerevoked`, `activekey` |
| `local_delegateaccount_sess` | delete |
