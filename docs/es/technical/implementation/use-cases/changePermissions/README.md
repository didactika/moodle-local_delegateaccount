---
id: UC-011
name: changePermissions
title: Cambiar los permisos de varias delegaciones
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Cambiar los permisos de varias delegaciones — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/changePermissions/README.md) | [Análisis](../../../analysis/use-cases/changePermissions/README.md) | [Diseño](../../../design/use-cases/changePermissions/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/changePermissions/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/changePermissions/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `BulkPermissions` | componente | `js/esm/src/components/BulkPermissions.tsx:43` | sí |
| `update_session_permissions::execute` | servicio web | `classes/external/update_session_permissions.php:72` | sí |
| `list_service::resolve_selection` | método | `classes/external/list_service.php:160` | sí |
| `session_capabilities::update_many` | método | `classes/session_capabilities.php:221` | sí |
| `session_capabilities::copy` | método | `classes/session_capabilities.php:242` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| An administrator changes the session permissions of several delegations at once | flujo principal | `tests/behat/delegated_accounts.feature:146` | pasa |
| copy | A1, A2 | `tests/session_capabilities_test.php:332` | pasa |
| bulk_copy | A3 | `tests/external/session_permissions_test.php:195` | pasa |
| weakening_the_site_needs_confirmation | A4, RN-016 | `tests/external/session_permissions_test.php:219` | pasa |
