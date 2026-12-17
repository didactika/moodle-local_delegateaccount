---
id: DOM
status: draft
origin: code
sourceOfTruth: code
---

# Modelo de dominio

## Propósito

El **Entrar como** de Moodle deja a un usuario abrir cualquier cuenta que pueda ver, durante el tiempo que quiera. Delegate Account lo limita a pares explícitos de personas, cada uno con un periodo, y registra quién creó, cambió y revocó cada par. Este modelo nombra los conceptos que hay detrás de esa decisión.

## Jerarquía de entidades

La posición vertical de una entidad expresa su importancia para el objetivo del proyecto. No es herencia ni composición UML.

| Nivel | Significado | Entidades | Por qué están aquí |
| --- | --- | --- | --- |
| 1 | Núcleo: el proyecto no puede existir sin ellas | Delegation | El plugin existe para decidir, para un par de usuarios y un momento, si el acceso está permitido. |
| 2 | Estructurales: dependen directamente del núcleo | AuthorisedUser, DelegatedAccount, SessionPermission | Una delegación une dos cuentas y puede restringir o ampliar lo que la sesión puede hacer. |
| 3 | Detalle: cualifican o especializan el nivel 2 | DelegatedSession, Notification | Existen por una delegación: la sesión que la usa y los mensajes que la anuncian. |
| 4 | Soporte: catálogos, auditoría, configuración | SiteLimits, ActivityRecord | Acotan y observan las delegaciones sin cambiar su significado. |

## Diagramas

![Modelo de dominio](./domain-model.svg)

![Modelo de dominio simplificado](./domain-model-simple.svg)

## Diccionario de entidades

| Entidad | Nivel | Definición | Atributos clave | Atributos omitidos y por qué |
| --- | --- | --- | --- | --- |
| Delegation | 1 | El permiso de una persona autorizada para abrir una cuenta, durante un periodo. | `realuserid`, `delegateduserid`, `timestart`, `timeend`, `timerevoked`, `notificationmode` | El último uso (`timelastused`) y las columnas de auditoría (`usercreated`, `usermodified`, `userrevoked`, `timecreated`, `timemodified`) están en el [modelo de datos](../design/data-model/data-model.svg). |
| AuthorisedUser | 2 | Una persona que puede abrir cuentas delegadas: administra el sitio o tiene `local/delegateaccount:use`. | usuario de Moodle, capacidad | Es el `user` de Moodle, no una tabla del plugin. |
| DelegatedAccount | 2 | La cuenta que se abre. Debe existir, estar activa y, por defecto, no ser de un administrador del sitio. | usuario de Moodle | Es el `user` de Moodle, no una tabla del plugin. |
| SessionPermission | 2 | Una excepción de una capacidad en las sesiones delegadas: permitir, impedir o prohibir. Se aplica a una delegación o, con `delegationid` 0, a todas las sesiones delegadas del sitio. | `delegationid`, `capability`, `permission` | |
| DelegatedSession | 3 | Una sesión de acceso como otro usuario de Moodle iniciada por una delegación, marcada en el usuario de la sesión (`$USER`). | el id de la delegación | Vive en la sesión. Mientras está abierta, su identificador está también en `local_delegateaccount_sess`, para que una revocación pueda cerrarla. |
| Notification | 3 | El mensaje enviado a la persona autorizada, a la cuenta delegada o a ambas al crear o revocar una delegación. | acción, idioma del destinatario | El asunto y el mensaje de cada destinatario son ajustes del plugin. |
| SiteLimits | 4 | Los ajustes del sitio que acotan las delegaciones: máximo por persona, duración máxima, máximo por acción masiva, protección de administradores. | `maxdelegationsperuser`, `maximumdurationdays`, `maxbulkoperations`, `protectprivilegedtargets` | |
| ActivityRecord | 4 | Un evento del registro estándar de Moodle escrito mientras había una sesión delegada abierta, que lee el informe de actividad. | fila del registro de Moodle | Es el registro de Moodle, no una tabla del plugin. |

## Reglas de negocio

| ID | Regla | Entidades | Fuente |
| --- | --- | --- | --- |
| RN-001 | Una delegación está activa cuando no está revocada, ha llegado su inicio y no tiene fin o el fin es futuro. | Delegation | `manager::get_delegation_status` |
| RN-002 | Hay como máximo una delegación en curso para un par de usuarios; las revocadas, y las caducadas que se crearon otra vez, se conservan como historial. | Delegation | índice único `real_delegated_active_unique` |
| RN-003 | El acceso se comprueba cada vez que se pide, no solo al crear la delegación: la persona autorizada debe estar activa y permitida, la delegación debe existir y el destino debe ser una cuenta disponible. | Delegation, AuthorisedUser, DelegatedAccount | `manager::get_delegated_access_error` |
| RN-004 | Un administrador del sitio no se puede abrir como cuenta delegada salvo que se desactive la protección. | DelegatedAccount, SiteLimits | `manager::protect_privileged_targets` |
| RN-005 | Una persona autorizada no puede tener más delegaciones activas y programadas que el límite del sitio, y una acción no puede crear más registros que el límite masivo. | Delegation, SiteLimits | `manager::get_delegation_limit_error`, `get_bulk_operation_error` |
| RN-006 | Una sesión delegada que deja de ser válida se cierra en su siguiente petición. | DelegatedSession | `hook\after_config`, `manager::end_invalid_delegated_session` |
| RN-007 | Los permisos de sesión se aplican a las sesiones abiertas desde su página siguiente y se vuelven a aplicar en cada petición. | SessionPermission, DelegatedSession | `session_capabilities::apply` |
| RN-010 | Una delegación revocada queda como historial y no puede volver a usarse; el mismo par puede delegarse de nuevo. | Delegation | `manager::revoke_delegations` |
| RN-011 | Revocar termina al instante las sesiones que están abiertas por la delegación. | DelegatedSession | `manager::end_sessions` |
| RN-012 | La actividad de una delegación se limita a su inicio y a su fin. | ActivityRecord | `manager::get_delegation_activity_page` |
| RN-013 | La actividad de una delegación se busca por palabras, cada una en el componente, la acción o el nombre del evento, y se limita a un periodo contado hacia atrás desde hoy o a dos días que nunca quedan al revés, siempre dentro de la delegación (RN-012). | ActivityRecord | `manager::get_delegation_activity_page`, `external\get_activity_list` |
| RN-014 | Una delegación caducada se puede crear otra vez: la nueva conserva sus permisos de sesión y la anterior se queda en el historial como caducada. | Delegation, SessionPermission | `manager::create_delegations` |
| RN-015 | Desde una sesión delegada no se puede gestionar nada. | DelegatedSession | `permission::require_not_delegated` |
| RN-016 | Levantar una restricción del sitio para una delegación exige una segunda confirmación. | SessionPermission | `external\list_service::require_weakening_confirmed` |
| RN-017 | Eliminar una cuenta revoca sus delegaciones y no notifica a nadie. | Delegation | `observer::user_deleted` |

## Ciclos de vida

Diagrama de estados de una delegación: [entity-states](./entity-states/entity-states.svg).

![Ciclo de vida de una delegación](./entity-states/entity-states.svg)
