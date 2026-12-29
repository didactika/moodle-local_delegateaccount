---
id: UC-007
name: findDelegations
title: Buscar personas y delegaciones
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Buscar personas y delegaciones — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/findDelegations/README.md) | **Análisis** | [Diseño](../../../design/use-cases/findDelegations/README.md) | [Implementación](../../../implementation/use-cases/findDelegations/README.md) | [Pruebas](../../../implementation/use-cases/findDelegations/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/findDelegations/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| FindDelegationsView | frontera | La página que usa el actor. |
| DelegationController | control | Crea, cambia, revoca y enumera las delegaciones, y decide si se permite un acceso. |
| Usuario autorizado | entidad | Una persona que puede abrir cuentas delegadas: un administrador del sitio o alguien con `local/delegateaccount:use`. |
| Delegación | entidad | El permiso de un usuario autorizado para abrir una cuenta, durante un periodo. |
| Cuenta delegada | entidad | La cuenta que se abre: existe, está activa y, salvo que el sitio lo permita, no es de un administrador del sitio. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `needsRole` es verdadero. |
| A2 | `listDelegations` no devuelve ninguna. |
| A3 | `getFirstStatus` elige el estado. |

## Colaboración

![Colaboración](./collaboration.svg)
