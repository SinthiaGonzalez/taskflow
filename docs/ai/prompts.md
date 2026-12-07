# 💬 Prompts e ingeniería de prompts

Prompts reales que usé con Claude durante TaskFlow (con la ortografía corregida). En algunos añado una **versión mejorada**: cómo lo pediría hoy, después de ver qué falló.

## 1. Poner las reglas antes de empezar

> "Me gustaría ir haciendo con tu ayuda las distintas fases del curso. Siempre pregúntame antes de hacer algo. La idea es terminarlo lo antes posible, pero siempre entendiendo todo lo que hago."

- **Resultado:** la IA explicaba cada paso y esperaba mi visto bueno antes de seguir.
- **Aprendizaje:** las reglas del primer mensaje marcan todo el proyecto.

## 2. Definir cómo trabajar con ramas

> "Además hay que trabajar una rama por cada tarea, ¿no? Eso también hay que definirlo antes de empezar a hacer código, y la estructura de carpetas también."

- **Resultado:** acordamos el flujo que he seguido desde entonces: una rama por tarea (`feature/`, `fix/`, `docs/`, `chore/`), commits pequeños con Conventional Commits, Pull Request, fusionar y borrar la rama.
- **Aprendizaje:** decidir la organización antes de programar evita mezclar trabajos. Lo comprobé cuando deshice unas imágenes que no tenían que ver con la rama en la que estaba.

**Versión mejorada:**

```text
Vamos a trabajar en TaskFlow con Git. Reglas:
- Una rama por tarea, siempre desde main actualizado: feature/, fix/, docs/ o chore/.
- Commits pequeños, en español y con Conventional Commits.
- No hagas commit ni push sin que yo te lo pida.
- Los Pull Requests los abro y los fusiono yo.
Antes de empezar cada tarea, dime qué rama usarías y por qué.
```

## 3. Preguntar el porqué

> "¿Por qué esa rama y no otra?"

- **Resultado:** la IA me explicó las opciones y elegí yo: `feature/maquetacion-html`.
- **Aprendizaje:** una pregunta corta evita aceptar decisiones sin entenderlas.

## 4. Limitar el alcance

> "Ahora falta la sección nueva misión… tiene un fondo café, mira la imagen de referencia."

- **Resultado:** aplicó el fondo, pero también movió las pestañas y cambió textos. Tuve que corregirla: "No tenías que mover nada de sitio, solo cambiar el fondo."
- **Aprendizaje:** hay que decir qué se cambia y también qué **no** se toca.

**Versión mejorada:**

```text
Cambia SOLO el fondo de la zona del formulario y la lista por el café de la imagen.
No muevas nada, no cambies textos, tamaños ni bordes.
Al terminar, dime qué líneas has tocado.
```

## 5. Pedir la explicación antes que el código

> "Comencemos con la búsqueda. ¿Qué harías exactamente? Explícame primero."

- **Resultado:** recibí el comportamiento, los archivos que cambiarían y dónde iría el campo antes de que se escribiera una línea. Repetí el método con el filtro por rareza, las validaciones y la edición.
- **Aprendizaje:** aprobar un plan es más rápido que corregir código ya hecho.

## 6. Cuestionar lo que hace la IA

> "El input actual acepta un máximo de letras y no me deja hacer más como para que esa validación funcione, así que no sé si es necesaria. Dime cómo probar cada validación."

- **Resultado:** era cierto: el `maxlength` del HTML impide llegar a la validación del JavaScript. La probé desde la consola y entendí para qué sirve: lo del HTML se puede quitar con F12.
- **Aprendizaje:** probar lo que entrega la IA y preguntar cuando algo no cuadra.

## Con y sin IA: los estilos CSS

El CSS decorativo fue donde más falló la IA: arreglaba una cosa y rompía otra. Llegué a decirle: "La parte decorativa la quiero hacer yo."

| | Con IA | A mano |
|---|---|---|
| **Pergamino del formulario** | Quedaba aplastado | Ajusté yo las medidas hasta que quedó bien |
| **Dónde va cada borde** | No entendía cómo debían superponerse los marcos | Yo veía el resultado y sabía qué buscaba |
| **Piezas nuevas** (scroll dorado, riel, botón biselado) | Rápida, si le daba las imágenes | Habría tardado mucho más |

**Conclusión:** la IA es rápida para construir piezas nuevas, pero para el ajuste visual fino funciona mejor mi ojo. Lo mejor fue combinar las dos cosas.

## Técnicas

### Definir un rol
<!-- Rellenar: prompt con rol ("Actúa como desarrolladora senior de frontend…") y su resultado -->

### Few-shot prompting
<!-- Rellenar: prompt con 2-3 ejemplos de entrada/salida (por ejemplo, mensajes de commit) y su resultado -->
