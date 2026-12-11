Campo de formulario para la sección de contacto. Lleva el label en mayúsculas arriba, el input con borde inferior marcado y una ayuda o un error abajo.

**Lo que pone quien lo usa:** el `label` asociado por `for`/`id`, el input y, si hace falta, un texto de ayuda vinculado con `aria-describedby`.

**Reglas**
- El error se marca con `ll-field--error`, `aria-invalid="true"` y un mensaje que diga cómo arreglarlo. El color nunca va solo.
- El placeholder es un ejemplo, no reemplaza al label.
