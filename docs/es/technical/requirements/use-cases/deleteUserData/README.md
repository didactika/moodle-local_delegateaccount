---
id: UC-018
name: deleteUserData
title: Eliminar los datos de una persona
actor: System
package: Privacy
status: draft
origin: code
sourceOfTruth: code
requirement: RF-019
includes:
extends:
entryPoints:
interface: api
---

# UC-018 Eliminar los datos de una persona

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/deleteUserData/README.md) | [Diseño](../../../design/use-cases/deleteUserData/README.md) | [Implementación](../../../implementation/use-cases/deleteUserData/README.md) | [Pruebas](../../../implementation/use-cases/deleteUserData/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Sistema |
| Paquete | Privacidad |
| Objetivo | Quitar lo que el plugin guarda sobre una persona. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-019 |
| Entidades del dominio | Delegación, Permiso de sesión, Sesión delegada |

## Contexto

Sucede con una solicitud de eliminación de datos y con la retención de Moodle.

Cómo se hace: [Privacidad](page:reference/privacy).

## Precondiciones

- Moodle ha aprobado la eliminación.

## Postcondiciones

- Éxito: Las delegaciones de la persona quedan eliminadas y nada más la nombra.
- Fallo: Los datos siguen hasta que se pida de nuevo la eliminación.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Pide eliminar los datos en el contexto de la persona. | Termina las sesiones de sus delegaciones y elimina esas delegaciones con sus permisos. |
| 2 | Espera el final. | Quita a la persona de lo que creó, cambió o revocó para otras. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El contexto no es el de un usuario. | No hace nada. | Fin |
| A2 | 1 | La persona no tiene ninguna delegación propia. | Solo la quita de las de otras. | Paso 2 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-024 | Los datos de una persona están solo en la exportación de esa persona, y al eliminarlos se quitan sus delegaciones y su nombre de las demás. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)
