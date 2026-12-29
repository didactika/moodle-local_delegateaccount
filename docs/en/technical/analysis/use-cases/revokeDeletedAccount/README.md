---
id: UC-019
name: revokeDeletedAccount
title: Revoke the delegations of a deleted account
status: draft
origin: code
sourceOfTruth: code
---

# UC-019 Revoke the delegations of a deleted account — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/revokeDeletedAccount/README.md) | **Analysis** | [Design](../../../design/use-cases/revokeDeletedAccount/README.md) | [Implementation](../../../implementation/use-cases/revokeDeletedAccount/README.md) | [Tests](../../../implementation/use-cases/revokeDeletedAccount/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/revokeDeletedAccount/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| AccountDeleted | boundary | Where Moodle or the cron starts it. |
| DelegationController | control | Creates, changes, revokes and lists the delegations, and decides whether an access is allowed. |
| SessionController | control | Opens, verifies and ends the delegated sessions. |
| Delegation | entity | The permission of one authorised user to open one account, for a period. |
| DelegatedSession | entity | A session opened through a delegation. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `findOwn` returns none. |
| A2 | `isInstalled` is false. |

## Collaboration

![Collaboration](./collaboration.svg)
