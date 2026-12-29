---
id: UC-016
name: syncDelegations
title: Sincronizar delegaciones con otro sistema
actor: Integration
package: Integration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-017
includes:
extends:
entryPoints:
interface: api
---

# UC-016 Sincronizar delegaciones con otro sistema

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/syncDelegations/README.md) | [Diseño](../../../design/use-cases/syncDelegations/README.md) | [Implementación](../../../implementation/use-cases/syncDelegations/README.md) | [Pruebas](../../../implementation/use-cases/syncDelegations/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Integración |
| Paquete | Integración |
| Objetivo | Leer, crear, cambiar y revocar delegaciones sin las páginas. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-017 |
| Entidades del dominio | Delegación, Usuario autorizado, Cuenta delegada, Registro de actividad |

## Contexto

El servicio **Delegated account management** está desactivado hasta que un administrador lo activa, y funciona solo para los usuarios que este autoriza. Cada función aplica las mismas capacidades, reglas y límites que las páginas.

Cómo se hace: [Conectar una integración](page:guides/developers/connect-an-integration).

## Precondiciones

- Un administrador ha activado el servicio y autorizado al usuario del token.
- Ese usuario tiene la capacidad de la función.

## Postcondiciones

- Éxito: La respuesta contiene la página de registros, o el resultado de cada pareja.
- Fallo: La respuesta es un error de Moodle y no cambia nada.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Llama a una función con su token. | Comprueba la capacidad y los parámetros. |
| 2 | Lee la respuesta. | Devuelve los registros, o crea, cambia o revoca y dice cuántos. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | Falta la capacidad, o la llamada viene de una sesión delegada. | Responde con un error. | Fin |
| A2 | 1 | La página pedida supera los 100 registros. | Responde con un error. | Paso 1 |
| A3 | 2 | Una pareja ya tiene una delegación vigente. | La devuelve como `unchanged`. | Fin |
| A4 | 2 | El sistema revoca sin `confirm`. | No revoca nada y responde con un error. | Paso 1 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-002 | Una pareja de personas tiene como máximo una delegación vigente; las demás quedan como historial. |
| RN-005 | Una persona nunca tiene más cuentas vigentes de las que permite el sitio, y una acción nunca cambia más delegaciones de las que permite el sitio. |
| RN-015 | Desde una sesión delegada no se gestiona nada. |
| RN-023 | `local/delegateaccount:manage` da todas las acciones de gestión salvo las que un rol niega a la persona, y nunca los permisos de sesión. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)
