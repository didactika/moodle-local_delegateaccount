---
id: UC-014
name: setSiteLimits
title: Set the limits of the site
actor: Administrator
package: Settings
status: draft
origin: code
sourceOfTruth: code
requirement: RF-014
includes:
extends:
entryPoints:
interface: screens
---

# UC-014 Set the limits of the site

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/setSiteLimits/README.md) | [Design](../../../design/use-cases/setSiteLimits/README.md) | [Implementation](../../../implementation/use-cases/setSiteLimits/README.md) | [Tests](../../../implementation/use-cases/setSiteLimits/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator |
| Package | Settings |
| Goal | Bound every delegation of the site. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-014 |
| Domain entities | SiteLimits, Delegation |

## Context

The limits apply to whoever creates delegations, also with the web services.

How it is done: [Set the limits](page:guides/administrators/set-delegation-limits).

## Preconditions

- The person holds `moodle/site:config`.

## Postconditions

- Success: The limits apply to the next delegation that is created or changed.
- Failure: The limits stay as they were.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Opens the **Delegations** tab of the settings. | Shows the maximum for each person and for a bulk action, whether an end is needed, the protection of administrators and the accounts of the user menu, and the days the ended delegations are kept. |
| 2 | Changes them and saves. | Checks that the numbers are whole and saves them. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 2 | The person turns off **Allow delegations with no end date**. | Shows the maximum duration, in days. | Step 2 |
| A2 | 2 | A number is not valid. | Says it under the setting. | Step 2 |
| A3 | 2 | The person turns off **Protect site administrator accounts**. | Lets a delegation open the account of an administrator. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-004 | The account of a site administrator cannot be delegated or opened while the site protects them. |
| RN-005 | A person never has more current accounts than the site allows, and an action never changes more delegations than the site allows. |
| RN-022 | A period ends after it starts. It has no end only where the site allows it, and the maximum duration applies where it does not. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)

| Field | Goes to |
| --- | --- |
| Maximum delegated accounts per user | `SiteLimits.maxdelegationsperuser` |
| Allow delegations with no end date | `SiteLimits.allowopenended` |
| Protect site administrator accounts | `SiteLimits.protectprivilegedtargets` |
| Maximum records per bulk action | `SiteLimits.maxbulkoperations` |
| Delegated accounts shown in the user menu | `SiteLimits.usermenulimit` |
| Days to keep ended delegations | `SiteLimits.historyretentiondays` |
