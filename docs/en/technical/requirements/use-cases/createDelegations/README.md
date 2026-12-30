---
id: UC-001
name: createDelegations
title: Create delegations
actor: Manager
package: Delegations
status: draft
origin: code
sourceOfTruth: code
requirement: RF-001, RF-007
includes:
extends:
entryPoints:
interface: screens
---

# UC-001 Create delegations

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/createDelegations/README.md) | [Design](../../../design/use-cases/createDelegations/README.md) | [Implementation](../../../implementation/use-cases/createDelegations/README.md) | [Tests](../../../implementation/use-cases/createDelegations/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Manager |
| Package | Delegations |
| Goal | Let some people use some accounts, for a period. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-001, RF-007 |
| Domain entities | Delegation, AuthorisedUser, DelegatedAccount, SiteLimits, Notification |

## Context

Some people need to work in the account of someone else: support staff who fix a profile, a colleague who covers a course. Each pair is authorised on its own and for a period, instead of giving anyone the **Log in as** of Moodle without limits.

How it is done: [Create delegations](page:guides/managers/create-delegations).

## Preconditions

- The person holds `local/delegateaccount:create`, or `local/delegateaccount:manage` and no role denies them that one.
- The person is not inside a delegated session.

## Postconditions

- Success: There is one current delegation for each new pair, its creation is in the log of Moodle and the people are notified when the site says so.
- Failure: Nothing is created.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Create delegations**. | Opens the dialog with the start set to now. |
| 2 | Chooses the authorised users, the accounts, the start, the end and whether to notify, and saves. | Checks the period, the people and the limits, creates every pair together and says how many are new. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 2 | The period is not allowed: it ends before it starts, has no end where the site asks for one, or is too long. | Says why under the end. | Step 2 |
| A2 | 2 | The pairs are more than a bulk action may create, or than a person may have. | Says the limit under the field. | Step 2 |
| A3 | 2 | An account cannot take part: it is suspended, deleted, the guest, or a protected administrator. | Creates nothing and says why. | End |
| A4 | 2 | Every pair has a delegation in use or scheduled. | Creates nothing and says so. | End |
| A5 | 2 | A pair has a delegation that expired. | Creates the new one with the session permissions of the old one, which stays as history. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-002 | A pair of people has at most one current delegation; the others stay as history. |
| RN-004 | The account of a site administrator cannot be delegated or opened while the site protects them. |
| RN-005 | A person never has more current accounts than the site allows, and an action never changes more delegations than the site allows. |
| RN-014 | A delegation that expired can be created again: the new one takes its session permissions and the old one stays as history. |
| RN-022 | A period ends after it starts. It has no end only where the site allows it, and the maximum duration applies where it does not. |
| RN-025 | Nobody is delegated their own account. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
