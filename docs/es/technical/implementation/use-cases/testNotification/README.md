---
id: UC-013
name: testNotification
title: Enviar una notificación de prueba
status: draft
origin: code
sourceOfTruth: code
---

# UC-013 Enviar una notificación de prueba — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/testNotification/README.md) | [Análisis](../../../analysis/use-cases/testNotification/README.md) | [Diseño](../../../design/use-cases/testNotification/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/testNotification/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/testNotification/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `pages/testnotification.php` | página | `pages/testnotification.php:32` | sí |
| `test_notification_form` | clase | `classes/form/test_notification_form.php:32` | sí |
| `notification_manager::send_test` | método | `classes/notification_manager.php:129` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| An administrator sends a test notification from the settings | flujo principal | `tests/behat/delegated_accounts.feature:163` | pasa |
| test_notification_uses_the_saved_message | flujo principal | `tests/notification_test.php:304` | pasa |
| Sin prueba automática | A1, A2 |  | sin ejecutar |
