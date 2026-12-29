---
id: UC-020
name: purgeHistory
title: Eliminar las delegaciones terminadas antiguas
status: draft
origin: code
sourceOfTruth: code
---

# UC-020 Eliminar las delegaciones terminadas antiguas — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/purgeHistory/README.md) | [Análisis](../../../analysis/use-cases/purgeHistory/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/purgeHistory/README.md) | [Pruebas](../../../implementation/use-cases/purgeHistory/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/purgeHistory/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `db/tasks.php` | declaración | `db/tasks.php:29` |
| `purge_history::execute` | método | `classes/task/purge_history.php:41` |
| `manager::purge_history` | método | `classes/manager.php:726` |
| `settings.php` | página | `settings.php:97` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `purge_history` | ninguna | número de delegaciones eliminadas | ninguno |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_delegateaccount` | eliminar |
| `local_delegateaccount_caps` | eliminar |
| `local_delegateaccount_sess` | eliminar |
