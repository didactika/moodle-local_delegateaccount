---
id: UC-005
name: reviewActivity
title: Revisar la actividad de una delegación
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Revisar la actividad de una delegación — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/reviewActivity/README.md) | [Análisis](../../../analysis/use-cases/reviewActivity/README.md) | [Diseño](../../../design/use-cases/reviewActivity/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/reviewActivity/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/reviewActivity/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `pages/activity.php` | página | `pages/activity.php:33` | sí |
| `ActivityList` | componente | `js/esm/src/ActivityList.tsx:122` | sí |
| `get_activity_list::execute` | servicio web | `classes/external/get_activity_list.php:67` | sí |
| `manager::get_delegation_activity_page` | método | `classes/manager.php:1256` | sí |
| `manager::get_delegation_log_selector` | método | `classes/manager.php:1220` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| The activity of a delegation is filtered by search and by date | flujo principal, RN-013 | `tests/behat/list_filters.feature:216` | pasa |
| delegation_end_boundaries_are_unambiguous | RN-012 | `tests/manager_test.php:331` | pasa |
| Sin prueba automática | A1, A2, A3 |  | sin ejecutar |
