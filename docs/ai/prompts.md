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
Consiste en decirle a la IA quién debe ser. Probé este prompt en un chat nuevo de Claude, junto con el código de `normalizar()` y `buscarMisiones()`:

```text
Actúa como desarrolladora senior de frontend que revisa el código de una estudiante. Sé exigente pero clara. Dime lo que está bien y, como máximo, 3 mejoras, ordenadas por importancia y con su porqué. Responde en español y breve.
```

| Mejora propuesta | Al comprobarla en TaskFlow |
|---|---|
| **1. Evitar errores con datos vacíos** | El error existe, pero no es urgente: el buscador y el formulario siempre dan texto. Solo pasaría con datos guardados dañados |
| **2. Buscar por palabras sueltas** | La más útil: hoy "cueva dragón" no encuentra "El dragón de la cueva". Con su código, sí |
| **3. Dejar claro qué pasa con la ñ** | Cierto: "año" y "ano" se tratan igual |

- **Resultado:** adoptó el rol y respetó el formato: puntos fuertes y tres mejoras ordenadas y razonadas. No fue tan breve como pedí.
- **Aprendizaje:** el rol da una revisión crítica, pero la IA no veía el resto del proyecto. Por eso llamó urgente a algo que no lo es y mencionó React, que TaskFlow no usa.

### Few-shot prompting
Consiste en dar ejemplos para que la IA deduzca el formato, sin explicarle las reglas. Usé tres commits reales de TaskFlow:

```text
Escribe el mensaje de commit siguiendo estos ejemplos. Responde solo con el mensaje.

Cambio: Ahora se pueden buscar misiones escribiendo su título.
Commit: feat: búsqueda de misiones por título

Cambio: Se añadieron los archivos para publicar la web en Vercel.
Commit: chore: añade la configuración de despliegue en Vercel

Cambio: La plantilla de misiones ahora usa Tailwind, sin cambiar cómo funciona.
Commit: refactor: migra la plantilla de misiones a Tailwind

Cambio: En el móvil, el texto del buscador se veía cortado y ya se lee entero.
Commit:
```

**Respuesta:**

```text
fix: evita que el texto del buscador se corte en el móvil
```

- **Resultado:** correcto. Usó `fix:`, que no aparecía en los ejemplos, y respondió solo con el mensaje.
- **Aprendizaje:** tres ejemplos bastaron para que siguiera el formato sin explicarle qué es Conventional Commits.
