---
id: DOM
status: draft
origin: code
sourceOfTruth: code
---

# Modelo de dominio

## Propósito

El **Entrar como** de Moodle permite que una persona abra cualquier cuenta que pueda ver, durante el tiempo que quiera. Cuentas delegadas lo reduce a parejas elegidas de personas, cada una con un periodo, y registra quién creó, cambió y revocó cada una. Este modelo nombra los conceptos que hay detrás. Las palabras están en el [glosario](./glossary.md).

## Jerarquía de entidades

La posición vertical de una entidad expresa su importancia para el objetivo del proyecto. No es herencia ni composición UML.

| Nivel | Significado | Entidades | Por qué están aquí |
| --- | --- | --- | --- |
| 1 | Núcleo: el proyecto no puede existir sin ellas | Delegación | El plugin existe para decidir si una persona puede abrir una cuenta ahora. |
| 2 | Estructurales: dependen directamente del núcleo | Usuario autorizado, Cuenta delegada, Permiso de sesión | Una delegación une dos cuentas y puede cambiar lo que la sesión puede hacer. |
| 3 | Detalle: cualifican o especializan el nivel 2 | Sesión delegada, Notificación | Suceden a causa de una delegación. |
| 4 | Apoyo: catálogos, auditoría, configuración | Límites del sitio, Registro de actividad | Acotan las delegaciones y muestran cómo se usan. |

## Diagramas

![Modelo de dominio](./domain-model.svg)

![Modelo de dominio simplificado](./domain-model-simple.svg)

## Diccionario de entidades

| Entidad | Nivel | Definición | Atributos clave | Atributos omitidos y motivo |
| --- | --- | --- | --- | --- |
| Delegación | 1 | El permiso de un usuario autorizado para abrir una cuenta, durante un periodo. | `realuserid`, `delegateduserid`, `timestart`, `timeend`, `timerevoked`, `notificationmode`, `timelastused` | Quién la creó, la cambió y la revocó: están en el [modelo de datos](../design/data-model/data-model.svg). |
| Usuario autorizado | 2 | Una persona que puede abrir cuentas delegadas: un administrador del sitio o alguien con `local/delegateaccount:use`. | usuario de Moodle, capacidad | No tiene tabla: es un usuario de Moodle. |
| Cuenta delegada | 2 | La cuenta que se abre: existe, está activa y, salvo que el sitio lo permita, no es de un administrador del sitio. | usuario de Moodle | No tiene tabla: es un usuario de Moodle. |
| Permiso de sesión | 2 | El permiso de una capacidad dentro de las sesiones delegadas: permitir, prevenir o prohibir. Es de una delegación o de todo el sitio. | `delegationid`, `capability`, `permission` | Quién lo cambió por última vez y cuándo. |
| Sesión delegada | 3 | Una sesión abierta con una delegación. | `delegationid`, `sid`, `timecreated` | Ninguno |
| Notificación | 3 | El mensaje que dice al usuario autorizado o a la cuenta delegada que se ha concedido o revocado un acceso. | acción, destinatario, idioma | El plugin no la guarda: lo hace Moodle. |
| Límites del sitio | 4 | Los ajustes que acotan las delegaciones del sitio. | `maxdelegationsperuser`, `allowopenended`, `maximumdurationdays`, `maxbulkoperations`, `protectprivilegedtargets`, `usermenulimit`, `historyretentiondays` | Son ajustes de Moodle, sin tabla. |
| Registro de actividad | 4 | Un evento del registro de Moodle hecho por el usuario autorizado en la cuenta delegada. | evento, componente, acción, fecha | No tiene tabla: es una fila del registro de Moodle. |

## Reglas de negocio

