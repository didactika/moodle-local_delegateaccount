---
id: UC-013
name: testNotification
title: Enviar una notificación de prueba
status: draft
origin: code
sourceOfTruth: code
---

# UC-013 Enviar una notificación de prueba — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/testNotification/README.md) | [Análisis](../../../analysis/use-cases/testNotification/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/testNotification/README.md) | [Pruebas](../../../implementation/use-cases/testNotification/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/testNotification/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `pages/testnotification.php` | página | `pages/testnotification.php:32` |
| `test_notification_form` | clase | `classes/form/test_notification_form.php:32` |
| `notification_manager::send_test` | método | `classes/notification_manager.php:126` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `pages/testnotification.php` | `language`, `action` | número de mensajes enviados | `error_delegatedsession` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `config_plugins` | leer |
