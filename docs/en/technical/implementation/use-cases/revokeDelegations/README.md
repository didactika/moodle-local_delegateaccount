---
id: UC-004
name: revokeDelegations
title: Revoke delegations
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Revoke delegations — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/revokeDelegations/README.md) | [Analysis](../../../analysis/use-cases/revokeDelegations/README.md) | [Design](../../../design/use-cases/revokeDelegations/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/revokeDelegations/README.md#tests) |

Design: [README](../../../design/use-cases/revokeDelegations/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `RevokeDialog` | component | `js/esm/src/components/RevokeDialog.tsx:24` | yes |
| `revoke_delegations::execute` | web service | `classes/external/revoke_delegations.php:56` | yes |
| `manager::revoke_delegations` | method | `classes/manager.php:641` | yes |
| `manager::end_sessions` | method | `classes/manager.php:438` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| An administrator revokes a delegation | main flow | `tests/behat/delegated_accounts.feature:56` | passing |
| Revoking a delegation ends the session that is using it | main flow, RN-011 | `tests/behat/delegated_accounts.feature:71` | passing |
| delegation_lifecycle_preserves_audit_evidence | A3, RN-010 | `tests/manager_test.php:91` | passing |
| No automated test | A1, A2 |  | not run |
