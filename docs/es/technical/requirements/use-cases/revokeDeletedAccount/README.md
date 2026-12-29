---
id: UC-019
name: revokeDeletedAccount
title: Revocar las delegaciones de una cuenta eliminada
actor: System
package: Delegations
status: draft
origin: code
sourceOfTruth: code
requirement: RF-020
includes:
extends:
entryPoints:
interface: api
---

# UC-019 Revocar las delegaciones de una cuenta eliminada

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/revokeDeletedAccount/README.md) | [Diseño](../../../design/use-cases/revokeDeletedAccount/README.md) | [Implementación](../../../implementation/use-cases/revokeDeletedAccount/README.md) | [Pruebas](../../../implementation/use-cases/revokeDeletedAccount/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Sistema |
| Paquete | Delegaciones |
| Objetivo | No dejar ningún acceso de una cuenta que ya no existe. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-020 |
| Entidades del dominio | Delegación, Sesión delegada |

## Contexto

Sucede cuando se elimina una cuenta en Moodle, tanto si era un usuario autorizado como si era una cuenta delegada.

Cómo se hace: [Cómo se decide el acceso](page:concepts/how-access-is-decided).

## Precondiciones

- Moodle ha eliminado la cuenta.

## Postcondiciones

- Éxito: Todas las delegaciones vigentes de la cuenta quedan revocadas y sus sesiones han terminado.
- Fallo: La delegación sigue, pero la cuenta ya no se puede abrir.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Anuncia que se ha eliminado una cuenta. | Revoca sus delegaciones vigentes, en grupos no mayores que una acción masiva, y no notifica a nadie. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La cuenta no tenía ninguna. | No hace nada. | Fin |
| A2 | 1 | El plugin se está instalando o actualizando. | No hace nada. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-011 | Revocar termina de inmediato las sesiones abiertas con la delegación. |
| RN-017 | Eliminar una cuenta revoca sus delegaciones y no notifica a nadie. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)
