---
id: UC-001
name: createDelegations
title: Create delegations
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Create delegations — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/createDelegations/README.md) | **Analysis** | [Design](../../../design/use-cases/createDelegations/README.md) | [Implementation](../../../implementation/use-cases/createDelegations/README.md) | [Tests](../../../implementation/use-cases/createDelegations/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/createDelegations/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| CreateDelegationsView | boundary | The page that the actor uses. |
| DelegationController | control | Creates, changes, revokes and lists the delegations, and decides whether an access is allowed. |
| SessionPermissionController | control | Keeps the session permissions and applies them to a session. |
| NotificationController | control | Writes and sends the messages of a delegation. |
| SiteLimits | entity | The settings that bound the delegations of the site. |
| DelegatedAccount | entity | The account that is opened: it exists, is active and, unless the site allows it, is not of a site administrator. |
| Delegation | entity | The permission of one authorised user to open one account, for a period. |
| SessionPermission | entity | The permission of one capability inside delegated sessions: allow, prevent or prohibit. It belongs to one delegation or to the whole site. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `checkPeriod` returns the reason. |
| A2 | `checkLimits` returns the limit. |
| A3 | `canTakePart` is false. |
| A4 | `findCurrent` returns every pair. |
| A5 | `renewDelegation` copies the permissions. |

## Collaboration

![Collaboration](./collaboration.svg)
