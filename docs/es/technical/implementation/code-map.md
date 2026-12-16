---
id: MAP
status: draft
origin: code
sourceOfTruth: code
---

# Mapa del código

| Elemento del modelo | Tipo | Ubicación en el código | Verificado |
| --- | --- | --- | --- |
| Delegation | tabla | `db/install.xml` (`local_delegateaccount`) | sí |
| SessionPermission | tabla | `db/install.xml` (`local_delegateaccount_caps`) | sí |
| DelegatedSession | tabla | `db/install.xml` (`local_delegateaccount_sess`) | sí |
| Estado de una delegación (programada, activa, caducada, revocada) | método | `classes/manager.php` (`get_delegation_status`) | sí |
| Decisión de acceso | método | `classes/manager.php` (`get_delegated_access_error`) | sí |
| Inicio y fin de la sesión delegada | métodos | `classes/manager.php` (`start_delegated_session`, `end_invalid_delegated_session`, `end_sessions`) | sí |
| Creación masiva | método | `classes/manager.php` (`create_delegations`) | sí |
| Revocación | método | `classes/manager.php` (`revoke_delegations`) | sí |
| SiteLimits | métodos | `classes/manager.php` (`get_delegation_limit_error`, `get_bulk_operation_error`) | sí |
| Excepciones de sesión | clase | `classes/session_capabilities.php` | sí |
| Notificador | clase | `classes/notification_manager.php` | sí |
| Capacidades del plugin | archivo | `db/access.php` | sí |
| Servicios web | archivo | `db/services.php` | sí |
| Eventos | clases | `classes/event/` | sí |
| Verificación en cada petición | hook | `classes/hook/after_config.php` | sí |
| Entrada del menú de usuario | hook | `classes/hook/extend_user_menu.php` | sí |
| Cuentas del menú de usuario | hook | `classes/hook/before_top_of_body.php` | sí |
| Listas | clase | `classes/local/listing.php` | sí |
| Protección durante la instalación y la actualización | clase | `classes/environment.php` | sí |
| Cambios de roles y cuentas eliminadas | observador | `classes/observer.php` | sí |
| Configuración | archivo | `settings.php` | sí |
| Pantallas | AMD | `amd/src/`, un módulo por pantalla | sí |
| Peticiones, selectores y eventos de las pantallas | AMD | `amd/src/local/`, una carpeta por función | sí |
| Privacidad | clase | `classes/privacy/provider.php` | sí |
