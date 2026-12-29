---
id: UC-004
name: revokeDelegations
title: Revoke delegations
actor: Manager
package: Delegations
status: draft
origin: code
sourceOfTruth: code
requirement: RF-002, RF-007
includes:
extends:
entryPoints:
interface: screens
---

# UC-004 Revoke delegations

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/revokeDelegations/README.md) | [Design](../../../design/use-cases/revokeDelegations/README.md) | [Implementation](../../../implementation/use-cases/revokeDelegations/README.md) | [Tests](../../../implementation/use-cases/revokeDelegations/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Manager |
| Package | Delegations |
| Goal | End one or many delegations at once and keep them as history. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-002, RF-007 |
| Domain entities | Delegation, DelegatedSession, Notification, SiteLimits |

## Context

An access has to end the moment it stops being right, also for whoever is using it now.

How it is done: [Revoke delegations](page:guides/managers/revoke-delegations).

## Preconditions

- The person holds `local/delegateaccount:revoke`, or `local/delegateaccount:manage` and no role denies them that one.
- The person is not inside a delegated session.

## Postconditions

- Success: The delegations are revoked and stay as history, and the sessions open through them have ended.
- Failure: Nothing is revoked.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Revoke** in one delegation, or selects several and revokes them together. | Asks for confirmation and says that access ends at once. |
| 2 | Confirms. | Revokes them together, ends their sessions, notifies and says how many there are. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 2 | The person cancels. | Closes the window. | Step 1 |
| A2 | 2 | They are more than a bulk action may change. | Says the limit and revokes nothing. | Step 1 |
| A3 | 2 | One of them is already revoked. | Leaves it as it is and revokes the others. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-005 | A person never has more current accounts than the site allows, and an action never changes more delegations than the site allows. |
| RN-010 | A revoked delegation stays as history and is never used again; the same pair can be delegated again. |
| RN-011 | Revoking ends at once the sessions that are open through the delegation. |
| RN-021 | The policy of the site decides before the choice of a delegation, and a revocation is notified only when the site says so. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
