---
id: UC-020
name: purgeHistory
title: Eliminar las delegaciones terminadas antiguas
status: draft
origin: code
sourceOfTruth: code
---

# UC-020 Eliminar las delegaciones terminadas antiguas — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/purgeHistory/README.md) | **Análisis** | [Diseño](../../../design/use-cases/purgeHistory/README.md) | [Implementación](../../../implementation/use-cases/purgeHistory/README.md) | [Pruebas](../../../implementation/use-cases/purgeHistory/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/purgeHistory/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| HistoryPurge | frontera | Donde Moodle o el cron lo inicia. |
| DelegationController | control | Crea, cambia, revoca y enumera las delegaciones, y decide si se permite un acceso. |
| Delegación | entidad | El permiso de un usuario autorizado para abrir una cuenta, durante un periodo. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `purge` no busca ninguna. |

## Colaboración

![Colaboración](./collaboration.svg)
