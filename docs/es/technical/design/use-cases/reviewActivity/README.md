---
id: UC-005
name: reviewActivity
title: Revisar la actividad de una delegación
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Revisar la actividad de una delegación — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/reviewActivity/README.md) | [Análisis](../../../analysis/use-cases/reviewActivity/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/reviewActivity/README.md) | [Pruebas](../../../implementation/use-cases/reviewActivity/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/reviewActivity/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `pages/activity.php` | página | `pages/activity.php:33` |
| `ActivityList` | componente | `js/esm/src/ActivityList.tsx:122` |
| `get_activity_list::execute` | servicio web | `classes/external/get_activity_list.php:67` |
| `manager::get_delegation_activity_page` | método | `classes/manager.php:1256` |
| `manager::get_delegation_log_selector` | método | `classes/manager.php:1220` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_delegateaccount_get_activity_list` | `delegationid`, `datefrom`, `dateto`, `search`, `page`, `perpage` | `total`, `haslog`, `rows` | `invalidparameter`, `nopermissions` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `logstore_standard_log` | leer |
| `local_delegateaccount` | leer |
