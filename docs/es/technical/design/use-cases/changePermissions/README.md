---
id: UC-011
name: changePermissions
title: Cambiar los permisos de varias delegaciones
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Cambiar los permisos de varias delegaciones — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/changePermissions/README.md) | [Análisis](../../../analysis/use-cases/changePermissions/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/changePermissions/README.md) | [Pruebas](../../../implementation/use-cases/changePermissions/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/changePermissions/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `BulkPermissions` | componente | `js/esm/src/components/BulkPermissions.tsx:43` |
| `update_session_permissions::execute` | servicio web | `classes/external/update_session_permissions.php:72` |
| `list_service::resolve_selection` | método | `classes/external/list_service.php:160` |
| `session_capabilities::update_many` | método | `classes/session_capabilities.php:221` |
| `session_capabilities::copy` | método | `classes/session_capabilities.php:242` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_delegateaccount_update_session_permissions` | `selection`, `changes`, `copyfrom`, `replace`, `confirmweaken` | `count` | `error_cannotallow`, `error_weakensite`, `invalidparameter` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_delegateaccount_caps` | crear, eliminar |
