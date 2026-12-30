---
id: UC-003
name: editSessionPermissions
title: Edit session permissions
actor: Administrator
package: Permissions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-005
includes:
extends:
entryPoints:
interface: screens
---

# UC-003 Edit session permissions

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/editSessionPermissions/README.md) | [Design](../../../design/use-cases/editSessionPermissions/README.md) | [Implementation](../../../implementation/use-cases/editSessionPermissions/README.md) | [Tests](../../../implementation/use-cases/editSessionPermissions/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator |
| Package | Permissions |
| Goal | Say what a delegated session may do, without creating any role. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-005 |
| Domain entities | SessionPermission, Delegation, DelegatedSession |

## Context

A session starts with the permissions of the account it opens. The site can change them for every delegated session, in the settings, and for one delegation, in its page.

How it is done: [Set the permissions of a delegation](page:guides/administrators/set-delegation-permissions).

## Preconditions

- The person holds `local/delegateaccount:managepermissions` and, for the whole site, `moodle/site:config`.
- The person is not inside a delegated session.

## Postconditions

- Success: The permissions are saved, their change is in the log of Moodle and the open sessions use them from their next page.
- Failure: No permission changes.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Opens **Session permissions** in the settings or in a delegation. | Lists the capabilities of the site by component, each with its risks and its permission. |
| 2 | Searches a capability and chooses **Allow**, **Prevent**, **Prohibit** or **Not set**. | Counts the changes that are not saved. |
| 3 | Saves. | Checks and saves the changes, and says that they are saved. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The person may see the delegation but not change its permissions. | Shows them without controls. | End |
| A2 | 2 | The person discards the changes. | Goes back to the saved permissions. | Step 2 |
| A3 | 2 | The person copies the permissions of another delegation. | Loads them as changes that are not saved. | Step 3 |
| A4 | 3 | A permission is **Allow** and the person is not a site administrator. | Refuses the change. | Step 2 |
| A5 | 3 | The changes lift a restriction of the site. | Asks for a second confirmation and, without it, saves nothing. | Step 2 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-007 | The session permissions apply to the open sessions from their next page, on every request. |
| RN-016 | Making a delegation less restricted than the site needs a second confirmation. |
| RN-018 | Only a site administrator sets a session permission to **Allow**. |
| RN-019 | The permission of a delegation wins over the one of the site for the same capability. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)

| Field | Goes to |
| --- | --- |
| Component | Only narrows the list |
