---
id: UC-008
name: openDelegation
title: Abrir una delegación
actor: Manager
package: Audit
status: draft
origin: code
sourceOfTruth: code
requirement: RF-009
includes:
extends:
entryPoints:
interface: screens
---

# UC-008 Abrir una delegación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/openDelegation/README.md) | [Diseño](../../../design/use-cases/openDelegation/README.md) | [Implementación](../../../implementation/use-cases/openDelegation/README.md) | [Pruebas](../../../implementation/use-cases/openDelegation/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Gestor |
| Paquete | Auditoría |
| Objetivo | Ver los detalles de una delegación y quién la creó, la cambió o la revocó. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-009 |
| Entidades del dominio | Delegación, Permiso de sesión, Usuario autorizado, Cuenta delegada |

## Contexto

La página tiene dos pestañas: el resumen, con el historial, y los permisos de sesión.

Cómo se hace: [Buscar delegaciones](page:guides/managers/find-delegations).

## Precondiciones

- La persona tiene `local/delegateaccount:view`, o `local/delegateaccount:manage` y ningún rol le niega esa.
- La persona no está dentro de una sesión delegada.

## Postcondiciones

- Éxito: Los detalles, el último uso y el historial están en la página.
- Fallo: Moodle dice que la delegación no existe.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona el nombre de la cuenta en una lista. | Muestra el periodo, el estado, el último uso, la notificación y el historial de la delegación. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La delegación está revocada. | La muestra con la revocación en el historial y sin las acciones que la cambian. | Fin |
| A2 | 1 | Quien la cambió ya no tiene cuenta. | Dice **Usuario eliminado** en el historial. | Fin |
| A3 | 1 | La persona abre la pestaña **Permisos de sesión**. | Muestra sus permisos, con su número en la pestaña. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-001 | Una delegación está activa cuando no está revocada, ha llegado su inicio y no ha llegado su fin. |
| RN-010 | Una delegación revocada queda como historial y no se vuelve a usar; la misma pareja se puede delegar de nuevo. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
