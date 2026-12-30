---
id: UC-002
name: openDelegatedAccount
title: Open a delegated account
actor: AuthorisedUser
package: Sessions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-003
includes:
extends:
entryPoints:
interface: screens
---

# UC-002 Open a delegated account

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/openDelegatedAccount/README.md) | [Design](../../../design/use-cases/openDelegatedAccount/README.md) | [Implementation](../../../implementation/use-cases/openDelegatedAccount/README.md) | [Tests](../../../implementation/use-cases/openDelegatedAccount/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Authorised user |
| Package | Sessions |
| Goal | Work in an account that has been delegated to the person, and leave it. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-003 |
| Domain entities | Delegation, AuthorisedUser, DelegatedAccount, DelegatedSession, SessionPermission |

## Context

The plugin uses the **Log in as** of Moodle, only while the delegation allows it. The log of Moodle keeps every action with both names.

How it is done: [Use a delegated account](page:guides/teachers/use-a-delegated-account).

## Preconditions

- The person is a site administrator or holds `local/delegateaccount:use`.
- The delegation is active.

## Postconditions

- Success: The person is in the account, with the session permissions of the delegation, and the last use is recorded.
- Failure: The person stays in their own account and sees why.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Opens **Delegated accounts** in the user menu and chooses an account. | Checks again the person, the delegation and the account, and starts the session in the account, on its Dashboard. |
| 2 | Works in the account and logs out. | Ends the session. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The delegation is no longer active, or the person has lost the permission. | Goes back to **My delegated accounts** and says that access is not allowed. | End |
| A2 | 1 | The account is suspended, deleted or the guest. | Goes back and says that it cannot be used. | End |
| A3 | 1 | The account is of a site administrator and they are protected. | Goes back and says that it cannot be delegated. | End |
| A4 | 1 | The person is already logged in as someone else. | Asks to return to their own account first. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-001 | A delegation is active when it is not revoked, its start has been reached and its end has not. |
| RN-003 | Access is checked every time it is asked for: the person is active and has the permission, the delegation is active and the account is available. |
| RN-004 | The account of a site administrator cannot be delegated or opened while the site protects them. |
| RN-026 | During a delegated session, the person enters the courses that the account can enter, although they could not with their own. |
| RN-027 | The last use of a delegation is recorded at most once a minute, and a script of a page does not count. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
