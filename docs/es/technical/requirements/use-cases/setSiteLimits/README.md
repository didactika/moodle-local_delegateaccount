---
id: UC-014
name: setSiteLimits
title: Establecer los límites del sitio
actor: Administrator
package: Settings
status: draft
origin: code
sourceOfTruth: code
requirement: RF-014
includes:
extends:
entryPoints:
interface: screens
---

# UC-014 Establecer los límites del sitio

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/setSiteLimits/README.md) | [Diseño](../../../design/use-cases/setSiteLimits/README.md) | [Implementación](../../../implementation/use-cases/setSiteLimits/README.md) | [Pruebas](../../../implementation/use-cases/setSiteLimits/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador |
| Paquete | Ajustes |
| Objetivo | Acotar todas las delegaciones del sitio. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-014 |
| Entidades del dominio | Límites del sitio, Delegación |

## Contexto

Los límites se aplican a quien crea delegaciones, también con los servicios web.

Cómo se hace: [Establecer los límites](page:guides/administrators/set-delegation-limits).

## Precondiciones

- La persona tiene `moodle/site:config`.

## Postcondiciones

- Éxito: Los límites se aplican a la siguiente delegación que se cree o se cambie.
- Fallo: Los límites quedan como estaban.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Abre la pestaña **Delegaciones** de los ajustes. | Muestra el máximo por persona y por acción masiva, si hace falta un fin, la protección de los administradores y las cuentas del menú de usuario, y los días que se conservan las delegaciones terminadas. |
| 2 | Los cambia y guarda. | Comprueba que los números son enteros y los guarda. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | La persona desactiva **Permitir delegaciones sin fecha de fin**. | Muestra la duración máxima, en días. | Paso 2 |
| A2 | 2 | Un número no es válido. | Lo dice bajo el ajuste. | Paso 2 |
| A3 | 2 | La persona desactiva **Proteger las cuentas de administrador del sitio**. | Permite que una delegación abra la cuenta de un administrador. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-004 | La cuenta de un administrador del sitio no se puede delegar ni abrir mientras el sitio las protege. |
| RN-005 | Una persona nunca tiene más cuentas vigentes de las que permite el sitio, y una acción nunca cambia más delegaciones de las que permite el sitio. |
| RN-022 | Un periodo termina después de empezar. No tiene fin solo donde el sitio lo permite, y la duración máxima se aplica donde no. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)

| Campo | Va a |
| --- | --- |
| Máximo de cuentas delegadas por usuario | `SiteLimits.maxdelegationsperuser` |
| Permitir delegaciones sin fecha de fin | `SiteLimits.allowopenended` |
| Proteger las cuentas de administrador del sitio | `SiteLimits.protectprivilegedtargets` |
| Máximo de registros por acción masiva | `SiteLimits.maxbulkoperations` |
| Cuentas delegadas mostradas en el menú de usuario | `SiteLimits.usermenulimit` |
| Días que se conservan las delegaciones terminadas | `SiteLimits.historyretentiondays` |
