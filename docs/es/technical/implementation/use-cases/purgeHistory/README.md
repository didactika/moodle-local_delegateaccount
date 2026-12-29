---
id: UC-020
name: purgeHistory
title: Eliminar las delegaciones terminadas antiguas
status: draft
origin: code
sourceOfTruth: code
---

# UC-020 Eliminar las delegaciones terminadas antiguas — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/purgeHistory/README.md) | [Análisis](../../../analysis/use-cases/purgeHistory/README.md) | [Diseño](../../../design/use-cases/purgeHistory/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/purgeHistory/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/purgeHistory/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `db/tasks.php` | declaración | `db/tasks.php:29` | sí |
| `purge_history::execute` | método | `classes/task/purge_history.php:41` | sí |
| `manager::purge_history` | método | `classes/manager.php:726` | sí |
| `settings.php` | página | `settings.php:97` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| it_deletes_only_the_delegations_that_ended_before_the_retention | flujo principal, RN-028 | `tests/history_retention_test.php:35` | pasa |
| it_deletes_the_session_permissions_and_sessions_of_what_it_deletes | flujo principal | `tests/history_retention_test.php:68` | pasa |
| it_goes_on_until_no_batch_is_left | flujo principal | `tests/history_retention_test.php:101` | pasa |
| it_keeps_everything_by_default | A1 | `tests/history_retention_test.php:117` | pasa |
| the_task_is_scheduled | flujo principal | `tests/history_retention_test.php:133` | pasa |
