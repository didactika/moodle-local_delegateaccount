---
id: UC-008
name: openDelegation
title: Open a delegation
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Open a delegation — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openDelegation/README.md) | **Analysis** | [Design](../../../design/use-cases/openDelegation/README.md) | [Implementation](../../../implementation/use-cases/openDelegation/README.md) | [Tests](../../../implementation/use-cases/openDelegation/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/openDelegation/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| OpenDelegationView | boundary | The page that the actor uses. |
| DelegationController | control | Creates, changes, revokes and lists the delegations, and decides whether an access is allowed. |
| SessionPermissionController | control | Keeps the session permissions and applies them to a session. |
| Delegation | entity | The permission of one authorised user to open one account, for a period. |
| AuthorisedUser | entity | A person who may open delegated accounts: a site administrator or someone with `local/delegateaccount:use`. |
| SessionPermission | entity | The permission of one capability inside delegated sessions: allow, prevent or prohibit. It belongs to one delegation or to the whole site. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `isRevoked` hides the actions. |
| A2 | `readHistory` finds no name. |
| A3 | `countPermissions` gives the number. |

## Collaboration

![Collaboration](./collaboration.svg)
