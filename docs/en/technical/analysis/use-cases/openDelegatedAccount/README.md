---
id: UC-002
name: openDelegatedAccount
title: Open a delegated account
status: draft
origin: code
sourceOfTruth: code
---

# UC-002 Open a delegated account — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openDelegatedAccount/README.md) | **Analysis** | [Design](../../../design/use-cases/openDelegatedAccount/README.md) | [Implementation](../../../implementation/use-cases/openDelegatedAccount/README.md) | [Tests](../../../implementation/use-cases/openDelegatedAccount/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/openDelegatedAccount/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| OpenDelegatedAccountView | boundary | The page that the actor uses. |
| SessionController | control | Opens, verifies and ends the delegated sessions. |
| DelegationController | control | Creates, changes, revokes and lists the delegations, and decides whether an access is allowed. |
| SessionPermissionController | control | Keeps the session permissions and applies them to a session. |
| Delegation | entity | The permission of one authorised user to open one account, for a period. |
| DelegatedAccount | entity | The account that is opened: it exists, is active and, unless the site allows it, is not of a site administrator. |
| AuthorisedUser | entity | A person who may open delegated accounts: a site administrator or someone with `local/delegateaccount:use`. |
| DelegatedSession | entity | A session opened through a delegation. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `checkAccess` returns `unauthorised`. |
| A2 | `checkAccess` returns `targetunavailable`. |
| A3 | `checkAccess` returns `privilegedtarget`. |
| A4 | `startSession` is not reached. |

## Collaboration

![Collaboration](./collaboration.svg)
