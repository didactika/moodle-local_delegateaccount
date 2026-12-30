---
id: RQ
status: draft
origin: code
sourceOfTruth: code
---

# Catálogo de requisitos

## Funcionales

| ID | Requisito | Prioridad | Origen | Confirmado por | Casos de uso |
| --- | --- | --- | --- | --- | --- |
| RF-001 | Un gestor puede permitir que una o varias personas abran una o varias cuentas, con un inicio, un fin opcional y una elección sobre la notificación. | Debe | `classes/manager.php:519` | Responsable del producto | UC-001 |
| RF-002 | Un gestor puede revocar delegaciones, que quedan como historial. | Debe | `classes/manager.php:641` | Responsable del producto | UC-004 |
| RF-003 | Un usuario autorizado puede abrir una cuenta que se le ha delegado desde su menú de usuario, y salir de ella. | Debe | `pages/loginas.php:29`, `classes/hook/before_top_of_body.php:35` | Responsable del producto | UC-002 |
| RF-004 | Una sesión delegada termina por sí misma cuando su delegación deja de permitirla. | Debe | `classes/hook/after_config.php:39` | Responsable del producto | UC-010 |
| RF-005 | Un administrador puede permitir, prevenir o prohibir capacidades en las sesiones delegadas, para una delegación o para todo el sitio. | Debería | `classes/session_capabilities.php:182` | Responsable del producto | UC-003 |
| RF-006 | Un gestor puede revisar lo que se hizo con una delegación, por palabras y por fecha. | Debería | `classes/manager.php:1256` | Responsable del producto | UC-005 |
| RF-007 | Las personas implicadas reciben, cada una en su idioma, el aviso de que un acceso se ha concedido o revocado. | Podría | `classes/notification_manager.php:63` | Responsable del producto | UC-001, UC-004, UC-012 |
| RF-008 | Un gestor puede enumerar los usuarios autorizados con las cuentas en uso y el próximo cambio, y todas las delegaciones, por palabras y por uno o varios estados. | Debería | `classes/local/listing.php:65`, `classes/local/listing.php:170` | Responsable del producto | UC-007 |
| RF-009 | Un gestor puede ver los detalles de una delegación, su último uso y quién la creó, la cambió o la revocó. | Debería | `pages/delegation.php:34` | Responsable del producto | UC-008 |
| RF-010 | Un gestor puede cambiar el periodo de una o varias delegaciones a la vez. | Debe | `classes/manager.php:800` | Responsable del producto | UC-006 |
| RF-011 | Un usuario autorizado puede ver y buscar todas las cuentas que puede abrir ahora. | Debería | `classes/local/listing.php:263` | Responsable del producto | UC-009 |
| RF-012 | Unos recorridos guiados enseñan a un usuario autorizado dónde están las cuentas. | Podría | `tours/use_delegated_accounts.json:2` | Responsable del producto | UC-009 |
| RF-013 | Un administrador puede cambiar o copiar los permisos de sesión de muchas delegaciones a la vez. | Debería | `classes/session_capabilities.php:221` | Responsable del producto | UC-011 |
| RF-014 | Un administrador puede acotar cuántas delegaciones hay, cuánto duran y si se puede delegar a los administradores. | Debe | `classes/manager.php:1494` | Responsable del producto | UC-014 |
| RF-015 | Un administrador puede decidir a quién se notifica y escribir cada mensaje en cada idioma. | Debería | `classes/admin_setting_notificationtemplate.php:26` | Responsable del producto | UC-015 |
| RF-016 | Un administrador puede enviarse los mensajes a sí mismo como prueba. | Podría | `classes/notification_manager.php:129` | Responsable del producto | UC-013 |
| RF-017 | Otro sistema puede gestionar delegaciones con servicios web, con las mismas reglas que las páginas. | Debería | `db/services.php:167` | Responsable del producto | UC-016 |
| RF-018 | Los datos de una persona se exportan con las solicitudes de privacidad de Moodle. | Debe | `classes/privacy/provider.php:169` | Responsable del producto | UC-017 |
| RF-019 | Los datos de una persona se eliminan con las solicitudes de privacidad de Moodle. | Debe | `classes/privacy/provider.php:351` | Responsable del producto | UC-018 |
| RF-020 | Las delegaciones de una cuenta eliminada se revocan. | Debe | `classes/manager.php:700` | Responsable del producto | UC-019 |
| RF-021 | Un administrador puede hacer que las delegaciones terminadas se eliminen pasado un número de días. | Podría | `classes/manager.php:726` | Responsable del producto | UC-020 |

## No funcionales

| ID | Atributo de calidad | Requisito | Medida | Prioridad |
| --- | --- | --- | --- | --- |
| RNF-001 | Seguridad | El acceso se comprueba de nuevo en cada petición de una sesión delegada. | 1 comprobación en cada petición web (`classes/hook/after_config.php:39`). | Debe |
| RNF-002 | Seguridad | Cambiar los permisos de sesión necesita una capacidad propia, porque puede dar a una sesión más de lo que tiene su cuenta. | `local/delegateaccount:managepermissions` con 0 roles de forma predeterminada (`db/access.php:92`). | Debe |
| RNF-003 | Privacidad | El plugin declara, exporta y elimina los datos personales que guarda, y nunca exporta el identificador de una sesión. | 3 de 3 tablas declaradas (`classes/privacy/provider.php:44`). | Debe |
| RNF-004 | Integridad | Una acción masiva cambia todas las delegaciones o ninguna. | 1 transacción en cada una de las 3 acciones masivas (`classes/manager.php:519`). | Debe |
| RNF-005 | Rendimiento | Las listas vienen en páginas, y los recuentos de todos los estados se leen juntos. | De 1 a 100 filas en cada página y 1 consulta para los recuentos (`classes/local/listing.php:220`). | Debería |
| RNF-006 | Disponibilidad | El sitio funciona mientras los archivos del plugin son más nuevos que sus tablas, y un fallo del plugin no detiene una página. | 0 páginas detenidas por los hooks durante una actualización (`tests/environment_test.php:76`). | Debe |
| RNF-007 | Accesibilidad | Las páginas del plugin cumplen las comprobaciones de accesibilidad de Moodle. | 4 escenarios sin errores (`tests/behat/accessibility.feature:2`). | Debería |
| RNF-008 | Compatibilidad | El plugin funciona en Moodle 4.5 a 5.2. | 4 versiones de Moodle en `version.php:31`. | Debe |
| RNF-009 | Localización | Todos los textos de la interfaz están en inglés, español, francés, italiano y portugués. | 5 idiomas en `lang/`. | Debería |

## Reglas de negocio

Las reglas están en el [modelo de dominio](../domain/README.md); cada caso de uso repite las que aplica.
