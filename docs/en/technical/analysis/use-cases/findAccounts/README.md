---
id: UC-009
name: findAccounts
title: Find my delegated accounts
status: draft
origin: code
sourceOfTruth: code
---

# UC-009 Find my delegated accounts — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/findAccounts/README.md) | **Analysis** | [Design](../../../design/use-cases/findAccounts/README.md) | [Implementation](../../../implementation/use-cases/findAccounts/README.md) | [Tests](../../../implementation/use-cases/findAccounts/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/findAccounts/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| FindAccountsView | boundary | The page that the actor uses. |
| SessionController | control | Opens, verifies and ends the delegated sessions. |
| DelegationController | control | Creates, changes, revokes and lists the delegations, and decides whether an access is allowed. |
| Delegation | entity | The permission of one authorised user to open one account, for a period. |
| DelegatedAccount | entity | The account that is opened: it exists, is active and, unless the site allows it, is not of a site administrator. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `listAccounts` returns none. |
| A2 | `addMenuLink` adds it on the server. |
| A3 | `isInsideAccount` is true. |

## Collaboration

![Collaboration](./collaboration.svg)
