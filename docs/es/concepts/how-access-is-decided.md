---
title: Cómo se decide el acceso
summary: Las dos condiciones que deben cumplirse, la vida de una delegación y cuándo termina una sesión delegada.
order: 20
---

El plugin Cuentas delegadas no abre cuentas por sí mismo. Decide si se puede usar **Entrar como** de Moodle para un par de usuarios concreto en un momento concreto.

## Dos condiciones

- **La persona tiene el permiso.** Tiene `local/delegateaccount:use` en el contexto del sistema o es administradora del sitio.
- **Existe una delegación.** Hay una delegación activa de esa persona a esa cuenta.

## La vida de una delegación

El estado se calcula a partir de las fechas, no se guarda.

| Estado | Significado |
|---|---|
| Programada | Todavía no ha llegado la fecha de inicio |
| Activa | La cuenta se puede abrir ahora |
| Caducada | La fecha de fin ha pasado |
| Revocada | Alguien la ha terminado. Las delegaciones revocadas se conservan, salvo que el sitio [elimine las antiguas](page:reference/settings) |

Para volver a dar acceso cuando una delegación caduca, [créala de nuevo](page:guides/managers/create-delegations) o [edita su periodo](page:guides/managers/edit-delegation-period). La nueva delegación conserva los permisos de sesión de la que sustituye, y la antigua queda en el historial como caducada.

## Cuándo termina una sesión delegada

El acceso se comprueba al abrir la cuenta y en cada página mientras dura la sesión. Una delegación revocada termina sus sesiones abiertas de inmediato. Una sesión también termina en su página siguiente cuando:

- la delegación caduca;
- la persona pierde el permiso;
- la cuenta se suspende;
- la cuenta pasa a ser administradora del sitio mientras los administradores están protegidos.

La página de acceso indica entonces que la sesión delegada ha finalizado. Nada depende de cron.

Al borrar una cuenta se revocan sus delegaciones, tanto si era el usuario autorizado como la cuenta delegada, sin notificar a nadie.

## En qué cursos entra la sesión

Lo decide la cuenta delegada: el usuario autorizado entra en los cursos en los que puede entrar la cuenta, aunque no esté matriculado en ellos.
