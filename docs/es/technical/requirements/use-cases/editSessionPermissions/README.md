---
id: UC-003
name: editSessionPermissions
title: Editar los permisos de sesión
actor: Administrator
package: Permissions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-005
includes:
extends:
entryPoints:
interface: screens
---

# UC-003 Editar los permisos de sesión

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/editSessionPermissions/README.md) | [Diseño](../../../design/use-cases/editSessionPermissions/README.md) | [Implementación](../../../implementation/use-cases/editSessionPermissions/README.md) | [Pruebas](../../../implementation/use-cases/editSessionPermissions/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador |
| Paquete | Permisos |
| Objetivo | Decir qué puede hacer una sesión delegada, sin crear ningún rol. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-005 |
| Entidades del dominio | Permiso de sesión, Delegación, Sesión delegada |

## Contexto

Una sesión empieza con los permisos de la cuenta que abre. El sitio puede cambiarlos para todas las sesiones delegadas, en los ajustes, y para una delegación, en su página.

Cómo se hace: [Establecer los permisos de una delegación](page:guides/administrators/set-delegation-permissions).

## Precondiciones

- La persona tiene `local/delegateaccount:managepermissions` y, para todo el sitio, `moodle/site:config`.
- La persona no está dentro de una sesión delegada.

## Postcondiciones

- Éxito: Los permisos quedan guardados, su cambio consta en el registro de Moodle y las sesiones abiertas los usan desde su página siguiente.
- Fallo: No cambia ningún permiso.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Abre **Permisos de sesión** en los ajustes o en una delegación. | Enumera las capacidades del sitio por componente, cada una con sus riesgos y su permiso. |
| 2 | Busca una capacidad y elige **Permitir**, **Prevenir**, **Prohibir** o **No ajustado**. | Cuenta los cambios sin guardar. |
| 3 | Guarda. | Comprueba y guarda los cambios, y dice que están guardados. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La persona puede ver la delegación pero no cambiar sus permisos. | Los muestra sin controles. | Fin |
| A2 | 2 | La persona descarta los cambios. | Vuelve a los permisos guardados. | Paso 2 |
| A3 | 2 | La persona copia los permisos de otra delegación. | Los carga como cambios sin guardar. | Paso 3 |
| A4 | 3 | Un permiso es **Permitir** y la persona no es administradora del sitio. | Rechaza el cambio. | Paso 2 |
| A5 | 3 | Los cambios levantan una restricción del sitio. | Pide una segunda confirmación y, sin ella, no guarda nada. | Paso 2 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-007 | Los permisos de sesión se aplican a las sesiones abiertas desde su página siguiente, en cada petición. |
| RN-016 | Dejar una delegación menos restringida que el sitio necesita una segunda confirmación. |
| RN-018 | Solo un administrador del sitio pone un permiso de sesión en **Permitir**. |
| RN-019 | El permiso de una delegación prevalece sobre el del sitio para la misma capacidad. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)

| Campo | Va a |
| --- | --- |
| Componente | Solo reduce la lista |
