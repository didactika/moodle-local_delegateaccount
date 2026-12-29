---
id: UC-017
name: exportUserData
title: Exportar los datos de una persona
actor: System
package: Privacy
status: draft
origin: code
sourceOfTruth: code
requirement: RF-018
includes:
extends:
entryPoints:
interface: api
---

# UC-017 Exportar los datos de una persona

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/exportUserData/README.md) | [Diseño](../../../design/use-cases/exportUserData/README.md) | [Implementación](../../../implementation/use-cases/exportUserData/README.md) | [Pruebas](../../../implementation/use-cases/exportUserData/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Sistema |
| Paquete | Privacidad |
| Objetivo | Dar a una persona lo que el plugin guarda sobre ella. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-018 |
| Entidades del dominio | Delegación, Permiso de sesión, Sesión delegada |

## Contexto

Sucede cuando Moodle responde a una solicitud de datos. La exportación dice qué papel tiene la persona en cada delegación.

Cómo se hace: [Privacidad](page:reference/privacy).

## Precondiciones

- Moodle ha aprobado la solicitud.

## Postcondiciones

- Éxito: La exportación contiene las delegaciones, sus permisos y cuándo se registraron sus sesiones abiertas.
- Fallo: La exportación no tiene nada del plugin.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Pide los datos en el contexto de la persona. | Escribe las delegaciones en las que la persona tiene un papel, cada una con su número. |
| 2 | Recibe el resto. | Escribe los permisos de sesión de esas delegaciones. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La persona no tiene ningún papel en ninguna delegación. | No escribe nada. | Fin |
| A2 | 1 | Una delegación tiene sesiones abiertas. | Dice cuándo se registraron, nunca sus identificadores. | Paso 2 |
| A3 | 2 | La persona cambió los permisos de una delegación de otras personas. | Escribe solo los que cambió. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-024 | Los datos de una persona están solo en la exportación de esa persona, y al eliminarlos se quitan sus delegaciones y su nombre de las demás. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)
