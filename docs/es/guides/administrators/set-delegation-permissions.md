---
title: Ajustar los permisos de las delegaciones
summary: Permite, previene o prohíbe capacidades en una o varias delegaciones.
order: 41
---

## Quién y qué se necesita

Alguien con `local/delegateaccount:managepermissions`, que ningún rol tiene por defecto, y `local/delegateaccount:view`. Los administradores del sitio tienen ambas. Solo un administrador del sitio puede elegir **Permitir**.

## Una delegación

1. Abre la delegación y selecciona la pestaña **Permisos de sesión** (1).
2. Busca la capacidad (2).
3. Selecciona el permiso, por ejemplo **Prohibir** (3).
4. Guarda los cambios en la barra del pie de la ventana.

![Una delegación con la pestaña Permisos de sesión (1), la búsqueda (2) y Prohibir en editar el perfil (3)](asset:es/delegation-permissions.png)

**Copiar de otra delegación** carga los permisos de otra delegación para revisarlos antes de guardar.

Si un cambio deja una delegación menos restringida que el sitio, la página te pide confirmar que levantas la restricción.

## Varias delegaciones

1. Marca las filas de las delegaciones y elige **Permisos de sesión** en la barra.
2. Busca una capacidad (1) y selecciona **Añadir**.
3. Elige el permiso, o **Quitar la modificación** (2).
4. Selecciona el botón **Aplicar a** (3).

![El diálogo de 2 delegaciones con la búsqueda (1), Prohibir (2) y Aplicar a 2 delegaciones (3)](asset:es/bulk-permissions.png)

**Copiar de una delegación** añade los permisos de una delegación a las demás, o sustituye los suyos.

## Resultado

Las sesiones abiertas mediante esas delegaciones siguen los nuevos permisos desde su página siguiente.
