---
id: UC-003
name: editSessionPermissions
title: Edit session permissions
status: draft
origin: code
sourceOfTruth: code
---

# UC-003 Edit session permissions — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/editSessionPermissions/README.md) | **Analysis** | [Design](../../../design/use-cases/editSessionPermissions/README.md) | [Implementation](../../../implementation/use-cases/editSessionPermissions/README.md) | [Tests](../../../implementation/use-cases/editSessionPermissions/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/editSessionPermissions/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| EditSessionPermissionsView | boundary | The page that the actor uses. |
| SessionPermissionController | control | Keeps the session permissions and applies them to a session. |
| SessionPermission | entity | The permission of one capability inside delegated sessions: allow, prevent or prohibit. It belongs to one delegation or to the whole site. |
| DelegatedSession | entity | A session opened through a delegation. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `mayEdit` is false. |
| A2 | The view sends nothing. |
| A3 | `readPermissions` returns those of the source. |
| A4 | `checkChanges` refuses it. |
| A5 | `findLifted` returns the capabilities. |

## Collaboration

![Collaboration](./collaboration.svg)
