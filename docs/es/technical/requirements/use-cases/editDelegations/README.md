---
id: UC-006
name: editDelegations
title: Editar el periodo de delegaciones
actor: Manager
package: Delegations
status: draft
origin: code
sourceOfTruth: code
requirement: RF-010
includes:
extends:
entryPoints:
interface: screens
---

# UC-006 Editar el periodo de delegaciones

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/editDelegations/README.md) | [Diseño](../../../design/use-cases/editDelegations/README.md) | [Implementación](../../../implementation/use-cases/editDelegations/README.md) | [Pruebas](../../../implementation/use-cases/editDelegations/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Gestor |
| Paquete | Delegaciones |
| Objetivo | Mover el inicio o el fin de una o muchas delegaciones. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-010 |
| Entidades del dominio | Delegación, Límites del sitio |

## Contexto

Una sustitución dura más de lo previsto, o un acceso tiene que terminar el mismo día para un grupo de personas. Todas las delegaciones elegidas reciben el mismo periodo.

Cómo se hace: [Editar el periodo](page:guides/managers/edit-delegation-period).

## Precondiciones

- La persona tiene `local/delegateaccount:update`, o `local/delegateaccount:manage` y ningún rol le niega esa.
- La persona no está dentro de una sesión delegada.
- Las delegaciones no están revocadas.

## Postcondiciones

- Éxito: Todas las delegaciones elegidas tienen el periodo nuevo y su cambio consta en el registro de Moodle.
- Fallo: No cambia ninguna delegación.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Editar periodo** en una delegación, o **Editar las seleccionadas** para varias. | Abre el cuadro con el periodo de la primera. |
| 2 | Cambia el inicio, el fin o la notificación, y guarda. | Comprueba el periodo, las personas y los límites, y las cambia juntas. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | El periodo no se permite, o son demasiadas. | Dice el motivo bajo el fin. | Paso 2 |
| A2 | 2 | Una de ellas se revocó entretanto, o es de otra persona. | No cambia ninguna y lo dice. | Fin |
| A3 | 2 | El fin nuevo vuelve a hacer vigente una delegación caducada. | La cuenta en el límite de su persona antes de guardar. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-005 | Una persona nunca tiene más cuentas vigentes de las que permite el sitio, y una acción nunca cambia más delegaciones de las que permite el sitio. |
| RN-020 | El periodo de una delegación caducada se puede cambiar mientras nada la haya reemplazado; el de una revocada no. |
| RN-022 | Un periodo termina después de empezar. No tiene fin solo donde el sitio lo permite, y la duración máxima se aplica donde no. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
