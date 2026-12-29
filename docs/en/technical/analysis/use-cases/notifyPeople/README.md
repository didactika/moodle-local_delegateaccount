---
id: UC-012
name: notifyPeople
title: Notify the people of a delegation
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Notify the people of a delegation — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/notifyPeople/README.md) | **Analysis** | [Design](../../../design/use-cases/notifyPeople/README.md) | [Implementation](../../../implementation/use-cases/notifyPeople/README.md) | [Tests](../../../implementation/use-cases/notifyPeople/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/notifyPeople/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| DelegationSaved | boundary | Where Moodle or the cron starts it. |
| NotificationController | control | Writes and sends the messages of a delegation. |
| Delegation | entity | The permission of one authorised user to open one account, for a period. |
| AuthorisedUser | entity | A person who may open delegated accounts: a site administrator or someone with `local/delegateaccount:use`. |
| DelegatedAccount | entity | The account that is opened: it exists, is active and, unless the site allows it, is not of a site administrator. |
| Notification | entity | The message that tells the authorised user or the delegated account that an access was granted or revoked. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `shouldNotify` is false. |
| A2 | `shouldNotify` is false. |
| A3 | `chooseLanguage` returns that of the site. |
| A4 | `sendMessage` fails alone. |

## Collaboration

![Collaboration](./collaboration.svg)
