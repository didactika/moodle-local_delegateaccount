---
id: UC-017
name: exportUserData
title: Exportar los datos de una persona
status: draft
origin: code
sourceOfTruth: code
---

# UC-017 Exportar los datos de una persona — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/exportUserData/README.md) | [Análisis](../../../analysis/use-cases/exportUserData/README.md) | [Diseño](../../../design/use-cases/exportUserData/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/exportUserData/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/exportUserData/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `provider::export_user_data` | método | `classes/privacy/provider.php:169` | sí |
| `provider::get_metadata` | método | `classes/privacy/provider.php:44` | sí |
| `provider::get_session_times` | método | `classes/privacy/provider.php:281` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| export_of_notification_time | flujo principal | `tests/privacy/provider_test.php:180` | pasa |
| export_of_sessions | A2 | `tests/privacy/provider_test.php:248` | pasa |
| export_of_overrides | A3 | `tests/privacy/provider_test.php:199` | pasa |
| Sin prueba automática | A1 |  | sin ejecutar |
