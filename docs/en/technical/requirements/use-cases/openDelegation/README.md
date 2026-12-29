---
id: UC-008
name: openDelegation
title: Open a delegation
actor: Manager
package: Audit
status: draft
origin: code
sourceOfTruth: code
requirement: RF-009
includes:
extends:
entryPoints:
interface: screens
---

# UC-008 Open a delegation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/openDelegation/README.md) | [Design](../../../design/use-cases/openDelegation/README.md) | [Implementation](../../../implementation/use-cases/openDelegation/README.md) | [Tests](../../../implementation/use-cases/openDelegation/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Manager |
| Package | Audit |
| Goal | See the details of a delegation and who created, changed or revoked it. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-009 |
| Domain entities | Delegation, SessionPermission, AuthorisedUser, DelegatedAccount |

## Context

The page has two tabs: the summary, with the history, and the session permissions.

How it is done: [Find delegations](page:guides/managers/find-delegations).

## Preconditions

- The person holds `local/delegateaccount:view`, or `local/delegateaccount:manage` and no role denies them that one.
- The person is not inside a delegated session.

## Postconditions

- Success: The details, the last use and the history are on the page.
- Failure: Moodle says that the delegation does not exist.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects the name of the account in a list. | Shows the period, the status, the last use, the notification and the history of the delegation. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The delegation is revoked. | Shows it with the revocation in the history and without the actions that change it. | End |
| A2 | 1 | Whoever changed it no longer has an account. | Says **Deleted user** in the history. | End |
| A3 | 1 | The person opens the **Session permissions** tab. | Shows its permissions, with their number in the tab. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-001 | A delegation is active when it is not revoked, its start has been reached and its end has not. |
| RN-010 | A revoked delegation stays as history and is never used again; the same pair can be delegated again. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
