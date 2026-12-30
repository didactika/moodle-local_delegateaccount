---
id: UC-009
name: findAccounts
title: Buscar mis cuentas delegadas
actor: AuthorisedUser
package: Sessions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-011, RF-012
includes:
extends:
entryPoints:
interface: screens
---

# UC-009 Buscar mis cuentas delegadas

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/findAccounts/README.md) | [Diseño](../../../design/use-cases/findAccounts/README.md) | [Implementación](../../../implementation/use-cases/findAccounts/README.md) | [Pruebas](../../../implementation/use-cases/findAccounts/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Usuario autorizado |
| Paquete | Sesiones |
| Objetivo | Ver qué cuentas puede abrir la persona ahora. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-011, RF-012 |
| Entidades del dominio | Delegación, Cuenta delegada |

## Contexto

El menú de usuario muestra las primeras cuentas, tantas como fija el sitio, y la página **Mis cuentas delegadas** las muestra todas. Dos recorridos guiados enseñan dónde están.

Cómo se hace: [Usar una cuenta delegada](page:guides/teachers/use-a-delegated-account).

## Precondiciones

- La persona es administradora del sitio o tiene `local/delegateaccount:use`.

## Postcondiciones

- Éxito: Las cuentas se enumeran con un botón para abrir cada una.
- Fallo: La página dice que no hay cuentas.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Abre el menú de usuario y selecciona **Ver todas las cuentas delegadas**. | Enumera las cuentas de las delegaciones activas, con cuándo termina cada acceso. |
| 2 | Escribe en la búsqueda. | Enumera las cuentas que coinciden. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La persona no tiene ninguna delegación activa. | No añade nada al menú, y la página dice que todavía no hay ninguna. | Fin |
| A2 | 1 | El navegador no ejecuta scripts. | Deja un enlace en el menú, a la página. | Paso 1 |
| A3 | 1 | La persona está dentro de otra cuenta. | No enumera nada. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-001 | Una delegación está activa cuando no está revocada, ha llegado su inicio y no ha llegado su fin. |
| RN-015 | Desde una sesión delegada no se gestiona nada. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
