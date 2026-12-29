---
id: UC-012
name: notifyPeople
title: Notify the people of a delegation
actor: System
package: Notifications
status: draft
origin: code
sourceOfTruth: code
requirement: RF-007
includes:
extends:
entryPoints:
interface: api
---

# UC-012 Notify the people of a delegation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/notifyPeople/README.md) | [Design](../../../design/use-cases/notifyPeople/README.md) | [Implementation](../../../implementation/use-cases/notifyPeople/README.md) | [Tests](../../../implementation/use-cases/notifyPeople/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | System |
| Package | Notifications |
| Goal | Tell the people involved that an access has started or ended. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-007 |
| Domain entities | Notification, Delegation, AuthorisedUser, DelegatedAccount |

## Context

It follows the creation and the revocation of a delegation. The authorised user and the delegated account get different messages, each in the language of whoever reads it.

How it is done: [Set up notifications](page:guides/administrators/set-up-notifications).

## Preconditions

- The delegation is already saved.

## Postconditions

- Success: Each recipient has the message in Moodle, and the delegation keeps when it was sent.
- Failure: The delegation stays as it is, without a message.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Says that a delegation was created or revoked. | Chooses the recipients and writes the message of each one, with the text of the site or the built-in one. |
| 2 | Delivers the messages as each person has chosen. | Records when the delegation was notified. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The site or the delegation says never to notify. | Sends nothing. | End |
| A2 | 1 | It is a revocation and the site does not notify them. | Sends nothing. | End |
| A3 | 1 | The language of a recipient is no longer installed. | Writes the message in the language of the site. | Step 2 |
| A4 | 2 | A message cannot be delivered. | Goes on with the next recipient. | Step 2 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-021 | The policy of the site decides before the choice of a delegation, and a revocation is notified only when the site says so. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)
