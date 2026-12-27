---
title: Conectar una integración
summary: Habilite el servicio web y cree una ficha para un sistema que gestione delegaciones.
order: 61
---

## Quién y qué se necesita

Un administrador del sitio y un usuario dedicado a la integración con solo las capacidades que necesite: `local/delegateaccount:view`, `create`, `update`, `revoke` o `viewactivity`, además de `webservice/rest:use`.

## Pasos

1. En **Administración del sitio > General > Opciones avanzadas**, habilite los servicios web.
2. En **Administración del sitio > Servidor > Servicios Web > Administrar protocolos**, habilite REST.
3. Vaya a **Administración del sitio > Servidor > Servicios Web > Servicios externos**.
4. En la fila **Delegated account management**, seleccione **Editar** (2) y habilite el servicio.
5. En la misma fila, seleccione **Usuarios autorizados** (1) y añada el usuario de la integración.
6. En **Administrar fichas (tokens)**, cree una ficha para ese usuario y ese servicio.
7. Envíe la primera petición.

![La página de servicios externos con el servicio del plugin, Usuarios autorizados (1) y Editar (2)](asset:es/external-service.png)

El nombre del servicio aparece en inglés.

```text
GET https://moodle.example/webservice/rest/server.php
?wstoken=<SECRET>&moodlewsrestformat=json
&wsfunction=local_delegateaccount_get_delegations&status=active&page=0&perpage=25
```

## Resultado

La llamada devuelve el total y las delegaciones de la página. Guarde la ficha en un almacén de secretos y no registre nunca las direcciones que la contengan. Las funciones y sus parámetros están en la [referencia de servicios web](page:reference/web-services).
