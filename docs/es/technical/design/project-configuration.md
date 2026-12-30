---
id: CFG
status: draft
origin: code
sourceOfTruth: code
---

# Configuración del proyecto

| Elemento de configuración | Valor |
| --- | --- |
| Lenguaje | PHP 8.1 o posterior, JavaScript, SCSS |
| Framework | Moodle 4.5 a 5.2 (`version.php:31`) |
| Persistencia | Base de datos de Moodle, tablas en `db/install.xml:2` |
| Pruebas | PHPUnit, Behat |
| Construcción | Grunt de Moodle para los scripts, y `tools/build-styles.mjs` para los estilos |
| Integración continua | `.github/workflows/ci.yml` |

## Ajustes del sitio

Están en `settings.php:30` y se describen en [Ajustes](page:reference/settings).

## Variables de entorno

Ninguna: el plugin solo lee la configuración de Moodle.
