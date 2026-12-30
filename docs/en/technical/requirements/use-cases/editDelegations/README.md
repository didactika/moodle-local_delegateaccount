---
id: UC-006
name: editDelegations
title: Edit the period of delegations
actor: Manager
package: Delegations
status: draft
origin: code
sourceOfTruth: code
requirement: RF-010
includes:
extends:
entryPoints:
interface: screens
---

# UC-006 Edit the period of delegations

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/editDelegations/README.md) | [Design](../../../design/use-cases/editDelegations/README.md) | [Implementation](../../../implementation/use-cases/editDelegations/README.md) | [Tests](../../../implementation/use-cases/editDelegations/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Manager |
| Package | Delegations |
| Goal | Move the start or the end of one or many delegations. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-010 |
| Domain entities | Delegation, SiteLimits |

## Context

A cover lasts longer than planned, or an access has to end on the same day for a group of people. The same period is given to every delegation chosen.

How it is done: [Edit the period](page:guides/managers/edit-delegation-period).

## Preconditions

- The person holds `local/delegateaccount:update`, or `local/delegateaccount:manage` and no role denies them that one.
- The person is not inside a delegated session.
- The delegations are not revoked.

## Postconditions

- Success: Every delegation chosen has the new period and its change is in the log of Moodle.
- Failure: No delegation changes.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Edit period** in one delegation, or **Edit selected** for several. | Opens the dialog with the period of the first one. |
| 2 | Changes the start, the end or the notification, and saves. | Checks the period, the people and the limits, and changes them together. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 2 | The period is not allowed, or there are too many. | Says why under the end. | Step 2 |
| A2 | 2 | One of them was revoked meanwhile, or is of another person. | Changes none and says so. | End |
| A3 | 2 | The new end makes an expired delegation current again. | Counts it in the limit of its person before saving. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-005 | A person never has more current accounts than the site allows, and an action never changes more delegations than the site allows. |
| RN-020 | The period of an expired delegation can be changed while nothing has replaced it; that of a revoked one cannot. |
| RN-022 | A period ends after it starts. It has no end only where the site allows it, and the maximum duration applies where it does not. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
