---
id: UC-001
name: createDelegations
title: Crear delegaciones
actor: Manager
package: Delegations
status: draft
origin: code
sourceOfTruth: code
requirement: RF-001, RF-007
includes:
extends:
entryPoints:
interface: screens
---

# UC-001 Crear delegaciones

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/createDelegations/README.md) | [Diseño](../../../design/use-cases/createDelegations/README.md) | [Implementación](../../../implementation/use-cases/createDelegations/README.md) | [Pruebas](../../../implementation/use-cases/createDelegations/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Gestor |
| Paquete | Delegaciones |
| Objetivo | Permitir que algunas personas usen algunas cuentas, durante un periodo. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-001, RF-007 |
| Entidades del dominio | Delegación, Usuario autorizado, Cuenta delegada, Límites del sitio, Notificación |

## Contexto

Algunas personas necesitan trabajar en la cuenta de otra: quien da soporte y corrige un perfil, un colega que cubre un curso. Cada pareja se autoriza por separado y durante un periodo, en lugar de dar a nadie el **Entrar como** de Moodle sin límites.

Cómo se hace: [Crear delegaciones](page:guides/managers/create-delegations).

## Precondiciones

- La persona tiene `local/delegateaccount:create`, o `local/delegateaccount:manage` y ningún rol le niega esa.
- La persona no está dentro de una sesión delegada.

## Postcondiciones

- Éxito: Hay una delegación vigente por cada pareja nueva, su creación consta en el registro de Moodle y las personas reciben la notificación cuando el sitio lo indica.
- Fallo: No se crea nada.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Crear delegaciones**. | Abre el cuadro con el inicio puesto en este momento. |
| 2 | Elige los usuarios autorizados, las cuentas, el inicio, el fin y si se notifica, y guarda. | Comprueba el periodo, las personas y los límites, crea todas las parejas juntas y dice cuántas son nuevas. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | El periodo no se permite: termina antes de empezar, no tiene fin donde el sitio lo pide, o es demasiado largo. | Dice el motivo bajo el fin. | Paso 2 |
| A2 | 2 | Las parejas son más de las que puede crear una acción masiva, o de las que puede tener una persona. | Dice el límite bajo el campo. | Paso 2 |
| A3 | 2 | Una cuenta no puede participar: está suspendida o eliminada, es la de invitado, o es de un administrador protegido. | No crea nada y dice el motivo. | Fin |
| A4 | 2 | Todas las parejas tienen una delegación en uso o programada. | No crea nada y lo dice. | Fin |
| A5 | 2 | Una pareja tiene una delegación caducada. | Crea la nueva con los permisos de sesión de la antigua, que queda como historial. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-002 | Una pareja de personas tiene como máximo una delegación vigente; las demás quedan como historial. |
| RN-004 | La cuenta de un administrador del sitio no se puede delegar ni abrir mientras el sitio las protege. |
| RN-005 | Una persona nunca tiene más cuentas vigentes de las que permite el sitio, y una acción nunca cambia más delegaciones de las que permite el sitio. |
| RN-014 | Una delegación caducada se puede crear de nuevo: la nueva recibe sus permisos de sesión y la antigua queda como historial. |
| RN-022 | Un periodo termina después de empezar. No tiene fin solo donde el sitio lo permite, y la duración máxima se aplica donde no. |
| RN-025 | A nadie se le delega su propia cuenta. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
