---
title: Revisar lo que se hizo mediante una delegación
summary: Cada evento registrado mientras se usaba una cuenta mediante una delegación.
order: 34
---

## Quién y qué se necesita

Un gestor, o alguien con `local/delegateaccount:viewactivity`, y un almacén de registro estándar habilitado en el sitio.

## Pasos

1. Busque la delegación ([cómo](page:guides/managers/find-delegations)).
2. Seleccione el icono de actividad de la fila, o **Ver la actividad delegada** en la página de la delegación.
3. Escriba en **Buscar eventos** (1) para reducir la lista.
4. Abra **Fecha** (2) para limitarla a un periodo.

![El informe de actividad con la búsqueda (1) y el menú Fecha (2), con hora, evento, lugar, usuario afectado e IP](asset:es/review-activity.png)

## Resultado

El informe lista solo los eventos del periodo de esa delegación, con la hora, el evento, dónde ocurrió, el usuario afectado y la dirección IP. **Fecha** ofrece hoy, los últimos siete días, el mes actual, los últimos treinta días o dos fechas a su elección.

El plugin no guarda actividad propia: el informe lee el registro del sitio, así que sigue su política de conservación de registros. Si está vacío, consulte [Solución de problemas](page:guides/troubleshooting).
