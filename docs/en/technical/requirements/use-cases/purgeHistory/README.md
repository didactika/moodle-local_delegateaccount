---
id: UC-020
name: purgeHistory
title: Delete old ended delegations
actor: System
package: Delegations
status: draft
origin: code
sourceOfTruth: code
requirement: RF-021
includes:
extends:
entryPoints:
interface: api
---

# UC-020 Delete old ended delegations

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/purgeHistory/README.md) | [Design](../../../design/use-cases/purgeHistory/README.md) | [Implementation](../../../implementation/use-cases/purgeHistory/README.md) | [Tests](../../../implementation/use-cases/purgeHistory/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | System |
| Package | Delegations |
| Goal | Keep the ended delegations no longer than the site decides. |
| Type | Secondary, supporting |
| Level | Subfunction |
| Requirement | RF-021 |
| Domain entities | Delegation, SessionPermission, DelegatedSession, SiteLimits |

## Context

The scheduled task **Delete old ended delegations** runs every day.

The setting: [Settings](page:reference/settings).

## Preconditions

- The cron of Moodle runs.

## Postconditions

- Success: No delegation that ended longer ago than the site keeps it remains.
- Failure: What was not deleted is deleted on the next run.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Starts the task. | Deletes the old ended delegations in batches, with their session permissions and sessions. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The site keeps them forever. | Does nothing. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-028 | A delegation that expired or was revoked longer ago than the days the site keeps it is deleted, with its session permissions; 0 keeps it forever. A current or scheduled one is never deleted. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)
