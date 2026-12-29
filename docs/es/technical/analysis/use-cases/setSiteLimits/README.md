---
id: UC-014
name: setSiteLimits
title: Establecer los límites del sitio
status: draft
origin: code
sourceOfTruth: code
---

# UC-014 Establecer los límites del sitio — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/setSiteLimits/README.md) | **Análisis** | [Diseño](../../../design/use-cases/setSiteLimits/README.md) | [Implementación](../../../implementation/use-cases/setSiteLimits/README.md) | [Pruebas](../../../implementation/use-cases/setSiteLimits/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/setSiteLimits/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| SetSiteLimitsView | frontera | La página que usa el actor. |
| SiteLimitsController | control | Guarda los límites del sitio. |
| Límites del sitio | entidad | Los ajustes que acotan las delegaciones del sitio. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `needsEnd` es verdadero. |
| A2 | `setLimits` lo rechaza. |
| A3 | `isProtected` es falso. |

## Colaboración

![Colaboración](./collaboration.svg)
