# ⚖️ Comparativa: ChatGPT vs Claude

El 7 de diciembre de 2026 envié el mismo prompt a los dos, y en Claude usé un chat nuevo, sin contexto de mi proyecto. Después se ejecutó el código de las dos respuestas con los mismos casos.

## El prompt

```text
Responde a estas 3 cosas, breve:
1. Explícame qué es border-image en CSS como si empezara.
2. Esta función debe borrar una misión, pero falla. ¿Por qué?
   function eliminarMision(misiones, id) {
     return misiones.filter((mision) => mision.id === id);
   }
3. Escribe una función JavaScript que busque misiones por título sin distinguir mayúsculas ni tildes.
```

## 1. Explicar un concepto técnico

| | ChatGPT | Claude |
|---|---|---|
| **Claridad** | Definición corta y directa | Lo compara con un marco decorado y con un tres en raya |
| **Profundidad** | Dice que la imagen "se divide", sin explicar cómo | Explica los 9 trozos: esquinas, lados y centro |
| **Extras** | Ninguno | Avisa de dos trampas: hace falta grosor de borde y `border-radius` no redondea el marco |
| **Brevedad** | Cumple mejor el "breve" que pedí | Más larga |

**Lo que entendí, con mis palabras:** `border-image` se utiliza principalmente cuando queremos usar una imagen como borde de un contenedor. La imagen se corta en trozos para que, al pasar a pantallas diferentes, el borde crezca sin ningún problema.

## 2. Detectar un error en el código

El fallo era usar `===` en lugar de `!==`: `filter` se quedaba justo con la misión que había que borrar.

| | ChatGPT | Claude |
|---|---|---|
| **¿Lo encontró?** | Sí | Sí |
| **¿Explicó la causa?** | Sí | Sí |
| **¿La solución funciona?** | Sí | Sí |
| **Extras** | Ninguno | Avisa de otro posible fallo: comparar un `id` de texto con uno numérico |

El aviso extra de Claude **no sirve para TaskFlow**: propone `Number(id)` si los ids son números, pero los míos son textos (`crypto.randomUUID()`). Al probarlo, la misión no se borra. Es un buen consejo en general, pero hay que saber si encaja en tu código.

## 3. Generar una función desde lenguaje natural

Los dos usaron la misma técnica: `normalize("NFD")` para separar las tildes y `replace` para quitarlas.

| Búsqueda | ChatGPT | Claude |
|---|---|---|
| `DRAGON` | ✅ Encuentra "Derrotar al Dragón" | ✅ Encuentra "Derrotar al Dragón" |
| `dragón` | ✅ | ✅ |
| `" dragon "` (con espacios) | ❌ No encuentra nada | ✅ Usa `trim()` |
| Solo espacios | ❌ No muestra nada | ✅ Muestra todas |
| Vacía | ✅ Muestra todas | ✅ Muestra todas |

Claude además avisó de que la ñ se trata como una n. ChatGPT hace lo mismo, pero no lo dijo.

## Conclusiones

- **Los dos acertaron lo importante:** encontraron el error y escribieron una función que sirve.
- **ChatGPT fue más breve**, útil para una duda rápida.
- **Claude cuidó más los casos límite**, pero uno de sus consejos no encajaba en mi código.
- **Es una sola prueba:** con otro prompt el resultado podría cambiar.

## Mi opinión

Me gusta más cómo explica Claude. Su explicación es mucho más completa, con ejemplos más extensos y detallados que los que me dio ChatGPT.
