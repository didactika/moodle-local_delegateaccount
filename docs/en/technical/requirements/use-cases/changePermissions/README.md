---
id: UC-011
name: changePermissions
title: Change the permissions of several delegations
actor: Administrator
package: Permissions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-013
includes:
extends:
entryPoints:
interface: screens
---

# UC-011 Change the permissions of several delegations

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/changePermissions/README.md) | [Design](../../../design/use-cases/changePermissions/README.md) | [Implementation](../../../implementation/use-cases/changePermissions/README.md) | [Tests](../../../implementation/use-cases/changePermissions/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator |
| Package | Permissions |
| Goal | Give the same session permissions to many delegations at once. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-013 |
| Domain entities | SessionPermission, Delegation |

## Context

The delegations are the ones selected in the list, or every one that matches its filters.

How it is done: [Set the permissions of a delegation](page:guides/administrators/set-delegation-permissions).

## Preconditions

- The person holds `local/delegateaccount:managepermissions` and may see the delegations.
- The person is not inside a delegated session.

## Postconditions

- Success: Every delegation has the permissions, and the change is in the log of Moodle.
- Failure: No delegation changes.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects delegations and opens **Session permissions**. | Asks what to do: change permissions, or copy them from a delegation. |
| 2 | Adds capabilities with their permission and applies them. | Saves them in every delegation, keeps the others that each one has and says how many changed. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The person copies from a delegation, adding to what the others have. | Copies its permissions over the same capabilities. | End |
| A2 | 1 | The person copies and replaces what the others have. | Leaves in each one only the permissions of the source. | End |
| A3 | 2 | A permission is **Allow** and the person is not a site administrator. | Refuses all of it. | End |
| A4 | 2 | It lifts a restriction of the site. | Asks for a second confirmation. | Step 2 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-016 | Making a delegation less restricted than the site needs a second confirmation. |
| RN-018 | Only a site administrator sets a session permission to **Allow**. |
| RN-019 | The permission of a delegation wins over the one of the site for the same capability. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
