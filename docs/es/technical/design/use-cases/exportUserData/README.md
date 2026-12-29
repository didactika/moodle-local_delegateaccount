---
id: UC-017
name: exportUserData
title: Exportar los datos de una persona
status: draft
origin: code
sourceOfTruth: code
---

# UC-017 Exportar los datos de una persona — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/exportUserData/README.md) | [Análisis](../../../analysis/use-cases/exportUserData/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/exportUserData/README.md) | [Pruebas](../../../implementation/use-cases/exportUserData/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/exportUserData/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `provider::export_user_data` | método | `classes/privacy/provider.php:169` |
| `provider::get_metadata` | método | `classes/privacy/provider.php:44` |
| `provider::get_session_times` | método | `classes/privacy/provider.php:281` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `export_user_data` | `approved_contextlist` | datos para la exportación | ninguno |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_delegateaccount` | leer |
| `local_delegateaccount_caps` | leer |
| `local_delegateaccount_sess` | leer |
