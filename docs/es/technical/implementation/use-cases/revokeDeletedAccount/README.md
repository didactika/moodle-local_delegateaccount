---
id: UC-019
name: revokeDeletedAccount
title: Revocar las delegaciones de una cuenta eliminada
status: draft
origin: code
sourceOfTruth: code
---

# UC-019 Revocar las delegaciones de una cuenta eliminada — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/revokeDeletedAccount/README.md) | [Análisis](../../../analysis/use-cases/revokeDeletedAccount/README.md) | [Diseño](../../../design/use-cases/revokeDeletedAccount/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/revokeDeletedAccount/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/revokeDeletedAccount/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `observer::user_deleted` | método | `classes/observer.php:43` | sí |
| `manager::revoke_delegations_of_user` | método | `classes/manager.php:700` | sí |
| `environment::installed` | método | `classes/environment.php:38` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| deleting_authorised_user_revokes_delegations | flujo principal, RN-017 | `tests/manager_test.php:669` | pasa |
| the_observer_waits | A2 | `tests/environment_test.php:123` | pasa |
| Sin prueba automática | A1 |  | sin ejecutar |
