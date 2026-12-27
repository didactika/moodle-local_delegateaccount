---
title: Cuentas delegadas
summary: Permite que personas elegidas accedan como otras cuentas, solo cuando y durante el tiempo que se permita.
order: 1
---

Delegar cuenta (`local_delegateaccount`) es un plugin local de Moodle que da a personas concretas acceso a cuentas concretas. Un gestor o un administrador decide quién puede actuar como quién y durante qué periodo. La persona abre entonces la cuenta desde su menú de usuario mediante la función **Entrar como** de Moodle, y todo lo que hace queda registrado en el registro del sitio con ambos nombres.

![La página Cuentas delegadas con los usuarios autorizados, las cuentas que usa cada uno y el próximo cambio](asset:es/manage-accounts.png)

> [!IMPORTANT]
> Solo los administradores del sitio pueden usar cuentas delegadas hasta que se dé el permiso a otras personas. Consulte [Dar permiso a las personas](page:getting-started/give-permission).

## Para quién es

- Los **gestores** crean, editan, revocan y revisan delegaciones.
- Los **administradores** instalan el plugin, dan permisos y ajustan sus límites, notificaciones y permisos de sesión.
- Los **profesores y demás usuarios autorizados** abren las cuentas que les han delegado, por ejemplo para sustituir a un colega.
- Los **desarrolladores** conectan otros sistemas mediante el servicio web o cambian las pantallas.

## Qué hace

- Delegaciones con fecha de inicio, fecha de fin opcional y revocación explícita, con historial.
- Varios usuarios autorizados y varias cuentas a la vez, y edición y revocación en bloque.
- Permisos de sesión que permiten, previenen o prohíben capacidades mientras alguien trabaja mediante una delegación.
- Un informe de la actividad registrada a través de cada delegación.
- Límites del sitio, notificaciones opcionales en el idioma de cada destinatario, dos tours para usuario, eventos y un servicio web restringido.

## Versiones de Moodle

Moodle 4.5 a 5.3. Consulte [Compatibilidad](page:reference/compatibility).

## Por dónde empezar

1. [Instale el plugin](page:getting-started/installation).
2. [Dé permiso a las personas](page:getting-started/give-permission).
3. [Cree su primera delegación](page:getting-started/first-delegation).
