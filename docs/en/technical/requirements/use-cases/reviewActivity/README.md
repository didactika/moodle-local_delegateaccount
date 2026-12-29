---
id: UC-005
name: reviewActivity
title: Review the activity of a delegation
actor: Manager
package: Audit
status: draft
origin: code
sourceOfTruth: code
requirement: RF-006
includes:
extends:
entryPoints:
interface: screens
---

# UC-005 Review the activity of a delegation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/reviewActivity/README.md) | [Design](../../../design/use-cases/reviewActivity/README.md) | [Implementation](../../../implementation/use-cases/reviewActivity/README.md) | [Tests](../../../implementation/use-cases/reviewActivity/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Manager |
| Package | Audit |
| Goal | See what was done through a delegation. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-006 |
| Domain entities | ActivityRecord, Delegation |

## Context

Whoever gives an access can see how it is used. The report reads the log of Moodle: the events of the account made by the authorised user while the delegation gave access.

How it is done: [Review the activity](page:guides/managers/review-activity).

## Preconditions

- The person holds `local/delegateaccount:viewactivity`, or `local/delegateaccount:manage` and no role denies them that one.
- The person is not inside a delegated session.

## Postconditions

- Success: The events are listed, the newest first.
- Failure: The report says that there is nothing to show.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Opens the activity of a delegation. | Lists the events of its period, page by page. |
| 2 | Writes words, or chooses a date in the menu. | Lists the events that have every word in the component, the action or the name, inside those days. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The site has no log that the report can read. | Says it. | End |
| A2 | 2 | The days are outside the period of the delegation. | Shows an empty list. | Step 2 |
| A3 | 1 | The person may not see anonymous events. | Leaves them out. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-012 | The activity of a delegation goes from its start to the end or the revocation, whichever comes first. |
| RN-013 | The activity is searched by words, each in the component, the action or the name of the event, and by days in the time zone of whoever looks. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
