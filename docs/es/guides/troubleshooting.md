---
title: Solución de problemas
summary: Qué comprobar cuando algo no funciona como se espera.
order: 37
---

| Problema | Causa posible |
|---|---|
| Una persona no aparece en **Usuarios autorizados** | No tiene `local/delegateaccount:use` en el contexto del sistema, o su cuenta está suspendida |
| Una cuenta no se puede elegir como destino | Está suspendida, es la cuenta de invitado, es un administrador del sitio protegido o es el propio usuario autorizado, o ese usuario ya tiene una delegación activa o programada a ella. Edite esa delegación en su lugar |
| Falta **Cuentas delegadas** en el menú de usuario | La persona no tiene ninguna delegación activa, no tiene el permiso, o ya ha accedido como otra persona. El menú también espera mientras hay una actualización del plugin pendiente |
| La página de acceso dice que la sesión delegada ha terminado | La delegación se revocó o caducó, la persona perdió el permiso o la cuenta dejó de estar disponible mientras se usaba |
| No se pueden cambiar las delegaciones ni la configuración, aunque la cuenta sea de un gestor | La sesión es delegada, y desde ella no se puede gestionar nada. Cierre sesión y use su propia cuenta |
| El informe de actividad está vacío | Todavía no se ha hecho nada mediante esa delegación, no hay un almacén de registros SQL activado o los eventos son anónimos y usted no puede ver eventos anónimos |
| El sitio no carga después de actualizar los archivos del plugin | Termine la actualización desde el servidor con `php admin/cli/upgrade.php`. Si una página sigue fallando, desactive el hook que falla con `$CFG->hooks_callback_overrides` en `config.php`, como [explica Moodle](https://moodledev.io/docs/apis/core/hooks#overriding-callbacks), e informe del problema |
| Nadie recibe notificaciones | La política de notificaciones es **No notificar nunca**, se eligió **No enviar una notificación**, o los destinatarios desactivaron estas notificaciones en sus preferencias |
