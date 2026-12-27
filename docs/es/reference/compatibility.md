---
title: Compatibilidad
summary: Versiones de Moodle admitidas, rama y releases de cada una y cómo pasar de una a otra.
order: 84
---

| Moodle | Rama | Releases |
|---|---|---|
| 4.5 a 5.2 | `MOODLE_405_STABLE` | `X.Y.Z-m405` |
| 5.3 | `main` | `X.Y.Z-m503` |

La versión de PHP es la que requiera su Moodle.

## Pasar a Moodle 5.3

1. Actualice Moodle siguiendo sus notas de actualización.
2. Sustituya el plugin por una release `-m503` en `public/local/delegateaccount`.
3. Ejecute la actualización.

Sus delegaciones y ajustes se conservan.

Las pantallas de la línea 5.3 están hechas con React; las funciones son las mismas en ambas líneas.
