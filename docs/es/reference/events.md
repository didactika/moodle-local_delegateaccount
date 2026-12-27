---
title: Eventos
summary: Los eventos que lanza el plugin, para que otros plugins y el registro sigan cada cambio.
order: 85
---

Cada cambio lanza un evento de Moodle, escrito por quien hizo el cambio.

| Evento | Clase | Tipo | Cuándo |
|---|---|---|---|
| Delegación de cuenta creada | `\local_delegateaccount\event\delegation_created` | Creación | Se crea una delegación. El usuario relacionado es el usuario autorizado y `other['delegateduserid']` es la cuenta delegada |
| Delegación de cuenta actualizada | `\local_delegateaccount\event\delegation_updated` | Actualización | Cambia el periodo o la opción de aviso |
| Delegación de cuenta revocada | `\local_delegateaccount\event\delegation_revoked` | Borrado | Se revoca una delegación, también al borrar una cuenta |
| Permisos de sesión modificados | `\local_delegateaccount\event\session_permissions_updated` | Actualización | Cambian las modificaciones de permisos del sitio, de una delegación o de muchas |

Los eventos de lo que una persona hace dentro de una cuenta delegada son los habituales de Moodle. También llevan al usuario real, que es lo que lee el [informe de actividad](page:guides/managers/review-activity).
