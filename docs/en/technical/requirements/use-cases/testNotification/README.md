---
id: UC-013
name: testNotification
title: Send a test notification
actor: Administrator
package: Notifications
status: draft
origin: code
sourceOfTruth: code
requirement: RF-016
includes:
extends:
entryPoints:
interface: screens
---

# UC-013 Send a test notification

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/testNotification/README.md) | [Design](../../../design/use-cases/testNotification/README.md) | [Implementation](../../../implementation/use-cases/testNotification/README.md) | [Tests](../../../implementation/use-cases/testNotification/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator |
| Package | Notifications |
| Goal | See the saved messages as each recipient would read them. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-016 |
| Domain entities | Notification |

## Context

The messages go only to whoever sends the test, with invented names and dates.

How it is done: [Set up notifications](page:guides/administrators/set-up-notifications).

## Preconditions

- The person holds `moodle/site:config`.
- The person is not inside a delegated session.

## Postconditions

- Success: The person receives two messages, one for each recipient.
- Failure: The page says that nothing was sent.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Send a test notification** in the settings. | Shows the languages of the site and the two notifications: access granted and access revoked. |
| 2 | Chooses both and sends. | Sends the message of the authorised user and that of the delegated account, and says how many were sent. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 2 | The person cancels. | Goes back to the settings. | End |
| A2 | 2 | Moodle delivers none. | Says so. | Step 2 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-021 | The policy of the site decides before the choice of a delegation, and a revocation is notified only when the site says so. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
