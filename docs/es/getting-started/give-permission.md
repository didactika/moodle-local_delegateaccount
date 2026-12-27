---
title: Dar permiso a las personas
summary: Cree el rol que permite usar delegaciones y asígnelo.
order: 11
---

El plugin añade la capacidad `local/delegateaccount:use` (**Entrar como una cuenta delegada**). Ningún rol la tiene por defecto, así que se concede mediante un rol propio. Las personas que la tienen son los **usuarios autorizados**: aquellas para las que se pueden crear delegaciones.

## Quién y qué se necesita

Un administrador del sitio, con el plugin [instalado](page:getting-started/installation).

## Crear el rol

1. Vaya a **Administración del sitio > Usuarios > Permisos > Definir roles**.
2. Seleccione **Añadir un nuevo rol** y después **Continuar**.
3. Escriba un **Nombre corto** (1), por ejemplo `delegateuser`.
4. Escriba un **Nombre completo personalizado** (2), por ejemplo `Usuario de cuentas delegadas`.
5. En **Tipos de contexto en que puede asignarse este rol**, seleccione **Sistema** (3).

![El formulario de rol nuevo con el nombre corto (1), el nombre completo (2) y el tipo de contexto Sistema (3)](asset:es/role-define.png)

6. En el **Filtro** de capacidades (1), escriba `delegateaccount:use`.
7. Seleccione **Permitir** (2) en **Entrar como una cuenta delegada**.
8. Seleccione **Crear este rol** (3).

![La lista de capacidades filtrada con el filtro (1), Permitir (2) y Crear este rol (3)](asset:es/role-capability.png)

## Asignar el rol

1. Vaya a **Administración del sitio > Usuarios > Permisos > Asignar roles de sistema**.
2. Seleccione el rol que ha creado.
3. En **Usuarios potenciales** (1), seleccione a las personas.
4. Seleccione **Añadir** (2).

![La página de asignación de roles de sistema con Usuarios potenciales (1) y el botón Añadir (2)](asset:es/role-assign.png)

## Resultado

Las personas aparecen en la pestaña **Usuarios autorizados** de la página de gestión. Mientras ningún rol conceda la capacidad, esa página explica estos pasos, con enlaces.

> [!WARNING]
> No conceda `local/delegateaccount:use` al rol **Usuario identificado**. Todos los usuarios pasarían a contar como autorizados.

Siguiente paso: [cree su primera delegación](page:getting-started/first-delegation).
