---
id: UC-012
name: notifyPeople
title: Notificar a las personas de una delegación
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Notificar a las personas de una delegación — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/notifyPeople/README.md) | [Análisis](../../../analysis/use-cases/notifyPeople/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/notifyPeople/README.md) | [Pruebas](../../../implementation/use-cases/notifyPeople/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/notifyPeople/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `notification_manager::notify` | método | `classes/notification_manager.php:60` |
| `notification_manager::should_notify` | método | `classes/notification_manager.php:250` |
| `notification_manager::render_message` | método | `classes/notification_manager.php:371` |
| `messageproviders` | declaración | `db/messages.php:27` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `notify` | `delegation`, `action`, `actorid` | si se envió algún mensaje | ninguno |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_delegateaccount` | actualizar `timenotified` |
| `config_plugins` | leer |
