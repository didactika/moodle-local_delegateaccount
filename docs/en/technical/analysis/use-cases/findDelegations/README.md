---
id: UC-007
name: findDelegations
title: Find people and delegations
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Find people and delegations — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/findDelegations/README.md) | **Analysis** | [Design](../../../design/use-cases/findDelegations/README.md) | [Implementation](../../../implementation/use-cases/findDelegations/README.md) | [Tests](../../../implementation/use-cases/findDelegations/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/findDelegations/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| FindDelegationsView | boundary | The page that the actor uses. |
| DelegationController | control | Creates, changes, revokes and lists the delegations, and decides whether an access is allowed. |
| AuthorisedUser | entity | A person who may open delegated accounts: a site administrator or someone with `local/delegateaccount:use`. |
| Delegation | entity | The permission of one authorised user to open one account, for a period. |
| DelegatedAccount | entity | The account that is opened: it exists, is active and, unless the site allows it, is not of a site administrator. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `needsRole` is true. |
| A2 | `listDelegations` returns none. |
| A3 | `getFirstStatus` chooses the status. |

## Collaboration

![Collaboration](./collaboration.svg)
