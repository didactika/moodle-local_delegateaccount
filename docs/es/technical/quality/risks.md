---
id: RSK
status: draft
origin: code
sourceOfTruth: code
---

# Riesgos

Exposición: alta, media o baja. Arquitectura: sí cuando el riesgo puede cambiar la estructura del plugin.

| ID | Riesgo | Exposición | Arquitectura | Mitigación | Casos de uso |
| --- | --- | --- | --- | --- | --- |
| R-001 | Alguien abre una cuenta con un acceso que ha terminado. | alta | sí | El acceso se comprueba al empezar y en cada petición, y una revocación termina las sesiones abiertas. | openDelegatedAccount, verifySession, revokeDelegations |
| R-002 | Una delegación se usa para convertirse en administrador. | alta | sí | Las cuentas de los administradores están protegidas de forma predeterminada, y solo un administrador puede añadir permisos a una sesión. | createDelegations, editSessionPermissions, changePermissions, setSiteLimits |
| R-003 | Moodle cambia cómo guarda los permisos de una sesión. | alta | sí | Una sola clase los aplica, con pruebas automáticas en todas las versiones admitidas. | verifySession, editSessionPermissions |
| R-004 | El plugin detiene las páginas del sitio durante una actualización. | alta | sí | Los hooks esperan a las tablas, y un fallo nunca llega a la página. | verifySession, findAccounts |
| R-005 | Una acción masiva da un acceso a las personas equivocadas. | media | no | El sitio limita su tamaño, cada revocación pide confirmación y el historial dice quién lo hizo. | createDelegations, editDelegations, revokeDelegations |
| R-006 | Las dos líneas del plugin dejan de comportarse igual. | media | no | Las dos comparten los servicios y sus pruebas; solo difieren las pantallas. | findDelegations, editSessionPermissions |
