---
id: UC-020
name: purgeHistory
title: Eliminar las delegaciones terminadas antiguas
actor: System
package: Delegations
status: draft
origin: code
sourceOfTruth: code
requirement: RF-021
includes:
extends:
entryPoints:
interface: api
---

# UC-020 Eliminar las delegaciones terminadas antiguas

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/purgeHistory/README.md) | [Diseño](../../../design/use-cases/purgeHistory/README.md) | [Implementación](../../../implementation/use-cases/purgeHistory/README.md) | [Pruebas](../../../implementation/use-cases/purgeHistory/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Sistema |
| Paquete | Delegaciones |
| Objetivo | No guardar las delegaciones terminadas más tiempo del que decida el sitio. |
| Tipo | Secundario, de apoyo |
| Nivel | Subfunción |
| Requisito | RF-021 |
| Entidades del dominio | Delegación, Permiso de sesión, Sesión delegada, Límites del sitio |

## Contexto

La tarea programada **Eliminar las delegaciones terminadas antiguas** se ejecuta cada día.

El ajuste: [Ajustes](page:reference/settings).

## Precondiciones

- El cron de Moodle se ejecuta.

## Postcondiciones

- Éxito: No queda ninguna delegación terminada hace más días de los que el sitio la conserva.
- Fallo: Las que no se hayan eliminado se eliminan en la siguiente ejecución.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Inicia la tarea. | Elimina en lotes las delegaciones terminadas antiguas, con sus permisos de sesión y sus sesiones. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El sitio las conserva siempre. | No hace nada. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-028 | Una delegación caducada o revocada hace más días de los que el sitio la conserva se elimina, con sus permisos de sesión; con 0 se conserva siempre. Una vigente o programada no se elimina nunca. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)
