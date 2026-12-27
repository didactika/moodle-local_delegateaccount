---
title: Restringir todas las sesiones delegadas
summary: Decida qué capacidades pueden usar todas las sesiones delegadas.
order: 40
---

## Quién y qué se necesita

Un administrador del sitio (`moodle/site:config` y `local/delegateaccount:managepermissions`). Consulte [Permisos de sesión](page:concepts/session-permissions).

## Pasos

1. Vaya a **Administración del sitio > Extensiones > Extensiones locales > Configuración de cuentas delegadas**.
2. Seleccione la pestaña **Permisos de sesión**.
3. En el buscador (1), escriba parte del nombre de una capacidad, por ejemplo `changeownpassword`.
4. Seleccione **Prevenir** o **Prohibir** (2) en la capacidad.
5. Guarde los cambios en la barra del pie de la ventana.

![Los permisos de sesión del sitio con la búsqueda (1) y Prohibir en Cambiar la contraseña propia (2)](asset:es/site-session-permissions.png)

## Resultado

Todas las sesiones delegadas siguen el ajuste desde su página siguiente. Una delegación puede fijar su propio permiso por encima. Los accesos normales no se ven afectados.

Los menús **Todos los componentes** y **Permiso** reducen la lista, por ejemplo a las capacidades modificadas o a las que tienen riesgos.
