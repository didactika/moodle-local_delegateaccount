---
title: Privacidad
summary: Qué guarda el plugin, cuándo se borra y qué sale del sitio.
order: 82
---

## Datos guardados

| Dato | Para qué | Cuándo se borra |
|---|---|---|
| Usuario autorizado, cuenta delegada, periodo y opción de aviso | Decidir el acceso | Al borrar los datos del usuario autorizado o de la cuenta, o cuando vence el plazo de conservación de las delegaciones terminadas |
| Quién creó, cambió o revocó una delegación, y cuándo | Historial | La identidad de la persona se quita al borrar sus datos |
| Cuándo se usó la delegación por última vez | Mostrarlo en las listas | Con la delegación |
| Cuándo se envió la última notificación de la delegación | Constancia del último aviso | Con la delegación |
| Permisos de sesión y quién cambió cada uno por última vez | Aplicarlos | Con la delegación, o al desinstalar los del sitio. La identidad de quien los cambió se quita al borrar sus datos |
| Identificador de cada sesión delegada abierta | Terminarla al revocar la delegación | Al terminar la sesión |

Con el ajuste [**Días que se conservan las delegaciones terminadas**](page:reference/settings), una delegación caducada o revocada se elimina pasado ese plazo, con todos los datos de esta tabla. Por defecto se conservan siempre.

El plugin implementa la API de privacidad: estos datos se pueden exportar y borrar a petición. La exportación de una persona contiene:

- las delegaciones en las que participa, o que creó, cambió o revocó, cada una con su número;
- los permisos de sesión de las delegaciones en las que participa, sin decir quién los puso, y los que cambió;
- cuándo se registraron las sesiones abiertas de las delegaciones en las que participa, nunca los identificadores de esas sesiones.

## Actividad

El plugin no guarda actividad propia. El informe de actividad lee el registro del sitio, así que sigue su política de conservación de registros.

## Qué sale del sitio

No se envía nada a servicios externos. Las notificaciones se envían mediante la mensajería de Moodle.

## Copias de seguridad y desinstalación

Las delegaciones son datos del sitio y no forman parte de las copias de seguridad de los cursos. Al desinstalar el plugin se borran.
