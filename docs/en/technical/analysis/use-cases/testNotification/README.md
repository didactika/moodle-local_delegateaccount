---
id: UC-013
name: testNotification
title: Send a test notification
status: draft
origin: code
sourceOfTruth: code
---

# UC-013 Send a test notification — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/testNotification/README.md) | **Analysis** | [Design](../../../design/use-cases/testNotification/README.md) | [Implementation](../../../implementation/use-cases/testNotification/README.md) | [Tests](../../../implementation/use-cases/testNotification/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/testNotification/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| TestNotificationView | boundary | The page that the actor uses. |
| NotificationController | control | Writes and sends the messages of a delegation. |
| Notification | entity | The message that tells the authorised user or the delegated account that an access was granted or revoked. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | The view sends nothing. |
| A2 | `sendTest` returns 0. |

## Collaboration

![Collaboration](./collaboration.svg)
