---
id: UC-020
name: purgeHistory
title: Delete old ended delegations
status: draft
origin: code
sourceOfTruth: code
---

# UC-020 Delete old ended delegations — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/purgeHistory/README.md) | **Analysis** | [Design](../../../design/use-cases/purgeHistory/README.md) | [Implementation](../../../implementation/use-cases/purgeHistory/README.md) | [Tests](../../../implementation/use-cases/purgeHistory/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/purgeHistory/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| HistoryPurge | boundary | Where Moodle or the cron starts it. |
| DelegationController | control | Creates, changes, revokes and lists the delegations, and decides whether an access is allowed. |
| Delegation | entity | The permission of one authorised user to open one account, for a period. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `purge` looks for none. |

## Collaboration

![Collaboration](./collaboration.svg)
