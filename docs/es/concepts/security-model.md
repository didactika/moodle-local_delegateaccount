---
title: Modelo de seguridad
summary: Lo que el plugin nunca hace, qué protege el sitio y en quién confiar.
order: 22
---

## Lo que el plugin nunca hace

- Nunca guarda contraseñas ni crea cuentas.
- Nunca abre una cuenta por sí mismo: solo decide si se puede usar **Entrar como** de Moodle.
- Nunca deja que una sesión delegada abra otra cuenta delegada: antes hay que cerrar sesión.
- Nunca deja que una sesión delegada gestione delegaciones o permisos de sesión.

## Qué protege el sitio

- **Los administradores están protegidos.** Mientras **Proteger las cuentas de administrador del sitio** está activado, no se pueden delegar, y una delegación deja de funcionar si su cuenta pasa a ser administradora.
- **Todo queda registrado.** Los eventos están en el registro del sitio con ambos nombres, y cada delegación conserva quién la creó, cambió y revocó.
- **Límites que usted fija.** Delegaciones por persona, duración máxima, fecha de fin obligatoria o no y registros por acción masiva.
- **El acceso se vuelve a comprobar.** El permiso y la delegación se comprueban en cada página, así que la revocación es inmediata.

## En quién confiar

> [!CAUTION]
> Quien puede crear delegaciones decide quién puede entrar como quién. Dé `local/delegateaccount:create` y `local/delegateaccount:manage` solo a personas a las que confiaría el **Entrar como** de Moodle.

> [!CAUTION]
> Con **Proteger las cuentas de administrador del sitio** desactivado, un usuario autorizado con una delegación a un administrador puede entrar como ese administrador y tomar el control total del sitio.

Los [permisos de sesión](page:concepts/session-permissions) reducen lo que puede hacer una sesión, y [Permisos](page:reference/permissions) indica quién puede gestionar cada parte.
