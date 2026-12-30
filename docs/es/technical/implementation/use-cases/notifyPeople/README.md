---
id: UC-012
name: notifyPeople
title: Notificar a las personas de una delegación
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Notificar a las personas de una delegación — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/notifyPeople/README.md) | [Análisis](../../../analysis/use-cases/notifyPeople/README.md) | [Diseño](../../../design/use-cases/notifyPeople/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/notifyPeople/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/notifyPeople/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `notification_manager::notify` | método | `classes/notification_manager.php:63` | sí |
| `notification_manager::should_notify` | método | `classes/notification_manager.php:253` | sí |
| `notification_manager::render_message` | método | `classes/notification_manager.php:419` | sí |
| `messageproviders` | declaración | `db/messages.php:27` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| granted_message_is_worded_for_each_recipient | flujo principal | `tests/notification_test.php:66` | pasa |
| never_policy_applies_to_existing_delegations | A1, RN-021 | `tests/notification_test.php:264` | pasa |
| site_language_is_used_when_profile_language_is_unavailable | A3 | `tests/notification_test.php:160` | pasa |
| Sin prueba automática | A2, A4 |  | sin ejecutar |
