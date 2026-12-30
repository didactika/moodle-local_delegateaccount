---
id: UC-017
name: exportUserData
title: Export the data of a person
status: draft
origin: code
sourceOfTruth: code
---

# UC-017 Export the data of a person — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/exportUserData/README.md) | **Analysis** | [Design](../../../design/use-cases/exportUserData/README.md) | [Implementation](../../../implementation/use-cases/exportUserData/README.md) | [Tests](../../../implementation/use-cases/exportUserData/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/exportUserData/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| PrivacyExport | boundary | Where Moodle or the cron starts it. |
| DelegationController | control | Creates, changes, revokes and lists the delegations, and decides whether an access is allowed. |
| SessionController | control | Opens, verifies and ends the delegated sessions. |
| SessionPermissionController | control | Keeps the session permissions and applies them to a session. |
| Delegation | entity | The permission of one authorised user to open one account, for a period. |
| DelegatedSession | entity | A session opened through a delegation. |
| SessionPermission | entity | The permission of one capability inside delegated sessions: allow, prevent or prohibit. It belongs to one delegation or to the whole site. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `findRoles` returns none. |
| A2 | `readTimes` returns only the times. |
| A3 | `readPermissions` filters by who changed them. |

## Collaboration

![Collaboration](./collaboration.svg)
