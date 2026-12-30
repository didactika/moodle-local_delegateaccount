---
id: UC-019
name: revokeDeletedAccount
title: Revoke the delegations of a deleted account
actor: System
package: Delegations
status: draft
origin: code
sourceOfTruth: code
requirement: RF-020
includes:
extends:
entryPoints:
interface: api
---

# UC-019 Revoke the delegations of a deleted account

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/revokeDeletedAccount/README.md) | [Design](../../../design/use-cases/revokeDeletedAccount/README.md) | [Implementation](../../../implementation/use-cases/revokeDeletedAccount/README.md) | [Tests](../../../implementation/use-cases/revokeDeletedAccount/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | System |
| Package | Delegations |
| Goal | Leave no access that belongs to an account that no longer exists. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-020 |
| Domain entities | Delegation, DelegatedSession |

## Context

It happens when an account is deleted in Moodle, whether it was an authorised user or a delegated account.

How it is done: [How access is decided](page:concepts/how-access-is-decided).

## Preconditions

- Moodle has deleted the account.

## Postconditions

- Success: Every current delegation of the account is revoked and its sessions have ended.
- Failure: The delegation stays, but the account can no longer be opened.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Announces that an account was deleted. | Revokes its current delegations, in groups no larger than a bulk action, and notifies nobody. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The account had none. | Does nothing. | End |
| A2 | 1 | The plugin is being installed or upgraded. | Does nothing. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-011 | Revoking ends at once the sessions that are open through the delegation. |
| RN-017 | Deleting an account revokes its delegations and notifies nobody. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)
