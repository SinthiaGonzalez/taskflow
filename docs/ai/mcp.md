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

<!-- Rellenar: configurar un servidor MCP de sistema de archivos o de GitHub.
     - Qué servidor y por qué
     - Pasos de instalación y archivo de configuración
     - Captura de que funciona -->

## Consultas contextuales con MCP

<!-- Rellenar: 2-3 preguntas que solo se pueden responder con el MCP conectado
     (por ejemplo "¿qué Pull Requests he fusionado esta semana?") y su resultado -->
