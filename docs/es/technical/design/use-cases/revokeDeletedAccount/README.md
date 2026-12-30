---
id: UC-019
name: revokeDeletedAccount
title: Revocar las delegaciones de una cuenta eliminada
status: draft
origin: code
sourceOfTruth: code
---

# UC-019 Revocar las delegaciones de una cuenta eliminada — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/revokeDeletedAccount/README.md) | [Análisis](../../../analysis/use-cases/revokeDeletedAccount/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/revokeDeletedAccount/README.md) | [Pruebas](../../../implementation/use-cases/revokeDeletedAccount/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/revokeDeletedAccount/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `observer::user_deleted` | método | `classes/observer.php:43` |
| `manager::revoke_delegations_of_user` | método | `classes/manager.php:697` |
| `environment::installed` | método | `classes/environment.php:38` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `user_deleted` | `\core\event\user_deleted` | ninguna | ninguno |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_delegateaccount` | actualizar `timerevoked`, `activekey` |
| `local_delegateaccount_sess` | eliminar |
