---
id: UC-018
name: deleteUserData
title: Eliminar los datos de una persona
status: draft
origin: code
sourceOfTruth: code
---

# UC-018 Eliminar los datos de una persona — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/deleteUserData/README.md) | [Análisis](../../../analysis/use-cases/deleteUserData/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/deleteUserData/README.md) | [Pruebas](../../../implementation/use-cases/deleteUserData/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/deleteUserData/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `provider::delete_data_for_user` | método | `classes/privacy/provider.php:317` |
| `provider::delete_user_data` | método | `classes/privacy/provider.php:351` |
| `session_capabilities::delete_for_delegations` | método | `classes/session_capabilities.php:273` |
| `manager::end_sessions` | método | `classes/manager.php:435` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `delete_data_for_user` | `approved_contextlist` | ninguna | ninguno |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_delegateaccount` | eliminar; actualizar `usercreated`, `usermodified`, `userrevoked` |
| `local_delegateaccount_caps` | eliminar; actualizar `usermodified` |
| `local_delegateaccount_sess` | eliminar |
