---
id: UC-016
name: syncDelegations
title: Sync delegations with another system
actor: Integration
package: Integration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-017
includes:
extends:
entryPoints:
interface: api
---

# UC-016 Sync delegations with another system

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/syncDelegations/README.md) | [Design](../../../design/use-cases/syncDelegations/README.md) | [Implementation](../../../implementation/use-cases/syncDelegations/README.md) | [Tests](../../../implementation/use-cases/syncDelegations/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Integration |
| Package | Integration |
| Goal | Read, create, change and revoke delegations without the pages. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-017 |
| Domain entities | Delegation, AuthorisedUser, DelegatedAccount, ActivityRecord |

## Context

The service **Delegated account management** is off until an administrator turns it on, and works only for the users that they authorise. Each function applies the same capabilities, rules and limits as the pages.

How it is done: [Connect an integration](page:guides/developers/connect-an-integration).

## Preconditions

- An administrator has turned the service on and authorised the user of the token.
- That user holds the capability of the function.

## Postconditions

- Success: The answer holds the page of records, or the result of each pair.
- Failure: The answer is an error of Moodle and nothing changes.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Calls a function with its token. | Checks the capability and the parameters. |
| 2 | Reads the answer. | Returns the records, or creates, changes or revokes and says how many. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The capability is missing, or the call comes from a delegated session. | Answers with an error. | End |
| A2 | 1 | The page asked for is larger than 100 records. | Answers with an error. | Step 1 |
| A3 | 2 | A pair already has a current delegation. | Returns it as `unchanged`. | End |
| A4 | 2 | The system revokes without `confirm`. | Revokes nothing and answers with an error. | Step 1 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-002 | A pair of people has at most one current delegation; the others stay as history. |
| RN-005 | A person never has more current accounts than the site allows, and an action never changes more delegations than the site allows. |
| RN-015 | Nothing is managed from inside a delegated session. |
| RN-023 | `local/delegateaccount:manage` gives every management action except those that a role denies to the person, and never the session permissions. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)
