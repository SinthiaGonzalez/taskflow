# 🔌 Servidores MCP

## ¿Qué es MCP?

**MCP (Model Context Protocol)** es un estándar para conectar un asistente de IA con herramientas externas. Sin MCP, la IA solo puede hablarme de Figma; con MCP puede abrir mi archivo de Figma y dibujar en él.

## Servidores que he usado en TaskFlow

| Servidor | Para qué lo usé |
|---|---|
| **Figma** | Crear el wireframe de TaskFlow dentro de mi archivo de Figma |
| **Navegador integrado de Claude** | Abrir la app en local, probarla, hacer capturas en tamaño móvil y escritorio y leer los errores de la consola |
| **Claude in Chrome** | Trabajar con páginas en mi propio Chrome |

### Ejemplo 1: el wireframe en Figma
Le pasé el enlace de mi archivo y le pedí: "Crea una página para TaskFlow y trabajamos ahí." La IA dibujó el wireframe en tres tamaños: escritorio (1440), tablet (768) y móvil (390).

### Ejemplo 2: un fallo que se vio en el navegador
Al programar la edición de misiones, la IA abrió la app, pulsó el lápiz y midió el panel: **se ensanchaba 64 píxeles al editar**. Se corrigió antes de subirlo a GitHub. Leyendo solo el código era difícil de ver.

## Configuración de un servidor MCP propio

Conecté a Cursor el [servidor oficial de sistema de archivos](https://github.com/modelcontextprotocol/servers). Lo elegí porque no necesita claves y permite limitar el acceso a una carpeta.

**1.** La configuración está en `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "archivos-taskflow": {
      "command": "cmd",
      "args": [
        "/c",
        "npx",
        "-y",
        "@modelcontextprotocol/server-filesystem@2.4.2",
        "${workspaceFolder}"
      ]
    }
  }
}
```

- `npx` descarga y arranca el servidor, y `cmd /c` sirve para ejecutarlo en Windows.
- `${workspaceFolder}` es la carpeta abierta en Cursor: el servidor no puede salir de ella.

**2.** En Cursor, abrí **Customize → MCPs** y activé `archivos-taskflow`, que aparecía apagado.

**3.** Quedó conectado, con 16 herramientas:

![Servidor archivos-taskflow conectado en Cursor](../capturas/mcp-cursor.png)

## Consultas contextuales con MCP

Le pedí a Cursor que usara solo este servidor, sin terminal y sin modificar nada. Después se compararon las respuestas con los archivos reales, y las tres eran correctas.

| Pregunta | Herramientas | Respuesta |
|---|---|---|
| ¿A qué carpetas tienes acceso? ¿Puedes ver Documentos? | `list_allowed_directories`, `list_directory` | Solo a `taskflow`. Al intentar ver Documentos: `Access denied` |
| ¿Cuáles son las 3 imágenes que más pesan? | `search_files`, `list_directory_with_sizes` | `ciudad-castillo.webp` (172 KB), `piedra-cara.webp` (81 KB) y `marco-boton.webp` (71 KB) |
| ¿Qué documentos de `docs/ai` estaban sin terminar? | `list_directory`, `read_multiple_files` | `mcp.md` y `reflexion.md` |

**Lo que aprendí:** MCP le da herramientas a la IA, pero soy yo quien decide hasta dónde llega. El límite de carpeta funcionó.
