---
title: Permisos
summary: Todas las capacidades del plugin, quién las tiene por defecto y qué permiten.
order: 81
---

Todas las capacidades se aplican en el contexto del sistema.

| Capacidad | Roles por defecto | Permite |
|---|---|---|
| `local/delegateaccount:use` | Ninguno | Abrir las cuentas delegadas a uno mismo |
| `local/delegateaccount:view` | Gestor | Ver las delegaciones y las páginas de gestión |
| `local/delegateaccount:create` | Gestor | Crear delegaciones |
| `local/delegateaccount:update` | Gestor | Cambiar el periodo y la opción de aviso de las delegaciones |
| `local/delegateaccount:revoke` | Gestor | Revocar delegaciones |
| `local/delegateaccount:viewactivity` | Gestor | Abrir el informe de actividad |
| `local/delegateaccount:manage` | Gestor | Todo lo anterior salvo `use`. Poner una capacidad concreta en Prevenir o Prohibir sigue denegando esa acción |
| `local/delegateaccount:managepermissions` | Ninguno | Cambiar los permisos de sesión de las delegaciones, y los del sitio con `moodle/site:config` |

Los administradores del sitio tienen todas las capacidades. Desde una sesión delegada no se puede gestionar nada.

> [!WARNING]
> Quien puede crear delegaciones decide quién puede entrar como quién. Da `create` y `manage` solo a personas a las que confiarías el **Entrar como** de Moodle.
