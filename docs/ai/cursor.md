# 🖱️ Flujo de trabajo con Cursor

## Instalación
- **Plataforma:** Windows 11, instalado el 7 de diciembre de 2026.
- **Modelo:** Grok 4.7, el que venía seleccionado. Aparece con un candado.
- **Primera impresión:** se abre en una ventana de agentes, solo con un chat. Para llegar al editor, parecido a VS Code, hay que pulsar **IDE ↗**.

## Chat contextual
Le hice esta pregunta sobre mi proyecto:

```text
¿Qué pasa, paso a paso, desde que escribo en el buscador hasta que se actualiza la lista de misiones? Dime qué archivos y funciones participan. Explícamelo en español y breve.
```

**Su respuesta, resumida:**

1. Escribo en `#buscar-mision` (`index.html`).
2. El evento `input` guarda el texto y llama a `renderizar()` (`app.js`).
3. La lista pasa por `filtrarMisiones`, `filtrarPorRareza` y `buscarMisiones` (`tasks.js`).
4. `renderizarMisiones()` pinta el resultado (`ui.js`).

**Resultado:** al compararla con el código, el recorrido es correcto. Encontró los archivos sin que yo se los indicara y añadió un detalle útil: las estadísticas no cambian al buscar.

**Lo que simplificó:** dice que, si no queda ninguna misión, aparece "Ninguna misión coincide con lo que buscas". En realidad el mensaje cambia si el diario o la pestaña ya estaban vacíos.

## Edición inline (Ctrl + K)
Al probar las misiones repetidas apareció un fallo: con "Derrotar al Dragón" pendiente, se podía crear "Derrotar al Dragon" sin tilde. Seleccioné la comprobación en `tasks.js` y pedí:

```text
Haz que tampoco distinga tildes: "Dragón" y "Dragon" deben contar como repetidas. Si ya existe en este archivo una función que sirva, reutilízala.
```

Cursor cambió una sola línea y reutilizó `normalizar()`, la función del buscador:

```diff
- mision.titulo.toLowerCase() === limpio.toLowerCase()
+ normalizar(mision.titulo) === normalizar(limpio)
```

**Resultado:** funciona. Se probó con y sin tilde, en mayúsculas, con una misión completada y al editar.

**A tener en cuenta:** `normalizar()` también convierte la ñ en n, así que "caña" y "cana" ahora cuentan como el mismo título.

**Lo que me costó:** en mi caso, `Ctrl + K` llevó la selección al chat en lugar de abrir un cuadro sobre el código. Además, el primer intento no cambió nada porque el chat estaba en modo **Ask**, que solo responde. Para editar hay que usar **Agent**.

## Composer: cambios en varios archivos
Lo probé con el chat en modo **Agent**. Las rarezas estaban definidas en dos archivos: los números en `tasks.js` y los nombres en `ui.js`. Pedí:

```text
Las rarezas están repetidas: PRIORIDADES en src/js/tasks.js y RAREZAS en src/js/ui.js. Defínelas una sola vez en tasks.js y haz que ui.js las importe. La app debe funcionar exactamente igual. No toques otros archivos, no ejecutes comandos y no hagas commit.
```

| Archivo | Qué cambió |
|---|---|
| `tasks.js` | Exporta `RAREZAS` y calcula `PRIORIDADES` a partir de ella |
| `ui.js` | Borra su copia e importa `RAREZAS` |

**Resultado:** correcto, y solo tocó los dos archivos que le indiqué. En el navegador se probó a crear misiones de las cuatro rarezas, filtrarlas y editar una, sin errores en la consola.

**Lo que queda:** los nombres siguen escritos en los dos desplegables de `index.html`, que no entraban en el encargo.

## Atajos útiles

| Atajo | Qué hace |
|---|---|
| `Ctrl + L` | Abrir el chat |
| `Ctrl + K` | Editar el código seleccionado (en mi caso lo llevó al chat) |
| `Ctrl + I` | Abrir Composer / agente |
| `Ctrl + Shift + Y` | Aceptar un cambio (*Keep*) |
| `Tab` | Aceptar la sugerencia de autocompletado |

## Ejemplos de productividad
- **Entender código:** con una sola pregunta explicó el recorrido del buscador por cuatro archivos, sin que yo los abriera.
- **Arreglar un fallo:** seleccioné el código y reutilizó una función que ya existía, sin copiar nada a otra ventana.
- **Cambiar varios archivos:** editó `tasks.js` y `ui.js` a la vez, y pude revisar lo que quitaba y lo que ponía antes de aceptarlo.

No medí los tiempos, así que no puedo decir cuánto más rápido fue.

## Mi opinión

La diferencia que noté con Claude es que Cursor está integrado en el entorno de desarrollo, mientras que a Claude lo tengo en una ventana aparte cuando trabajo. No me desagradó la forma de trabajar, pero Claude me sigue pareciendo mucho más inteligente.

Hay que tener en cuenta que probé Cursor con Grok 4.7 y en tres tareas cortas.
