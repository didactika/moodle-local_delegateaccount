---
id: UC-015
name: configureNotifications
title: Configurar las notificaciones
status: draft
origin: code
sourceOfTruth: code
---

# UC-015 Configurar las notificaciones — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/configureNotifications/README.md) | [Análisis](../../../analysis/use-cases/configureNotifications/README.md) | [Diseño](../../../design/use-cases/configureNotifications/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/configureNotifications/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/configureNotifications/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `settings.php` | página | `settings.php:43` | sí |
| `admin_setting_notificationtemplate` | clase | `classes/admin_setting_notificationtemplate.php:26` | sí |
| `admin_setting_notificationsubject` | clase | `classes/admin_setting_notificationsubject.php:26` | sí |
| `admin_setting_messagechooser` | clase | `classes/admin_setting_messagechooser.php:32` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| messages_and_subjects_are_set_apart_for_each_recipient | flujo principal | `tests/notification_test.php:325` | pasa |
| unknown_placeholders_are_refused | A2 | `tests/notification_test.php:357` | pasa |
| built_in_message_links_to_the_accounts_and_the_preferences | A3 | `tests/notification_test.php:370` | pasa |
| Sin prueba automática | A1 |  | sin ejecutar |
