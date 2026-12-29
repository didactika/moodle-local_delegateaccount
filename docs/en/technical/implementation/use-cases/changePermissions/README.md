---
id: UC-011
name: changePermissions
title: Change the permissions of several delegations
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Change the permissions of several delegations — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/changePermissions/README.md) | [Analysis](../../../analysis/use-cases/changePermissions/README.md) | [Design](../../../design/use-cases/changePermissions/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/changePermissions/README.md#tests) |

Design: [README](../../../design/use-cases/changePermissions/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `BulkPermissions` | component | `js/esm/src/components/BulkPermissions.tsx:43` | yes |
| `update_session_permissions::execute` | web service | `classes/external/update_session_permissions.php:72` | yes |
| `list_service::resolve_selection` | method | `classes/external/list_service.php:160` | yes |
| `session_capabilities::update_many` | method | `classes/session_capabilities.php:221` | yes |
| `session_capabilities::copy` | method | `classes/session_capabilities.php:242` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| An administrator changes the session permissions of several delegations at once | main flow | `tests/behat/delegated_accounts.feature:146` | passing |
| copy | A1, A2 | `tests/session_capabilities_test.php:332` | passing |
| bulk_copy | A3 | `tests/external/session_permissions_test.php:195` | passing |
| weakening_the_site_needs_confirmation | A4, RN-016 | `tests/external/session_permissions_test.php:219` | passing |
