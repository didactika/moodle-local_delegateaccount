---
title: Crear delegaciones
summary: Elija quién puede abrir qué cuentas, y cuándo, para varias personas y cuentas a la vez.
order: 30
---

## Quién y qué se necesita

Un gestor, o alguien con `local/delegateaccount:create`, y al menos un [usuario autorizado](page:getting-started/give-permission).

## Pasos

1. Vaya a **Administración del sitio > Usuarios > Cuentas > Cuentas delegadas**.
2. Seleccione **Crear delegaciones** (2), o el icono de añadir (3) en la fila de un usuario autorizado (1).

![La página de gestión: pestaña Usuarios autorizados (1), Crear delegaciones (2) e icono de añadir (3)](asset:es/manage-accounts.png)

3. Elija los **Usuarios autorizados** (1) y las **Cuentas delegadas** (2).
4. Fije el **Inicio del acceso** (3).
5. Si quiere, seleccione **Habilitar** en **Fin del acceso** (4) y fije la fecha.
6. Cuando el sitio lo permita, elija en **Notificar a los usuarios afectados** (5) si se avisa.
7. Seleccione **Guardar cambios** (6).

![El diálogo Crear delegaciones con usuarios (1), cuentas (2), inicio (3), fin (4), aviso (5) y Guardar (6)](asset:es/create-delegation.png)

## Resultado

Existe una delegación por cada par de usuario autorizado y cuenta. Un par que ya tiene una delegación vigente se deja como está, así que repetir la acción es seguro.

El selector de cuentas solo ofrece cuentas activas. Excluye al propio usuario autorizado, las cuentas para las que ya tiene una delegación vigente, la cuenta de invitado y los administradores del sitio protegidos. Una delegación caducada se puede volver a crear: un registro nuevo la sustituye y conserva sus permisos de sesión.

Se aplican los límites del sitio, como el máximo de delegaciones por persona. Consulte [Ajustar los límites](page:guides/administrators/set-delegation-limits).
