# ⚔️ TaskFlow · Diario de Misiones

> Organiza tus tareas como si fueran misiones de un reino.

TaskFlow es una aplicación web para gestionar tareas con temática RPG. Cada tarea es una **misión** con su rareza (Común, Rara, Épica o Legendaria): puedes crearlas, editarlas, completarlas, eliminarlas, buscarlas y filtrarlas, seguir tu progreso en tiempo real y conservarlas entre sesiones, todo desde el navegador, sin registros ni servidores.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

🔗 **Demo en vivo:** [taskflow-bice-nine.vercel.app](https://taskflow-bice-nine.vercel.app/)

| Escritorio | Móvil |
|---|---|
| ![TaskFlow en escritorio](docs/capturas/escritorio.webp) | ![TaskFlow en móvil](docs/capturas/movil.webp) |

---

## ✨ Funcionalidades

- **Gestión de misiones:** crea, edita, marca como completadas y elimina misiones.
- **Rareza (prioridad):** cada misión es Común, Rara, Épica o Legendaria; las épicas y legendarias llevan marco dorado.
- **Búsqueda:** encuentra misiones por su título mientras escribes, sin distinguir mayúsculas ni tildes.
- **Filtros:** por estado (todas, pendientes o completadas, con el número de misiones en cada pestaña) y por rareza. Se pueden combinar con la búsqueda.
- **Validaciones:** avisa si el título está vacío, es demasiado corto o largo, o repite el de una misión pendiente.
- **Estadísticas en tiempo real:** total, pendientes, completadas y un medallón con el porcentaje de progreso.
- **Persistencia local:** las misiones se guardan en el navegador y siguen ahí al volver.
- **Diseño responsive:** una columna en móvil y dos paneles en escritorio.
- **Accesible:** se puede usar solo con teclado, tiene foco visible y anuncia el progreso a los lectores de pantalla.

## 🛠️ Stack tecnológico

| Tecnología | Uso |
|---|---|
| **HTML5 semántico** | Estructura accesible: `header`, `main`, `aside`, `nav`, `section`, `<template>` |
| **Tailwind CSS v4** | Estilos con clases utilitarias, tema propio y utilidades a medida |
| **JavaScript (ES6+, módulos)** | Lógica de la aplicación y renderizado dinámico del DOM |
| **LocalStorage** | Persistencia de datos en el navegador |
| **Git + GitHub** | Control de versiones con ramas, Conventional Commits y Pull Requests |
| **Vercel** | Despliegue continuo desde GitHub |

## 🚀 Instalación local

Necesitas [Node.js](https://nodejs.org/) (versión 20 o superior) para generar el CSS.

```bash
# Clona el repositorio
git clone git@github.com:SinthiaGonzalez/taskflow.git
cd taskflow

# Instala Tailwind CSS
npm install

# Genera el CSS (src/css/output.css)
npm run build
```

Después, abre `index.html` con un servidor local (por ejemplo, la extensión **Live Server** de VS Code).

Mientras desarrollas, usa `npm run dev`: Tailwind vuelve a generar el CSS cada vez que guardas un cambio.

> `output.css` no está en el repositorio (está en `.gitignore`), porque se genera a partir de `input.css`. Sin `npm run build`, la página se ve sin estilos.

## 📁 Estructura del proyecto

```
taskflow/
├── index.html            ← página única de la aplicación
├── vercel.json           ← configuración del despliegue
├── package.json          ← scripts de Tailwind (dev y build)
├── .cursor/mcp.json      ← servidor MCP para Cursor
├── docs/
│   ├── ai/               ← documentación del uso de IA
│   └── capturas/         ← capturas para la documentación
├── assets/img/
│   ├── emblemas/         ← medallón y escudos
│   ├── fondos/           ← fondo de la ciudad
│   ├── iconos/           ← caballero, cofre y trofeo
│   └── marcos/           ← marcos, esquineros, pergamino, riel y barra de scroll
└── src/
    ├── css/
    │   ├── input.css     ← tema y utilidades propias (lo que se edita)
    │   └── output.css    ← CSS generado por Tailwind (no se sube)
    └── js/
        ├── app.js        ← punto de entrada: conecta eventos, datos e interfaz
        ├── tasks.js      ← lógica de las misiones (crear, editar, validar, buscar, filtrar…)
        ├── storage.js    ← guardar y leer en LocalStorage
        └── ui.js         ← pintar las misiones y las estadísticas en el DOM
```

## 🤖 IA aplicada al desarrollo

En la Fase 2 del bootcamp trabajé con herramientas de IA y documenté el proceso: prompts, comparativa entre ChatGPT y Claude, pruebas con Cursor, servidores MCP y una reflexión final.

📚 **Documentación:** [docs/ai](docs/ai/README.md)

## 🧠 Decisiones técnicas y aprendizajes

- **Código separado por responsabilidades.** `tasks.js` solo trabaja con datos, `ui.js` solo toca el DOM y `storage.js` es el único que sabe dónde se guardan las misiones. Así, cuando la app tenga servidor, solo habrá que cambiar `storage.js`.
- **`<template>` para las misiones.** Cada misión se crea copiando una plantilla HTML y rellenándola, en lugar de escribir HTML dentro del JavaScript.
- **Tailwind v4 con tema propio.** Los colores, las fuentes y los puntos de corte del "Diario de Misiones" están definidos en `@theme`, y las piezas que Tailwind no trae (marcos, pergamino, scroll dorado) son utilidades propias con `@utility`.
- **Marcos con `border-image`.** Las imágenes de los marcos se cortan en 9 trozos: las esquinas se dibujan tal cual y los lados se estiran, así los adornos nunca se deforman, mida lo que mida la caja.
- **Accesibilidad.** Las pestañas de filtro usan `aria-pressed` (y el estilo de la activa depende de ese atributo), el progreso se anuncia con `aria-live`, los campos tienen `label` y las imágenes decorativas llevan `alt=""` para que los lectores de pantalla las ignoren.
- **Despliegue con build.** Como `output.css` se genera, Vercel ejecuta `npm run build` antes de publicar (configurado en `vercel.json`).

---

## 👩‍💻 Sobre mí

Soy **Sinthia González**, desarrolladora web en formación. Este proyecto forma parte de mi formación práctica en **Corner Studio**.

- 💼 [LinkedIn](https://www.linkedin.com/in/sinthiagonzalez/)
- 🌐 [Portfolio](https://sinthiagonzalez.com/)
