---
id: UC-005
name: reviewActivity
title: Revisar la actividad de una delegación
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Revisar la actividad de una delegación — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/reviewActivity/README.md) | **Análisis** | [Diseño](../../../design/use-cases/reviewActivity/README.md) | [Implementación](../../../implementation/use-cases/reviewActivity/README.md) | [Pruebas](../../../implementation/use-cases/reviewActivity/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/reviewActivity/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| ReviewActivityView | frontera | La página que usa el actor. |
| ActivityRecordController | control | Lee la actividad de una delegación del registro de Moodle. |
| Delegación | entidad | El permiso de un usuario autorizado para abrir una cuenta, durante un periodo. |
| Registro de actividad | entidad | Un evento del registro de Moodle hecho por el usuario autorizado en la cuenta delegada. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `hasLog` es falso. |
| A2 | `readEvents` mantiene los límites de la delegación. |
| A3 | `readEvents` los filtra. |

## Colaboración

![Colaboración](./collaboration.svg)
