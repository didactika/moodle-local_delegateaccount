---
id: LOG
status: draft
origin: code
sourceOfTruth: code
---

# Decisiones e ideas descartadas

## Decisiones

| ID | Decisión | Motivo | Código |
| --- | --- | --- | --- |
| DEC-001 | El plugin usa el **Entrar como** de Moodle. | Moodle registra cada acción con los dos nombres, y no hay una segunda entrada que proteger. | `classes/manager.php:367` |
| DEC-002 | El acceso se comprueba en cada petición en lugar de con una tarea. | Una sesión termina cuando lo hace su delegación, aunque el cron no se ejecute. | `classes/hook/after_config.php:39` |
| DEC-003 | Los permisos de sesión se aplican a los datos de la sesión y no crean ningún rol. | Cambian con la sesión abierta y no dejan nada atrás. | `classes/session_capabilities.php:357` |
| DEC-004 | Los identificadores de las sesiones abiertas tienen una tabla. | Una revocación las termina de inmediato, sin esperar a su siguiente petición. | `classes/manager.php:412` |
| DEC-005 | El estado de una delegación no se guarda. | Sale de sus fechas, así que nunca está desfasado. | `classes/manager.php:815` |
| DEC-006 | Una delegación revocada se conserva. | Tiene que poder saberse quién tuvo acceso a una cuenta y cuándo. | `classes/manager.php:638` |
| DEC-007 | El último uso se guarda con la delegación. | No depende de cuánto tiempo guarda Moodle su registro. | `classes/manager.php:391` |
| DEC-008 | Las pantallas son componentes de React que llaman a los servicios web. | Moodle 5.3 dibuja así sus propias pantallas, y la otra línea conserva sus scripts. | `classes/output/component.php:32` |

## Descartadas

| Idea | Por qué se descartó |
| --- | --- |
| Crear un rol por cada conjunto de permisos de sesión. | El sitio se llenaría de roles, y uno olvidado daría permisos fuera de la sesión. |
| Leer el último uso del registro de Moodle. | Se pierde cuando se depura el registro. |
| Un ajuste que permita a la persona entrar en los cursos de la cuenta. | Sin esos cursos la cuenta no sirve, así que siempre es así. |
