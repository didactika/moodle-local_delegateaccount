---
id: UC-005
name: reviewActivity
title: Review the activity of a delegation
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Review the activity of a delegation — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/reviewActivity/README.md) | **Analysis** | [Design](../../../design/use-cases/reviewActivity/README.md) | [Implementation](../../../implementation/use-cases/reviewActivity/README.md) | [Tests](../../../implementation/use-cases/reviewActivity/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/reviewActivity/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| ReviewActivityView | boundary | The page that the actor uses. |
| ActivityRecordController | control | Reads the activity of a delegation from the log of Moodle. |
| Delegation | entity | The permission of one authorised user to open one account, for a period. |
| ActivityRecord | entity | An event of the log of Moodle made by the authorised user in the delegated account. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `hasLog` is false. |
| A2 | `readEvents` keeps the limits of the delegation. |
| A3 | `readEvents` filters them. |

## Collaboration

![Collaboration](./collaboration.svg)
