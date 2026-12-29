---
id: UC-010
name: verifySession
title: Verify a delegated session
actor: System
package: Sessions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-004
includes:
extends:
entryPoints:
interface: api
---

# UC-010 Verify a delegated session

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/verifySession/README.md) | [Design](../../../design/use-cases/verifySession/README.md) | [Implementation](../../../implementation/use-cases/verifySession/README.md) | [Tests](../../../implementation/use-cases/verifySession/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | System |
| Package | Sessions |
| Goal | End a session as soon as its delegation stops allowing it. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-004 |
| Domain entities | DelegatedSession, Delegation, AuthorisedUser, DelegatedAccount, SessionPermission |

## Context

It happens at the start of every web request, before any other plugin checks a permission.

How it is done: [How access is decided](page:concepts/how-access-is-decided).

## Preconditions

- The plugin is installed and no upgrade is running.

## Postconditions

- Success: The session goes on with the permissions of its delegation, or has ended.
- Failure: The request goes on and the failure is noted for developers.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Starts a request. | Checks the person, the delegation and the account of the session. |
| 2 | Goes on with the page. | Applies the session permissions and records the last use. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The session was not opened through a delegation. | Does nothing. | End |
| A2 | 1 | The delegation was revoked or expired, the person lost the permission, or the account can no longer be used. | Logs the person out and explains it on the login page. | End |
| A3 | 1 | It was a request of a script of the page. | Ends the session without redirecting. | End |
| A4 | 1 | Moodle has changed the identifier of the session. | Keeps the new one, so that a revocation can end it. | Step 2 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-003 | Access is checked every time it is asked for: the person is active and has the permission, the delegation is active and the account is available. |
| RN-006 | A delegated session that is no longer allowed ends on its next request. |
| RN-007 | The session permissions apply to the open sessions from their next page, on every request. |
| RN-027 | The last use of a delegation is recorded at most once a minute, and a script of a page does not count. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)
