---
id: UC-004
name: revokeDelegations
title: Revocar delegaciones
actor: Manager
package: Delegations
status: draft
origin: code
sourceOfTruth: code
requirement: RF-002, RF-007
includes:
extends:
entryPoints:
interface: screens
---

# UC-004 Revocar delegaciones

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/revokeDelegations/README.md) | [Diseño](../../../design/use-cases/revokeDelegations/README.md) | [Implementación](../../../implementation/use-cases/revokeDelegations/README.md) | [Pruebas](../../../implementation/use-cases/revokeDelegations/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Gestor |
| Paquete | Delegaciones |
| Objetivo | Terminar una o muchas delegaciones de inmediato y conservarlas como historial. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-002, RF-007 |
| Entidades del dominio | Delegación, Sesión delegada, Notificación, Límites del sitio |

## Contexto

Un acceso tiene que terminar en cuanto deja de ser adecuado, también para quien lo está usando ahora.

Cómo se hace: [Revocar delegaciones](page:guides/managers/revoke-delegations).

## Precondiciones

- La persona tiene `local/delegateaccount:revoke`, o `local/delegateaccount:manage` y ningún rol le niega esa.
- La persona no está dentro de una sesión delegada.

## Postcondiciones

- Éxito: Las delegaciones quedan revocadas y siguen como historial, y las sesiones abiertas con ellas han terminado.
- Fallo: No se revoca nada.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Revocar** en una delegación, o elige varias y las revoca juntas. | Pide confirmación y dice que el acceso termina de inmediato. |
| 2 | Confirma. | Las revoca juntas, termina sus sesiones, notifica y dice cuántas son. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | La persona cancela. | Cierra la ventana. | Paso 1 |
| A2 | 2 | Son más de las que puede cambiar una acción masiva. | Dice el límite y no revoca nada. | Paso 1 |
| A3 | 2 | Una de ellas ya está revocada. | La deja como está y revoca las demás. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-005 | Una persona nunca tiene más cuentas vigentes de las que permite el sitio, y una acción nunca cambia más delegaciones de las que permite el sitio. |
| RN-010 | Una delegación revocada queda como historial y no se vuelve a usar; la misma pareja se puede delegar de nuevo. |
| RN-011 | Revocar termina de inmediato las sesiones abiertas con la delegación. |
| RN-021 | La política del sitio decide antes que la elección de una delegación, y una revocación se notifica solo cuando el sitio lo indica. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
