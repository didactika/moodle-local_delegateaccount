---
id: UC-004
name: revokeDelegations
title: Revoke delegations
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Revoke delegations — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/revokeDelegations/README.md) | [Analysis](../../../analysis/use-cases/revokeDelegations/README.md) | **Design** | [Implementation](../../../implementation/use-cases/revokeDelegations/README.md) | [Tests](../../../implementation/use-cases/revokeDelegations/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/revokeDelegations/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `RevokeDialog` | component | `js/esm/src/components/RevokeDialog.tsx:24` |
| `revoke_delegations::execute` | web service | `classes/external/revoke_delegations.php:56` |
| `manager::revoke_delegations` | method | `classes/manager.php:641` |
| `manager::end_sessions` | method | `classes/manager.php:438` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_delegateaccount_revoke_delegations` | `delegationids`, `confirm` | `revokedcount` | `invalidparameter`, `error_maxbulkoperations` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_delegateaccount` | update `timerevoked`, `userrevoked`, `activekey` |
| `local_delegateaccount_sess` | delete |
