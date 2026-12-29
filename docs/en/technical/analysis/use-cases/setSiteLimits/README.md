---
id: UC-014
name: setSiteLimits
title: Set the limits of the site
status: draft
origin: code
sourceOfTruth: code
---

# UC-014 Set the limits of the site — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/setSiteLimits/README.md) | **Analysis** | [Design](../../../design/use-cases/setSiteLimits/README.md) | [Implementation](../../../implementation/use-cases/setSiteLimits/README.md) | [Tests](../../../implementation/use-cases/setSiteLimits/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/setSiteLimits/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| SetSiteLimitsView | boundary | The page that the actor uses. |
| SiteLimitsController | control | Keeps the limits of the site. |
| SiteLimits | entity | The settings that bound the delegations of the site. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `needsEnd` is true. |
| A2 | `setLimits` refuses it. |
| A3 | `isProtected` is false. |

## Collaboration

![Collaboration](./collaboration.svg)
