---
title: Configurar las notificaciones
summary: Avise a las personas implicadas cuando se concede o se revoca el acceso, en su idioma.
order: 43
---

## Quién y qué se necesita

Un administrador del sitio.

## Elegir cuándo y a quién avisar

1. Vaya a **Administración del sitio > Extensiones > Extensiones locales > Configuración de cuentas delegadas**.
2. Seleccione la pestaña **Notificaciones**.
3. Elija la **Política de notificación** (1).
4. Elija los **Destinatarios de la notificación** (2).
5. Marque o desmarque **Notificar cuando se revoque una delegación** (3).
6. Seleccione **Guardar cambios**.

![Política de notificación (1), destinatarios (2), aviso al revocar (3) y notificación de prueba (4)](asset:es/settings-notifications.png)

## Escribir sus propios textos

1. Seleccione la pestaña **Mensajes**.
2. Elija el **Mensaje** (1) y el **Idioma** (2).
3. Escriba el **Asunto** (3) y el **Mensaje** (4). Un campo vacío usa el texto predeterminado.
4. Seleccione **Guardar cambios**.

![La pestaña Mensajes con los menús de mensaje (1) e idioma (2), el asunto (3) y el mensaje (4)](asset:es/settings-messages.png)

La página lista los marcadores que puede usar, como `{$a->delegateduser}`. Cada destinatario recibe el mensaje en el idioma de su perfil, o en el del sitio si el suyo no está instalado.

## Enviarse una prueba

1. Guarde los cambios.
2. En la pestaña **Notificaciones**, seleccione **Enviar una notificación de prueba** (4 en la primera captura).
3. Elija el **Idioma** (1) y la **Notificación** (2).
4. Seleccione **Enviar una notificación de prueba** (3).

![El formulario de prueba con Idioma (1), Notificación (2) y Enviar una notificación de prueba (3)](asset:es/test-notification.png)

## Resultado

Recibe el mensaje dos veces, como lo recibiría cada uno de los dos destinatarios. Las notificaciones usan el proveedor **Notificaciones de cuentas delegadas**, enviadas por la web y por correo por defecto, y cada persona puede cambiarlo en sus preferencias de notificación.
