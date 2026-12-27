---
title: Permisos de sesión
summary: Qué significan los cuatro permisos, cómo se combinan y qué no cambian.
order: 21
---

Una sesión abierta mediante una delegación se puede limitar, o ampliar, sin crear ningún rol. Para cada capacidad del sitio se elige uno de cuatro permisos.

## Los cuatro permisos

| Permiso | En la sesión |
|---|---|
| **No ajustado** | No cambia nada: la cuenta conserva lo que le otorgan sus roles. Todas las capacidades empiezan así |
| **Permitir** | La capacidad se concede en toda la sesión, salvo que un rol la prohíba |
| **Prevenir** | La capacidad se retira a todos los roles de la cuenta, en todo el sitio y también en los cursos y actividades donde un rol esté modificado |
| **Prohibir** | La capacidad se deniega en toda la sesión y nada puede volver a concederla |

> [!NOTE]
> La descripción de **Prevenir** en pantalla dice que las modificaciones de un rol en un curso o actividad siguen aplicándose. El plugin también la retira en ellos, como indica la tabla.

## Sitio y delegación

El ajuste de una delegación prevalece sobre el del sitio, y una delegación en **No ajustado** sigue al sitio. Así el sitio puede restringir todas las sesiones y una delegación concreta puede ser más estricta o más amplia.

## Lo que no cambian

- Solo se aplican a las sesiones abiertas mediante una delegación. No se crea ni se cambia ningún rol, y el titular de la cuenta conserva todos sus permisos cuando accede normalmente.
- Un cambio llega a las sesiones abiertas a partir de su página siguiente.
- Las cuentas de administrador del sitio tienen todas las capacidades, sea cual sea el ajuste. Es una razón más para mantenerlas protegidas.
- Algunas listas de Moodle, como **Mis cursos** o los participantes o calificadores de un curso, se construyen a partir de los roles de la cuenta y no tienen en cuenta estos permisos. Todo lo que la sesión abre o hace se comprueba siempre con ellos.

> [!WARNING]
> **Permitir** da una capacidad a una sesión aunque la cuenta no la tenga. Cambiar los permisos de sesión requiere `local/delegateaccount:managepermissions`, que ningún rol tiene por defecto, y solo los administradores del sitio pueden permitir una capacidad.

Para ajustarlos, consulte [Restringir todas las sesiones delegadas](page:guides/administrators/restrict-delegated-sessions) y [Ajustar los permisos de las delegaciones](page:guides/administrators/set-delegation-permissions).
