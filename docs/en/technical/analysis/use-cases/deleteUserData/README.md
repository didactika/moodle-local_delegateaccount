---
id: UC-018
name: deleteUserData
title: Delete the data of a person
status: draft
origin: code
sourceOfTruth: code
---

# UC-018 Delete the data of a person — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/deleteUserData/README.md) | **Analysis** | [Design](../../../design/use-cases/deleteUserData/README.md) | [Implementation](../../../implementation/use-cases/deleteUserData/README.md) | [Tests](../../../implementation/use-cases/deleteUserData/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/deleteUserData/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| PrivacyDeletion | boundary | Where Moodle or the cron starts it. |
| DelegationController | control | Creates, changes, revokes and lists the delegations, and decides whether an access is allowed. |
| SessionController | control | Opens, verifies and ends the delegated sessions. |
| SessionPermissionController | control | Keeps the session permissions and applies them to a session. |
| Delegation | entity | The permission of one authorised user to open one account, for a period. |
| DelegatedSession | entity | A session opened through a delegation. |
| SessionPermission | entity | The permission of one capability inside delegated sessions: allow, prevent or prohibit. It belongs to one delegation or to the whole site. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `deleteData` ends at once. |
| A2 | `findOwn` returns none. |

## Collaboration

![Collaboration](./collaboration.svg)
