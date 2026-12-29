---
title: Ajustes
summary: "Todos los ajustes del plugin: límites de delegación, menú de usuario, notificaciones y mensajes."
order: 80
---

**Administración del sitio > Extensiones > Extensiones locales > Configuración de cuentas delegadas** tiene cuatro pestañas: **Delegaciones**, **Notificaciones**, **Mensajes** y **Permisos de sesión**. Todos los ajustes pertenecen a `local_delegateaccount`. La tarea programada **Eliminar las delegaciones terminadas antiguas** (`\local_delegateaccount\task\purge_history`) se ejecuta cada día.

## Delegaciones

| Ajuste | Nombre | Por defecto | Descripción |
|---|---|---|---|
| Máximo de cuentas delegadas por usuario | `maxdelegationsperuser` | 10 | Delegaciones vigentes o programadas que puede tener un usuario autorizado. `0` significa sin límite |
| Permitir delegaciones sin fecha de fin | `allowopenended` | Sí | Si se desactiva, toda delegación necesita fecha de fin |
| Duración máxima de la delegación | `maximumdurationdays` | 0 | Duración máxima en días. Solo se muestra y se aplica si no se permiten delegaciones sin fin. `0` significa sin límite |
| Proteger las cuentas de administrador del sitio | `protectprivilegedtargets` | Sí | Los administradores no se pueden delegar, y una delegación deja de funcionar si su cuenta pasa a serlo |
| Máximo de registros por acción masiva | `maxbulkoperations` | 100 | Delegaciones que una acción masiva puede crear, editar o revocar. `0` significa sin límite |
| Cuentas delegadas mostradas en el menú de usuario | `usermenulimit` | 10 | Cuentas que se listan antes de **Ver todas las cuentas delegadas**. `0` las muestra todas |
| Días que se conservan las delegaciones terminadas | `historyretentiondays` | 0 | Las delegaciones caducadas o revocadas hace más de este número de días se eliminan. `0` las conserva siempre |

La antigüedad se cuenta desde la revocación o, si no se revocó, desde la fecha de fin. La tarea diaria elimina cada delegación antigua con sus permisos de sesión: deja de aparecer en las listas y en sus recuentos, su actividad ya no se puede abrir, los enlaces a ella en los registros dejan de funcionar y las exportaciones de datos no la incluyen. Los eventos de los registros se conservan según indique la configuración de registros del sitio. Las delegaciones vigentes y programadas no se eliminan nunca. Una nueva delegación para las mismas dos cuentas ya no toma los permisos de una caducada que se haya eliminado.

## Notificaciones

| Ajuste | Nombre | Por defecto | Descripción |
|---|---|---|---|
| Política de notificación | `notificationpolicy` | Permitir que elija quien crea la delegación | O **Notificar siempre**, o **No notificar nunca**, que no envía nada y oculta los demás ajustes de notificaciones y mensajes |
| Destinatarios de la notificación | `notificationrecipients` | Ambos usuarios | El usuario autorizado, la cuenta delegada o ambos |
| Notificar cuando se revoque una delegación | `notifyonrevocation` | Sí | Avisar también al revocar |
| Enviar una notificación de prueba | `testnotification` | - | Enlace a la página de prueba |

## Mensajes

| Ajuste | Nombre | Por defecto | Descripción |
|---|---|---|---|
| Mensaje | `messagevariant` | - | Elige cuál de los cuatro mensajes muestra la página. No se guarda |
| Idioma | `messagelanguage` | - | Elige el idioma del mensaje mostrado. No se guarda |
| Marcadores | `messageplaceholders` | - | Lista de marcadores, en la propia página |
| Asunto | `notificationsubject_<action>_<audience>_<language>` | Vacío | Texto sin formato. Vacío usa el asunto predeterminado |
| Mensaje | `notificationtemplate_<action>_<audience>_<language>` | Vacío | HTML. Vacío usa el mensaje predeterminado |

`<action>` es `granted` o `revoked`, y `<audience>` es `authorised` o `target`, para cada idioma instalado. Los marcadores son `{$a->recipient}`, `{$a->recipientfirstname}`, `{$a->authoriseduser}`, `{$a->delegateduser}`, `{$a->actor}`, `{$a->timestart}`, `{$a->timeend}`, `{$a->sitefullname}`, `{$a->siteurl}`, `{$a->accountsurl}`, `{$a->supportname}` y `{$a->supportemail}`.

## Permisos de sesión

Las capacidades de todas las sesiones delegadas. Consulta [Restringir todas las sesiones delegadas](page:guides/administrators/restrict-delegated-sessions).
