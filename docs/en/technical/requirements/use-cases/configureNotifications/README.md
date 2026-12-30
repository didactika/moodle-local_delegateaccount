---
id: UC-015
name: configureNotifications
title: Configure the notifications
actor: Administrator
package: Notifications
status: draft
origin: code
sourceOfTruth: code
requirement: RF-015
includes:
extends:
entryPoints:
interface: screens
---

# UC-015 Configure the notifications

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/configureNotifications/README.md) | [Design](../../../design/use-cases/configureNotifications/README.md) | [Implementation](../../../implementation/use-cases/configureNotifications/README.md) | [Tests](../../../implementation/use-cases/configureNotifications/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator |
| Package | Notifications |
| Goal | Decide who is told about a delegation, when and with which words. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-015 |
| Domain entities | Notification |

## Context

Each message has its own text for each recipient, for access granted and access revoked, and for each language of the site. An empty text uses the built-in one.

How it is done: [Set up notifications](page:guides/administrators/set-up-notifications).

## Preconditions

- The person holds `moodle/site:config`.

## Postconditions

- Success: The next notifications follow the policy and use the texts.
- Failure: The settings stay as they were.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Opens the **Notifications** tab and chooses the policy, the recipients and whether to notify a revocation. | Shows only the settings that the policy uses. |
| 2 | Opens the **Messages** tab, chooses the message and the language, and writes the subject and the text. | Checks the placeholders and saves. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The policy is never to notify. | Hides the rest of the settings. | End |
| A2 | 2 | A text has a placeholder that does not exist. | Says which one and does not save that text. | Step 2 |
| A3 | 2 | The text is empty. | Uses the built-in text in the language of the recipient. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-021 | The policy of the site decides before the choice of a delegation, and a revocation is notified only when the site says so. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
