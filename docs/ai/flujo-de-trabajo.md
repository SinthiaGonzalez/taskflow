# 🔄 Flujo de trabajo con IA

## Herramientas

- **Claude Code** (app de escritorio): asistente con acceso a los archivos del proyecto, la terminal y un navegador para ver la app.
- **Git + GitHub:** cada cambio en su rama, con commits en Conventional Commits y Pull Requests que reviso y fusiono yo.
- **Vercel:** despliegue automático al fusionar en `main`.

## Cómo trabajo, paso a paso

1. **Describo lo que quiero**, casi siempre con una captura de pantalla o una imagen de referencia del diseño.
2. **La IA propone y explica** el cambio antes o mientras lo hace. Le pedí que me explicara cada paso en español para aprender y no solo copiar.
3. **Reviso el resultado** en el navegador (escritorio y móvil) y comparo con la referencia.
4. **Corrijo con instrucciones concretas** cuando algo no queda como quiero ("solo cambia el fondo", "le falta más degradado").
5. **Algunas partes las hago yo** con la IA guiándome paso a paso (por ejemplo, la configuración de Vercel con `vercel.json`).
6. **Commit, push y Pull Request:** reviso los cambios en GitHub, fusiono y borro la rama.

## Qué tareas delego y cuáles no

| Delego en la IA | Hago o decido yo |
|---|---|
| Traducir un diseño de referencia a CSS (marcos, biseles, degradados) | El diseño, los colores y qué se ve en cada sección |
| Recortar y procesar imágenes (webp, bordes, transparencias) | Elegir las imágenes y aprobar cómo quedan |
| Buscar la causa de un fallo visual | Decidir si algo se corrige ahora o se deja |
| Redactar el README y los mensajes de commit | Abrir y fusionar los Pull Requests |
| Comprobar la app en el navegador | Probarla en mi móvil real |

## Ejemplos reales del proyecto

- **Marcos decorativos con `border-image`:** a partir de una imagen PNG del marco, la IA calculó el corte en 9 trozos para que las esquinas no se deformen.
- **Barra de scroll dorada:** con dos imágenes (punta y barra) se construyó una barra de scroll propia con `::-webkit-scrollbar`. Aprendí que en móvil los navegadores no muestran barras personalizadas.
- **Despliegue:** la página salía sin estilos en Vercel porque `output.css` no se sube a GitHub. La solución fue que Vercel ejecute `npm run build` antes de publicar.

## Lo que aprendí sobre trabajar así

- **Hay que ser precisa:** si pido "cambia el fondo", la IA a veces cambia más cosas. Funciona mejor decir también lo que **no** debe tocar.
- **Las capturas valen más que las descripciones** para temas visuales.
- **Revisar siempre:** la IA puede afirmar que algo está bien sin que lo esté del todo; lo confirmo yo en el navegador y en el móvil.
