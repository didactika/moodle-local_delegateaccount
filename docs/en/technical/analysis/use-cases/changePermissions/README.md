---
id: UC-011
name: changePermissions
title: Change the permissions of several delegations
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Change the permissions of several delegations — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/changePermissions/README.md) | **Analysis** | [Design](../../../design/use-cases/changePermissions/README.md) | [Implementation](../../../implementation/use-cases/changePermissions/README.md) | [Tests](../../../implementation/use-cases/changePermissions/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/changePermissions/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| ChangePermissionsView | boundary | The page that the actor uses. |
| SessionPermissionController | control | Keeps the session permissions and applies them to a session. |
| Delegation | entity | The permission of one authorised user to open one account, for a period. |
| SessionPermission | entity | The permission of one capability inside delegated sessions: allow, prevent or prohibit. It belongs to one delegation or to the whole site. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `copyPermissions` merges. |
| A2 | `copyPermissions` removes the rest. |
| A3 | `checkChanges` refuses it. |
| A4 | `findLifted` returns the capabilities. |

## Collaboration

![Collaboration](./collaboration.svg)
