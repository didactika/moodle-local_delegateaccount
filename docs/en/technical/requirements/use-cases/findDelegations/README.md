---
id: UC-007
name: findDelegations
title: Find people and delegations
actor: Manager
package: Delegations
status: draft
origin: code
sourceOfTruth: code
requirement: RF-008
includes:
extends:
entryPoints:
interface: screens
---

# UC-007 Find people and delegations

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/findDelegations/README.md) | [Design](../../../design/use-cases/findDelegations/README.md) | [Implementation](../../../implementation/use-cases/findDelegations/README.md) | [Tests](../../../implementation/use-cases/findDelegations/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Manager |
| Package | Delegations |
| Goal | Know who can use which accounts now, and until when. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-008 |
| Domain entities | Delegation, AuthorisedUser, DelegatedAccount |

## Context

The page has three tabs: the authorised users with the accounts in use and the next change, the people who keep delegations but have lost the permission, and every delegation of the site.

How it is done: [Find delegations](page:guides/managers/find-delegations).

## Preconditions

- The person holds `local/delegateaccount:view`, or `local/delegateaccount:manage` and no role denies them that one.
- The person is not inside a delegated session.

## Postconditions

- Success: The list holds only what the search and the statuses ask for.
- Failure: The list says that it did not load and offers to try again.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Opens **Delegated accounts** and chooses a tab. | Lists the first page, with the number of rows in each status. |
| 2 | Writes in the search, chooses one or several statuses, or sorts by a column. | Lists the rows that match. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | No role gives the permission to use delegated accounts. | Explains how to give it to whoever may manage roles. | Step 1 |
| A2 | 2 | Nothing matches. | Says so and offers to clear the filters. | Step 2 |
| A3 | 1 | The person opens the page of one authorised user. | Lists only their delegations, first the active ones when there are any. | Step 2 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-001 | A delegation is active when it is not revoked, its start has been reached and its end has not. |
| RN-023 | `local/delegateaccount:manage` gives every management action except those that a role denies to the person, and never the session permissions. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
