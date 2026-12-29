---
id: CFG
status: draft
origin: code
sourceOfTruth: code
---

# Configuración del proyecto

| Elemento de configuración | Valor |
| --- | --- |
| Lenguaje | PHP 8.3 o posterior, TypeScript, SCSS |
| Framework | Moodle 5.3 (`version.php:31`) |
| Persistencia | Base de datos de Moodle, tablas en `db/install.xml:2` |
| Pruebas | PHPUnit, Behat |
| Construcción | La construcción de React de Moodle para las pantallas, y `tools/build-styles.mjs` para los estilos |
| Integración continua | `.github/workflows/ci.yml` |

## Ajustes del sitio

Están en `settings.php:30` y se describen en [Ajustes](page:reference/settings).

## Variables de entorno

Ninguna: el plugin solo lee la configuración de Moodle.
