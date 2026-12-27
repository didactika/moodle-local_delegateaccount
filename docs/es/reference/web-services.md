---
title: Servicios web
summary: Las funciones del servicio web, la capacidad que necesita cada una, sus límites y ejemplos.
order: 83
---

El plugin registra el servicio **Delegated account management** (`local_delegateaccount_management`). Está deshabilitado por defecto, restringido a usuarios autorizados y no permite subir ni descargar archivos. Para habilitarlo, consulte [Conectar una integración](page:guides/developers/connect-an-integration).

## Funciones para integraciones

| Función | Capacidad | Parámetros | Para qué |
|---|---|---|---|
| `local_delegateaccount_get_delegations` | `view` | `page`, `perpage`, `status`, `search` | Leer una página de delegaciones |
| `local_delegateaccount_get_user_delegations` | `view` | `realuserid`, `page`, `perpage`, `status`, `search` | Leer el historial de un usuario autorizado |
| `local_delegateaccount_get_real_users_for_delegated_accounts` | `view` | `delegateduserids`, `page`, `perpage` | Quién está activo en esas cuentas, con `outcome` `delegated` o `notdelegated` |
| `local_delegateaccount_create_delegation` | `create` | `realuserid`, `delegateduserid`, `timestart`, `timeend`, `notificationmode` | Crear una delegación |
| `local_delegateaccount_create_delegations` | `create` | `realuserids`, `delegateduserids`, `timestart`, `timeend`, `notificationmode` | Crear todos los pares |
| `local_delegateaccount_update_delegations` | `update` | `delegationids`, `realuserid`, `timestart`, `timeend`, `notificationmode` | Cambiar el periodo y la opción de aviso |
| `local_delegateaccount_revoke_delegations` | `revoke` | `delegationids`, `confirm` | Revocar. `confirm` debe ser `1` |
| `local_delegateaccount_get_delegation_activity` | `viewactivity` | `delegationid`, `page`, `perpage`, `timefrom`, `timeuntil`, `component`, `action` | Leer el registro del periodo de una delegación |
| `local_delegateaccount_get_session_permissions` | `view` (`moodle/site:config` para el sitio) | `delegationid` (0 para el sitio) | Leer las modificaciones de permisos |
| `local_delegateaccount_save_session_permissions` | `managepermissions` (y `moodle/site:config` para el sitio) | `delegationid`, `changes`, `confirmweaken` | Cambiar modificaciones; `permission` 0 quita una |
| `local_delegateaccount_update_session_permissions` | `managepermissions` | `selection`, `changes` o `copyfrom`, `replace`, `confirmweaken` | Cambiar o copiar las modificaciones de muchas delegaciones |

Las capacidades se escriben sin el prefijo `local/delegateaccount:`.

## Funciones de las páginas

Las páginas también llaman a `local_delegateaccount_get_user_list`, `local_delegateaccount_get_delegation_list`, `local_delegateaccount_get_delegation_ids`, `local_delegateaccount_get_activity_list`, `local_delegateaccount_get_my_accounts`, `local_delegateaccount_get_delegated_account_options` y `local_delegateaccount_get_authorised_user_options`. Devuelven lo que dibujan las pantallas y pueden cambiar con ellas. Las integraciones deben usar las funciones de arriba.

## Reglas y límites

- Las páginas empiezan en 0 y tienen de 1 a 100 registros.
- `status` admite `scheduled`, `active`, `expired` o `revoked`.
- Crear es idempotente: un par vigente devuelve `unchanged` y uno caducado se puede volver a crear. Una cuenta que no se puede delegar hace fallar toda la llamada.
- Los límites **Máximo de registros por acción masiva** y **Máximo de cuentas delegadas por usuario** se comprueban antes de crear nada.
- Una modificación admite `1` (Permitir), `-1` (Prevenir) o `-1000` (Prohibir). Solo los administradores del sitio pueden usar Permitir.
- Levantar una restricción del sitio requiere `confirmweaken=1`.
- Las llamadas desde una sesión delegada fallan.
- La actividad no sale del periodo de la delegación.

## Opción de notificación

`notificationmode` admite `always`, `never` o `site` (por defecto). El valor guardado es `always` o `never`, y la **Política de notificación** del sitio tiene la última palabra: con **Notificar siempre** se envía todo y con **No notificar nunca** no se envía nada. Con la política que deja elegir a quien crea, `site` significa notificar.

## Ejemplos

Los identificadores son inventados. Sustituya `https://moodle.example` y guarde la ficha en un almacén de secretos.

```text
POST https://moodle.example/webservice/rest/server.php
wstoken=<SECRET>&moodlewsrestformat=json
&wsfunction=local_delegateaccount_create_delegations
&realuserids[0]=120&realuserids[1]=121
&delegateduserids[0]=450&delegateduserids[1]=451
&timestart=1787356800&timeend=1787961600&notificationmode=never
```

```text
POST https://moodle.example/webservice/rest/server.php
wstoken=<SECRET>&moodlewsrestformat=json
&wsfunction=local_delegateaccount_revoke_delegations
&delegationids[0]=81&delegationids[1]=82&confirm=1
```
