---
id: UC-015
name: configureNotifications
title: Configurar las notificaciones
status: draft
origin: code
sourceOfTruth: code
---

# UC-015 Configurar las notificaciones — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/configureNotifications/README.md) | [Análisis](../../../analysis/use-cases/configureNotifications/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/configureNotifications/README.md) | [Pruebas](../../../implementation/use-cases/configureNotifications/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/configureNotifications/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `settings.php` | página | `settings.php:43` |
| `admin_setting_notificationtemplate` | clase | `classes/admin_setting_notificationtemplate.php:26` |
| `admin_setting_notificationsubject` | clase | `classes/admin_setting_notificationsubject.php:26` |
| `admin_setting_messagechooser` | clase | `classes/admin_setting_messagechooser.php:32` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `settings.php` | política, destinatarios, asunto y texto de cada mensaje | ajustes guardados | `error_invalidtemplateplaceholder` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `config_plugins` | actualizar |
