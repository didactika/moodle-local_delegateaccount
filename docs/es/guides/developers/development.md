---
title: Desarrollo
summary: Cómo se construyen las pantallas de la línea de Moodle 4.5 a 5.2, y cómo reconstruirlas y personalizarlas.
order: 60
---

Las pantallas de esta línea son plantillas Mustache manejadas por módulos AMD. El plugin va en `local/delegateaccount` en Moodle 4.5 y 5.0 y en `public/local/delegateaccount` desde 5.1; las órdenes siguientes se ejecutan desde la raíz de Moodle.

- **Código fuente y compilación:** los módulos están en `amd/src` y la compilación que sirve Moodle está en `amd/build`. Se reconstruye con `npx grunt amd`.
- **Estructura:** cada pantalla tiene un módulo en la raíz de `amd/src`. Las llamadas a los servicios web (`repository.js`), los selectores y los eventos de cada función están en `amd/src/local/`.
- **Plantillas:** el marcado está en `templates/`, y `classes/output/` prepara lo que las páginas le pasan.
- **Textos:** un módulo lee sus textos con `core/str`.
- **Pruebas:** las funcionalidades de Behat están en `tests/behat` y las pruebas de PHPUnit en `tests`.
- **Estilos:** SCSS anidado (`styles.scss` y `scss/`), compilado a `styles.css` con `node tools/build-styles.mjs /path/to/moodle`.
- **Personalizar una pantalla:** un tema puede sustituir las plantillas del plugin, como cualquier plantilla de Moodle.
- **Formularios:** los formularios que crean y editan delegaciones son formularios de Moodle.
