---
id: UC-004
name: revokeDelegations
title: Revoke delegations
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Revoke delegations — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/revokeDelegations/README.md) | **Analysis** | [Design](../../../design/use-cases/revokeDelegations/README.md) | [Implementation](../../../implementation/use-cases/revokeDelegations/README.md) | [Tests](../../../implementation/use-cases/revokeDelegations/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/revokeDelegations/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| RevokeDelegationsView | boundary | The page that the actor uses. |
| DelegationController | control | Creates, changes, revokes and lists the delegations, and decides whether an access is allowed. |
| SessionController | control | Opens, verifies and ends the delegated sessions. |
| NotificationController | control | Writes and sends the messages of a delegation. |
| SiteLimits | entity | The settings that bound the delegations of the site. |
| Delegation | entity | The permission of one authorised user to open one account, for a period. |
| DelegatedSession | entity | A session opened through a delegation. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | The view sends nothing. |
| A2 | `checkLimits` returns the limit. |
| A3 | `findCurrent` leaves it out. |

## Collaboration

![Collaboration](./collaboration.svg)
