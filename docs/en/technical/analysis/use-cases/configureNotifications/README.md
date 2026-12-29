---
id: UC-015
name: configureNotifications
title: Configure the notifications
status: draft
origin: code
sourceOfTruth: code
---

# UC-015 Configure the notifications — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/configureNotifications/README.md) | **Analysis** | [Design](../../../design/use-cases/configureNotifications/README.md) | [Implementation](../../../implementation/use-cases/configureNotifications/README.md) | [Tests](../../../implementation/use-cases/configureNotifications/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/configureNotifications/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| ConfigureNotificationsView | boundary | The page that the actor uses. |
| NotificationController | control | Writes and sends the messages of a delegation. |
| Notification | entity | The message that tells the authorised user or the delegated account that an access was granted or revoked. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `isNever` is true. |
| A2 | `checkPlaceholders` returns it. |
| A3 | `readText` returns the built-in one. |

## Collaboration

![Collaboration](./collaboration.svg)
