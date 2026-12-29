---
title: Configurar las notificaciones
summary: Avisa a las personas implicadas cuando se concede o se revoca el acceso, en su idioma.
order: 43
---

## Quién y qué se necesita

Un administrador del sitio.

## Elegir cuándo y a quién avisar

1. Ve a **Administración del sitio > Extensiones > Extensiones locales > Configuración de cuentas delegadas**.
2. Selecciona la pestaña **Notificaciones**.
3. Elige la **Política de notificación** (1).
4. Elige los **Destinatarios de la notificación** (2).
5. Marca o desmarca **Notificar cuando se revoque una delegación** (3).
6. Selecciona **Guardar cambios**.

![Política de notificación (1), destinatarios (2), aviso al revocar (3) y notificación de prueba (4)](asset:es/settings-notifications.png)

## Escribir tus propios textos

1. Selecciona la pestaña **Mensajes**.
2. Elige el **Mensaje** (1) y el **Idioma** (2).
3. Escribe el **Asunto** (3) y el **Mensaje** (4). Un campo vacío usa el texto predeterminado.
4. Selecciona **Guardar cambios**.

![La pestaña Mensajes con los menús de mensaje (1) e idioma (2), el asunto (3) y el mensaje (4)](asset:es/settings-messages.png)

La página lista los marcadores que puedes usar, como `{$a->delegateduser}`. Cada destinatario recibe el mensaje en el idioma de su perfil, o en el del sitio si el suyo no está instalado.

## Enviarte una prueba

1. Guarda los cambios.
2. En la pestaña **Notificaciones**, selecciona **Enviar una notificación de prueba** (4 en la primera captura).
3. Elige el **Idioma** (1) y la **Notificación** (2).
4. Selecciona **Enviar una notificación de prueba** (3).

![El formulario de prueba con Idioma (1), Notificación (2) y Enviar una notificación de prueba (3)](asset:es/test-notification.png)

## Resultado

Recibes el mensaje dos veces, como lo recibiría cada uno de los dos destinatarios. Las notificaciones usan el proveedor **Notificaciones de cuentas delegadas**, enviadas por la web y por correo por defecto, y cada persona puede cambiarlo en sus preferencias de notificación. Los correos los envía el contacto de soporte del sitio, que se configura en **Administración del sitio > Servidor > Contacto de soporte**, y el mensaje predeterminado va firmado por él; si no hay ninguno, salen de la dirección de no respuesta con el nombre del sitio.
