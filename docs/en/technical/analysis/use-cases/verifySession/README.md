---
id: UC-010
name: verifySession
title: Verify a delegated session
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Verify a delegated session — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/verifySession/README.md) | **Analysis** | [Design](../../../design/use-cases/verifySession/README.md) | [Implementation](../../../implementation/use-cases/verifySession/README.md) | [Tests](../../../implementation/use-cases/verifySession/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/verifySession/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| MoodleRequest | boundary | Where Moodle or the cron starts it. |
| SessionController | control | Opens, verifies and ends the delegated sessions. |
| DelegationController | control | Creates, changes, revokes and lists the delegations, and decides whether an access is allowed. |
| SessionPermissionController | control | Keeps the session permissions and applies them to a session. |
| DelegatedSession | entity | A session opened through a delegation. |
| Delegation | entity | The permission of one authorised user to open one account, for a period. |
| SessionPermission | entity | The permission of one capability inside delegated sessions: allow, prevent or prohibit. It belongs to one delegation or to the whole site. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `isDelegated` is false. |
| A2 | `checkAccess` returns a reason and `endSession` runs. |
| A3 | `endSession` does not redirect. |
| A4 | `rememberSession` replaces it. |

## Collaboration

![Collaboration](./collaboration.svg)
