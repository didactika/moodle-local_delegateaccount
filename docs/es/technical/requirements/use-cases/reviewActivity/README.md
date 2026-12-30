---
id: UC-005
name: reviewActivity
title: Revisar la actividad de una delegación
actor: Manager
package: Audit
status: draft
origin: code
sourceOfTruth: code
requirement: RF-006
includes:
extends:
entryPoints:
interface: screens
---

# UC-005 Revisar la actividad de una delegación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/reviewActivity/README.md) | [Diseño](../../../design/use-cases/reviewActivity/README.md) | [Implementación](../../../implementation/use-cases/reviewActivity/README.md) | [Pruebas](../../../implementation/use-cases/reviewActivity/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Gestor |
| Paquete | Auditoría |
| Objetivo | Ver qué se hizo con una delegación. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-006 |
| Entidades del dominio | Registro de actividad, Delegación |

## Contexto

Quien da un acceso puede ver cómo se usa. El informe lee el registro de Moodle: los eventos de la cuenta hechos por el usuario autorizado mientras la delegación daba acceso.

Cómo se hace: [Revisar la actividad](page:guides/managers/review-activity).

## Precondiciones

- La persona tiene `local/delegateaccount:viewactivity`, o `local/delegateaccount:manage` y ningún rol le niega esa.
- La persona no está dentro de una sesión delegada.

## Postcondiciones

- Éxito: Los eventos se enumeran, primero los más recientes.
- Fallo: El informe dice que no hay nada que mostrar.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Abre la actividad de una delegación. | Enumera los eventos de su periodo, página a página. |
| 2 | Escribe palabras, o elige una fecha en el menú. | Enumera los eventos que tienen todas las palabras en el componente, la acción o el nombre, dentro de esos días. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El sitio no tiene un registro que el informe pueda leer. | Lo dice. | Fin |
| A2 | 2 | Los días quedan fuera del periodo de la delegación. | Muestra una lista vacía. | Paso 2 |
| A3 | 1 | La persona no puede ver eventos anónimos. | Los omite. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-012 | La actividad de una delegación va de su inicio al fin o a la revocación, lo que ocurra antes. |
| RN-013 | La actividad se busca por palabras, cada una en el componente, la acción o el nombre del evento, y por días en la zona horaria de quien mira. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
