---
id: UC-006
name: editDelegations
title: Edit the period of delegations
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 Edit the period of delegations — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/editDelegations/README.md) | **Analysis** | [Design](../../../design/use-cases/editDelegations/README.md) | [Implementation](../../../implementation/use-cases/editDelegations/README.md) | [Tests](../../../implementation/use-cases/editDelegations/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/editDelegations/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| EditDelegationsView | boundary | The page that the actor uses. |
| DelegationController | control | Creates, changes, revokes and lists the delegations, and decides whether an access is allowed. |
| SiteLimits | entity | The settings that bound the delegations of the site. |
| Delegation | entity | The permission of one authorised user to open one account, for a period. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `checkPeriod` or `checkLimits` returns the reason. |
| A2 | `findCurrent` returns fewer. |
| A3 | `checkLimits` counts it. |

## Collaboration

![Collaboration](./collaboration.svg)
