---
id: DES
status: draft
origin: code
sourceOfTruth: code
---

# Diseño

## Arquitectura

Cuentas delegadas es un plugin local de Moodle con tres capas:

- **Puntos de entrada**: siete páginas, dieciocho servicios web, tres hooks, dos formularios en ventana, un observador de los cambios de roles y de las cuentas eliminadas, la clase de privacidad y una tarea programada.
- **Servicios**: `manager` tiene las reglas de las delegaciones, `session_capabilities` guarda y aplica los permisos de sesión, `notification_manager` envía los mensajes, `permission` dice quién puede hacer cada acción, `listing` lee las listas página a página y `environment` dice si las tablas están listas.
- **Persistencia**: tres tablas, los ajustes del plugin y una caché (`db/caches.php:27`).

Cada pantalla tiene un script en `amd/src` que llama a los servicios web y dibuja las plantillas del plugin. Lo que comparten las pantallas está en `amd/src/local`.

## Cómo se decide un acceso

1. La persona está activa y es administradora del sitio o tiene `local/delegateaccount:use`.
2. Su delegación vigente a la cuenta está activa.
3. La cuenta existe, no está suspendida, no es la de invitado y no es de un administrador protegido.

Las tres se leen juntas (`classes/manager.php:328`), al abrir la cuenta y en cada petición de la sesión (`classes/manager.php:472`).

## Cómo se aplican los permisos de sesión

1. Los permisos del sitio se unen con los de la delegación, que prevalecen (`classes/session_capabilities.php:96`).
2. **Permitir** y **Prohibir** van en un rol que existe solo en la sesión.
3. **Prevenir** va en una copia de cada rol de la cuenta, también en sus cursos (`classes/session_capabilities.php:422`).
4. En la siguiente petición se quita todo y se aplica de nuevo (`classes/session_capabilities.php:482`).

## Clases de diseño

![Paquetes](./class-diagram.svg)

### Delegaciones

![Delegaciones](./class-diagram-delegations.svg)

### Sesiones y permisos

![Sesiones y permisos](./class-diagram-sessions.svg)

## Componentes

![Componentes](./components/components.svg)

## Modelo de datos

![Modelo de datos](./data-model/data-model.svg)

## Despliegue

![Despliegue](./deployment/deployment.svg)

## Configuración del proyecto

[Lenguajes, framework, pruebas y ajustes](./project-configuration.md)

## Realizaciones de casos de uso

| ID | Caso de uso | Secuencia |
| --- | --- | --- |
| UC-001 | [Crear delegaciones](./use-cases/createDelegations/README.md) | [secuencia](./use-cases/createDelegations/sequence.svg) |
| UC-002 | [Abrir una cuenta delegada](./use-cases/openDelegatedAccount/README.md) | [secuencia](./use-cases/openDelegatedAccount/sequence.svg) |
| UC-003 | [Editar los permisos de sesión](./use-cases/editSessionPermissions/README.md) | [secuencia](./use-cases/editSessionPermissions/sequence.svg) |
| UC-004 | [Revocar delegaciones](./use-cases/revokeDelegations/README.md) | [secuencia](./use-cases/revokeDelegations/sequence.svg) |
| UC-005 | [Revisar la actividad de una delegación](./use-cases/reviewActivity/README.md) | [secuencia](./use-cases/reviewActivity/sequence.svg) |
| UC-006 | [Editar el periodo de delegaciones](./use-cases/editDelegations/README.md) | [secuencia](./use-cases/editDelegations/sequence.svg) |
| UC-007 | [Buscar personas y delegaciones](./use-cases/findDelegations/README.md) | [secuencia](./use-cases/findDelegations/sequence.svg) |
| UC-008 | [Abrir una delegación](./use-cases/openDelegation/README.md) | [secuencia](./use-cases/openDelegation/sequence.svg) |
| UC-009 | [Buscar mis cuentas delegadas](./use-cases/findAccounts/README.md) | [secuencia](./use-cases/findAccounts/sequence.svg) |
| UC-010 | [Verificar una sesión delegada](./use-cases/verifySession/README.md) | [secuencia](./use-cases/verifySession/sequence.svg) |
| UC-011 | [Cambiar los permisos de varias delegaciones](./use-cases/changePermissions/README.md) | [secuencia](./use-cases/changePermissions/sequence.svg) |
| UC-012 | [Notificar a las personas de una delegación](./use-cases/notifyPeople/README.md) | [secuencia](./use-cases/notifyPeople/sequence.svg) |
| UC-013 | [Enviar una notificación de prueba](./use-cases/testNotification/README.md) | [secuencia](./use-cases/testNotification/sequence.svg) |
| UC-014 | [Establecer los límites del sitio](./use-cases/setSiteLimits/README.md) | [secuencia](./use-cases/setSiteLimits/sequence.svg) |
| UC-015 | [Configurar las notificaciones](./use-cases/configureNotifications/README.md) | [secuencia](./use-cases/configureNotifications/sequence.svg) |
| UC-016 | [Sincronizar delegaciones con otro sistema](./use-cases/syncDelegations/README.md) | [secuencia](./use-cases/syncDelegations/sequence.svg) |
| UC-017 | [Exportar los datos de una persona](./use-cases/exportUserData/README.md) | [secuencia](./use-cases/exportUserData/sequence.svg) |
| UC-018 | [Eliminar los datos de una persona](./use-cases/deleteUserData/README.md) | [secuencia](./use-cases/deleteUserData/sequence.svg) |
| UC-019 | [Revocar las delegaciones de una cuenta eliminada](./use-cases/revokeDeletedAccount/README.md) | [secuencia](./use-cases/revokeDeletedAccount/sequence.svg) |
| UC-020 | [Eliminar las delegaciones terminadas antiguas](./use-cases/purgeHistory/README.md) | [secuencia](./use-cases/purgeHistory/sequence.svg) |
