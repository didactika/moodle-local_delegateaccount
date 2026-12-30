---
id: UC-018
name: deleteUserData
title: Eliminar los datos de una persona
status: draft
origin: code
sourceOfTruth: code
---

# UC-018 Eliminar los datos de una persona — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/deleteUserData/README.md) | [Análisis](../../../analysis/use-cases/deleteUserData/README.md) | [Diseño](../../../design/use-cases/deleteUserData/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/deleteUserData/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/deleteUserData/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `provider::delete_data_for_user` | método | `classes/privacy/provider.php:317` | sí |
| `provider::delete_user_data` | método | `classes/privacy/provider.php:351` | sí |
| `session_capabilities::delete_for_delegations` | método | `classes/session_capabilities.php:273` | sí |
| `manager::end_sessions` | método | `classes/manager.php:438` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| deletion_of_sessions | flujo principal, RN-024 | `tests/privacy/provider_test.php:270` | pasa |
| Sin prueba automática | A1, A2 |  | sin ejecutar |
