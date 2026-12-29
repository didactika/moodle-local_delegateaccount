---
id: MAP
status: draft
origin: code
sourceOfTruth: code
---

# Mapa del código

| Elemento del modelo | Tipo | Ubicación en el código | Verificado |
| --- | --- | --- | --- |
| Delegación | entidad | `db/install.xml:2` | sí |
| Usuario autorizado | entidad | `classes/manager.php:64` | sí |
| Cuenta delegada | entidad | `classes/manager.php:168` | sí |
| Permiso de sesión | entidad | `classes/session_capabilities.php:41` | sí |
| Sesión delegada | entidad | `classes/manager.php:370` | sí |
| Notificación | entidad | `classes/notification_manager.php:26` | sí |
| Límites del sitio | entidad | `settings.php:39` | sí |
| Registro de actividad | entidad | `classes/manager.php:1256` | sí |
| DelegationController | clase | `classes/manager.php:26` | sí |
| SessionController | clase | `classes/hook/after_config.php:30` | sí |
| SessionPermissionController | clase | `classes/session_capabilities.php:41` | sí |
| NotificationController | clase | `classes/notification_manager.php:26` | sí |
| ActivityRecordController | clase | `classes/external/get_activity_list.php:35` | sí |
| SiteLimitsController | clase | `settings.php:34` | sí |
| Estado de una delegación | método | `classes/manager.php:853` | sí |
| Decisión de acceso | método | `classes/manager.php:328` | sí |
| Permisos de gestión | clase | `classes/permission.php:34` | sí |
| Listas | clase | `classes/local/listing.php:30` | sí |
| Filas de las listas | clase | `classes/output/exporter.php:33` | sí |
| Instalación y actualización | clase | `classes/environment.php:29` | sí |
| Eventos de Moodle | clase | `classes/observer.php:26` | sí |
| Hooks de Moodle | declaración | `db/hooks.php:27` | sí |
| Capacidades | declaración | `db/access.php:27` | sí |
| Servicios web | declaración | `db/services.php:27` | sí |
| Caché de los permisos de sesión | declaración | `db/caches.php:27` | sí |
| Pantallas en React | clase | `classes/output/component.php:32` | sí |
