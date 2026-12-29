---
title: Solución de problemas
summary: Qué comprobar cuando algo no funciona como se espera.
order: 70
---

| Síntoma | Causa | Solución |
|---|---|---|
| Una persona no aparece en **Usuarios autorizados** | No tiene `local/delegateaccount:use` en el contexto del sistema, o su cuenta está suspendida | [Dale el permiso](page:getting-started/give-permission) o restaura la cuenta |
| No se puede elegir una cuenta como destino | Está suspendida, es la de invitado, un administrador protegido o el propio usuario autorizado, o ya tiene una delegación vigente a ella | Edita la delegación existente o elige otra cuenta |
| Falta **Cuentas delegadas** en el menú de usuario | No hay delegación activa, falta el permiso, ya se está identificado como otra persona o hay una actualización del plugin pendiente | Revisa la delegación y su periodo, y completa la actualización |
| La página de acceso dice que la sesión delegada ha finalizado | La delegación se revocó o caducó, la persona perdió el permiso o la cuenta dejó de estar disponible | Accede con tu propia cuenta y revisa la delegación |
| Un gestor no puede cambiar delegaciones ni ajustes | La sesión es delegada y desde ella no se puede gestionar nada | Cierra sesión y usa tu propia cuenta |
| El informe de actividad está vacío | No se hizo nada con la delegación, no hay almacén de registro habilitado, o los eventos son anónimos y no puedes verlos | Revisa los almacenes de registro y el periodo |
| El sitio no carga tras cambiar los archivos del plugin | La actualización no está completa | Ejecuta `php admin/cli/upgrade.php`. Si una página sigue fallando, desactiva el hook que falla con `$CFG->hooks_callback_overrides` en `config.php`, como [explica Moodle](https://moodledev.io/docs/apis/core/hooks#overriding-callbacks), e informa del fallo |
| Nadie recibe notificaciones | La política es **No notificar nunca**, se eligió no enviar la notificación o los destinatarios las desactivaron en sus preferencias | Revisa los [ajustes de notificaciones](page:guides/administrators/set-up-notifications) |
