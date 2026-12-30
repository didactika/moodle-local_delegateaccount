---
id: UC-007
name: findDelegations
title: Buscar personas y delegaciones
actor: Manager
package: Delegations
status: draft
origin: code
sourceOfTruth: code
requirement: RF-008
includes:
extends:
entryPoints:
interface: screens
---

# UC-007 Buscar personas y delegaciones

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/findDelegations/README.md) | [Diseño](../../../design/use-cases/findDelegations/README.md) | [Implementación](../../../implementation/use-cases/findDelegations/README.md) | [Pruebas](../../../implementation/use-cases/findDelegations/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Gestor |
| Paquete | Delegaciones |
| Objetivo | Saber quién puede usar qué cuentas ahora, y hasta cuándo. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-008 |
| Entidades del dominio | Delegación, Usuario autorizado, Cuenta delegada |

## Contexto

La página tiene tres pestañas: los usuarios autorizados con las cuentas en uso y el próximo cambio, las personas que conservan delegaciones pero han perdido el permiso, y todas las delegaciones del sitio.

Cómo se hace: [Buscar delegaciones](page:guides/managers/find-delegations).

## Precondiciones

- La persona tiene `local/delegateaccount:view`, o `local/delegateaccount:manage` y ningún rol le niega esa.
- La persona no está dentro de una sesión delegada.

## Postcondiciones

- Éxito: La lista contiene solo lo que piden la búsqueda y los estados.
- Fallo: La lista dice que no se cargó y ofrece intentarlo de nuevo.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Abre **Cuentas delegadas** y elige una pestaña. | Enumera la primera página, con el número de filas de cada estado. |
| 2 | Escribe en la búsqueda, elige uno o varios estados, u ordena por una columna. | Enumera las filas que coinciden. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | Ningún rol da el permiso de usar cuentas delegadas. | Explica cómo darlo a quien puede gestionar roles. | Paso 1 |
| A2 | 2 | Nada coincide. | Lo dice y ofrece limpiar los filtros. | Paso 2 |
| A3 | 1 | La persona abre la página de un usuario autorizado. | Enumera solo sus delegaciones, primero las activas cuando las hay. | Paso 2 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-001 | Una delegación está activa cuando no está revocada, ha llegado su inicio y no ha llegado su fin. |
| RN-023 | `local/delegateaccount:manage` da todas las acciones de gestión salvo las que un rol niega a la persona, y nunca los permisos de sesión. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
