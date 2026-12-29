---
id: UC-011
name: changePermissions
title: Cambiar los permisos de varias delegaciones
actor: Administrator
package: Permissions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-013
includes:
extends:
entryPoints:
interface: screens
---

# UC-011 Cambiar los permisos de varias delegaciones

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/changePermissions/README.md) | [Diseño](../../../design/use-cases/changePermissions/README.md) | [Implementación](../../../implementation/use-cases/changePermissions/README.md) | [Pruebas](../../../implementation/use-cases/changePermissions/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador |
| Paquete | Permisos |
| Objetivo | Dar los mismos permisos de sesión a muchas delegaciones a la vez. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-013 |
| Entidades del dominio | Permiso de sesión, Delegación |

## Contexto

Las delegaciones son las seleccionadas en la lista, o todas las que coinciden con sus filtros.

Cómo se hace: [Establecer los permisos de una delegación](page:guides/administrators/set-delegation-permissions).

## Precondiciones

- La persona tiene `local/delegateaccount:managepermissions` y puede ver las delegaciones.
- La persona no está dentro de una sesión delegada.

## Postcondiciones

- Éxito: Todas las delegaciones tienen los permisos, y el cambio consta en el registro de Moodle.
- Fallo: No cambia ninguna delegación.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona delegaciones y abre **Permisos de sesión**. | Pregunta qué hacer: cambiar permisos, o copiarlos de una delegación. |
| 2 | Añade capacidades con su permiso y las aplica. | Los guarda en todas las delegaciones, conserva los demás que tiene cada una y dice cuántas han cambiado. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La persona copia de una delegación, añadiendo a lo que tienen las demás. | Copia sus permisos sobre las mismas capacidades. | Fin |
| A2 | 1 | La persona copia y sustituye lo que tienen las demás. | Deja en cada una solo los permisos del origen. | Fin |
| A3 | 2 | Un permiso es **Permitir** y la persona no es administradora del sitio. | Lo rechaza todo. | Fin |
| A4 | 2 | Levanta una restricción del sitio. | Pide una segunda confirmación. | Paso 2 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-016 | Dejar una delegación menos restringida que el sitio necesita una segunda confirmación. |
| RN-018 | Solo un administrador del sitio pone un permiso de sesión en **Permitir**. |
| RN-019 | El permiso de una delegación prevalece sobre el del sitio para la misma capacidad. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