| ID | Regla | Entidades | Fuente |
| --- | --- | --- | --- |
| RN-001 | Una delegación está activa cuando no está revocada, ha llegado su inicio y no ha llegado su fin. | Delegación | `classes/manager.php:853` |
| RN-002 | Una pareja de personas tiene como máximo una delegación vigente; las demás quedan como historial. | Delegación | `db/install.xml:32` |
| RN-003 | El acceso se comprueba cada vez que se pide: la persona está activa y tiene el permiso, la delegación está activa y la cuenta está disponible. | Delegación, Usuario autorizado, Cuenta delegada | `classes/manager.php:328` |
| RN-004 | La cuenta de un administrador del sitio no se puede delegar ni abrir mientras el sitio las protege. | Cuenta delegada, Límites del sitio | `classes/manager.php:507` |
| RN-005 | Una persona nunca tiene más cuentas vigentes de las que permite el sitio, y una acción nunca cambia más delegaciones de las que permite el sitio. | Delegación, Límites del sitio | `classes/manager.php:1494`, `classes/manager.php:1543` |
| RN-006 | Una sesión delegada que ya no se permite termina en su siguiente petición. | Sesión delegada | `classes/manager.php:472` |
| RN-007 | Los permisos de sesión se aplican a las sesiones abiertas desde su página siguiente, en cada petición. | Permiso de sesión, Sesión delegada | `classes/session_capabilities.php:357` |
| RN-010 | Una delegación revocada queda como historial y no se vuelve a usar; la misma pareja se puede delegar de nuevo. | Delegación | `classes/manager.php:641` |
| RN-011 | Revocar termina de inmediato las sesiones abiertas con la delegación. | Sesión delegada | `classes/manager.php:438` |
| RN-012 | La actividad de una delegación va de su inicio al fin o a la revocación, lo que ocurra antes. | Registro de actividad, Delegación | `classes/manager.php:1220`, `classes/manager.php:883` |
| RN-013 | La actividad se busca por palabras, cada una en el componente, la acción o el nombre del evento, y por días en la zona horaria de quien mira. | Registro de actividad | `classes/manager.php:1256`, `classes/external/get_activity_list.php:117` |
| RN-014 | Una delegación caducada se puede crear de nuevo: la nueva recibe sus permisos de sesión y la antigua queda como historial. | Delegación, Permiso de sesión | `classes/manager.php:1174` |
| RN-015 | Desde una sesión delegada no se gestiona nada. | Sesión delegada | `classes/permission.php:99` |
| RN-016 | Dejar una delegación menos restringida que el sitio necesita una segunda confirmación. | Permiso de sesión | `classes/external/list_service.php:211` |
| RN-017 | Eliminar una cuenta revoca sus delegaciones y no notifica a nadie. | Delegación | `classes/observer.php:43` |
| RN-018 | Solo un administrador del sitio pone un permiso de sesión en **Permitir**. | Permiso de sesión | `classes/external/list_service.php:188` |
| RN-019 | El permiso de una delegación prevalece sobre el del sitio para la misma capacidad. | Permiso de sesión, Delegación | `classes/session_capabilities.php:96` |
| RN-020 | El periodo de una delegación caducada se puede cambiar mientras nada la haya reemplazado; el de una revocada no. | Delegación | `classes/manager.php:800` |
| RN-021 | La política del sitio decide antes que la elección de una delegación, y una revocación se notifica solo cuando el sitio lo indica. | Notificación, Delegación | `classes/manager.php:1400`, `classes/notification_manager.php:250` |
| RN-022 | Un periodo termina después de empezar. No tiene fin solo donde el sitio lo permite, y la duración máxima se aplica donde no. | Delegación, Límites del sitio | `classes/manager.php:1323` |
| RN-023 | `local/delegateaccount:manage` da todas las acciones de gestión salvo las que un rol niega a la persona, y nunca los permisos de sesión. | Usuario autorizado, Permiso de sesión | `classes/permission.php:60` |
| RN-024 | Los datos de una persona están solo en la exportación de esa persona, y al eliminarlos se quitan sus delegaciones y su nombre de las demás. | Delegación, Permiso de sesión | `classes/privacy/provider.php:351` |
| RN-025 | A nadie se le delega su propia cuenta. | Delegación, Usuario autorizado | `classes/manager.php:519` |
| RN-026 | Durante una sesión delegada, la persona entra en los cursos en los que puede entrar la cuenta, aunque no pudiera con la suya. | Sesión delegada, Usuario autorizado | `classes/session_capabilities.php:396` |
| RN-027 | El último uso de una delegación se registra como máximo una vez por minuto, y un script de una página no cuenta. | Delegación, Sesión delegada | `classes/manager.php:394`, `classes/hook/after_config.php:39` |
| RN-028 | Una delegación caducada o revocada hace más días de los que el sitio la conserva se elimina, con sus permisos de sesión; con 0 se conserva siempre. Una vigente o programada no se elimina nunca. | Delegación, Límites del sitio | `classes/manager.php:726` |

## Ciclos de vida

![Ciclo de vida de una delegación](./entity-states/entity-states.svg)
