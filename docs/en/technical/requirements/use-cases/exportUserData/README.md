---
id: UC-017
name: exportUserData
title: Export the data of a person
actor: System
package: Privacy
status: draft
origin: code
sourceOfTruth: code
requirement: RF-018
includes:
extends:
entryPoints:
interface: api
---

# UC-017 Export the data of a person

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/exportUserData/README.md) | [Design](../../../design/use-cases/exportUserData/README.md) | [Implementation](../../../implementation/use-cases/exportUserData/README.md) | [Tests](../../../implementation/use-cases/exportUserData/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | System |
| Package | Privacy |
| Goal | Give a person what the plugin keeps about them. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-018 |
| Domain entities | Delegation, SessionPermission, DelegatedSession |

## Context

It happens when Moodle answers a data request. The export says which part the person has in each delegation.

How it is done: [Privacy](page:reference/privacy).

## Preconditions

- Moodle has approved the request.

## Postconditions

- Success: The export holds the delegations, their permissions and when their open sessions were recorded.
- Failure: The export has nothing of the plugin.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Asks for the data in the context of the person. | Writes the delegations in which the person has a part, each with its number. |
| 2 | Receives the rest. | Writes the session permissions of those delegations. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The person has no part in any delegation. | Writes nothing. | End |
| A2 | 1 | A delegation has open sessions. | Says when they were recorded, never their identifiers. | Step 2 |
| A3 | 2 | The person changed the permissions of a delegation of others. | Writes only the ones they changed. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-024 | The data of a person is in the export of that person only, and deleting it removes their delegations and their name from the others. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)
