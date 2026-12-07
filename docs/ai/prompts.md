# 💬 Prompts e ingeniería de prompts

## Prompts reales usados en TaskFlow

### 1. Cambio visual con imagen de referencia
> "Ahora falta la sección nueva misión… tiene un fondo café, mira la imagen de referencia."

- **Resultado:** la IA aplicó el fondo, pero también movió pestañas y cambió textos.
- **Corrección:** "No tenías que mover nada de sitio, solo cambiar el fondo… eso era todo."
- **Aprendizaje:** indicar el **alcance** del cambio (qué se toca y qué no).

### 2. Ajuste fino iterativo
> "Creo que le falta más degradado a oscuro, ¿quizás al fondo?"

- **Resultado:** bien a la primera; un cambio pequeño y concreto se entiende mejor.
- **Aprendizaje:** las iteraciones cortas funcionan mejor que pedirlo todo de golpe.

### 3. Especificación técnica pegada
> Pegué una especificación con la barra como `.tabs::after`, la pestaña activa con `z-index: 3` y un triángulo debajo.

- **Resultado:** la especificación hablaba de un `div.riel` y una función `moverFlecha()` que no existían en mi código. La IA lo adaptó con pseudo-elementos y el atributo `aria-pressed`, sin JavaScript extra.
- **Aprendizaje:** una especificación genérica hay que adaptarla al código real; conviene que la IA lea el proyecto antes de aplicarla.

### 4. Pedir que me guíe en vez de hacerlo
> "Quiero hacerlo yo esta parte, así que guíame paso a paso qué tengo que hacer y dónde."

- **Resultado:** instrucciones paso a paso para conectar Vercel y crear `vercel.json`.
- **Aprendizaje:** la IA sirve como profesor, no solo como ejecutor.

### 5. Revisión global
> "Revisa todos los cambios que realicé en el proyecto y dime qué parte nos falta para desplegar la aplicación."

- **Resultado:** una lista de lo que faltaba (configuración del build, README, capturas).
- **Aprendizaje:** pedir revisiones de estado ayuda a no olvidar pasos.

## Técnicas

### Definir un rol
<!-- Rellenar: prompt con rol ("Actúa como desarrolladora senior de frontend…") y su resultado -->

### Few-shot prompting
<!-- Rellenar: prompt con 2-3 ejemplos de entrada/salida (por ejemplo, mensajes de commit o nombres de misiones) y su resultado -->

### Problema resuelto con y sin IA
<!-- Rellenar: mismo problema resuelto primero sin IA y luego con IA. Comparar tiempo, calidad y qué aprendí -->
