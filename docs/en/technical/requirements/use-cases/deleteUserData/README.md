---
id: UC-018
name: deleteUserData
title: Delete the data of a person
actor: System
package: Privacy
status: draft
origin: code
sourceOfTruth: code
requirement: RF-019
includes:
extends:
entryPoints:
interface: api
---

# UC-018 Delete the data of a person

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/deleteUserData/README.md) | [Design](../../../design/use-cases/deleteUserData/README.md) | [Implementation](../../../implementation/use-cases/deleteUserData/README.md) | [Tests](../../../implementation/use-cases/deleteUserData/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | System |
| Package | Privacy |
| Goal | Remove what the plugin keeps about a person. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-019 |
| Domain entities | Delegation, SessionPermission, DelegatedSession |

## Context

It happens with a data deletion request and with the retention of Moodle.

How it is done: [Privacy](page:reference/privacy).

## Preconditions

- Moodle has approved the deletion.

## Postconditions

- Success: The delegations of the person are deleted and nothing else names them.
- Failure: The data stays until the deletion is asked for again.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Asks to delete the data in the context of the person. | Ends the sessions of their delegations and deletes those delegations with their permissions. |
| 2 | Waits for the end. | Takes the person off what they created, changed or revoked for others. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The context is not that of a user. | Does nothing. | End |
| A2 | 1 | The person has no delegation of their own. | Only takes them off those of others. | Step 2 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-024 | The data of a person is in the export of that person only, and deleting it removes their delegations and their name from the others. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)
