---
id: UC-009
name: findAccounts
title: Find my delegated accounts
actor: AuthorisedUser
package: Sessions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-011, RF-012
includes:
extends:
entryPoints:
interface: screens
---

# UC-009 Find my delegated accounts

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/findAccounts/README.md) | [Design](../../../design/use-cases/findAccounts/README.md) | [Implementation](../../../implementation/use-cases/findAccounts/README.md) | [Tests](../../../implementation/use-cases/findAccounts/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Authorised user |
| Package | Sessions |
| Goal | See which accounts the person can open now. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-011, RF-012 |
| Domain entities | Delegation, DelegatedAccount |

## Context

The user menu shows the first accounts, as many as the site sets, and the page **My delegated accounts** shows all of them. Two guided tours show where they are.

How it is done: [Use a delegated account](page:guides/teachers/use-a-delegated-account).

## Preconditions

- The person is a site administrator or holds `local/delegateaccount:use`.

## Postconditions

- Success: The accounts are listed with a button to open each one.
- Failure: The page says that there are no accounts.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Opens the user menu and selects **View all delegated accounts**. | Lists the accounts of the active delegations, with when each access ends. |
| 2 | Writes in the search. | Lists the accounts that match. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The person has no active delegation. | Adds nothing to the menu, and the page says that there are none yet. | End |
| A2 | 1 | The browser runs no scripts. | Leaves one link in the menu, to the page. | Step 1 |
| A3 | 1 | The person is inside another account. | Lists nothing. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-001 | A delegation is active when it is not revoked, its start has been reached and its end has not. |
| RN-015 | Nothing is managed from inside a delegated session. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
