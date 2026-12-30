---
id: UC-016
name: syncDelegations
title: Sync delegations with another system
status: draft
origin: code
sourceOfTruth: code
---

# UC-016 Sync delegations with another system — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/syncDelegations/README.md) | **Analysis** | [Design](../../../design/use-cases/syncDelegations/README.md) | [Implementation](../../../implementation/use-cases/syncDelegations/README.md) | [Tests](../../../implementation/use-cases/syncDelegations/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/syncDelegations/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| WebService | boundary | Where Moodle or the cron starts it. |
| DelegationController | control | Creates, changes, revokes and lists the delegations, and decides whether an access is allowed. |
| ActivityRecordController | control | Reads the activity of a delegation from the log of Moodle. |
| Delegation | entity | The permission of one authorised user to open one account, for a period. |
| AuthorisedUser | entity | A person who may open delegated accounts: a site administrator or someone with `local/delegateaccount:use`. |
| ActivityRecord | entity | An event of the log of Moodle made by the authorised user in the delegated account. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `checkPermission` fails. |
| A2 | `checkPage` fails. |
| A3 | `findCurrent` returns it. |
| A4 | `checkConfirmed` fails. |

## Collaboration

![Collaboration](./collaboration.svg)
