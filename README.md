# ⚔️ TaskFlow · Diario de Misiones

> Organiza tus tareas como si fueran misiones de un reino.

TaskFlow es una aplicación web para gestionar tareas con temática RPG. Cada tarea es una **misión** con su rareza (Común, Rara, Épica o Legendaria): puedes crearlas, editarlas, completarlas, eliminarlas, buscarlas y filtrarlas, y seguir tu progreso en tiempo real. Las misiones se guardan en una **API REST** propia, hecha con Node.js y Express.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

🔗 **Demo en vivo:** [taskflow-bice-nine.vercel.app](https://taskflow-bice-nine.vercel.app/)

🔌 **API:** [api-taskflow.sinthiagonzalez.com/api/v1/tasks](https://api-taskflow.sinthiagonzalez.com/api/v1/tasks) · [documentación con Swagger](https://api-taskflow.sinthiagonzalez.com/api-docs)

| Escritorio | Móvil |
|---|---|
| ![TaskFlow en escritorio](docs/capturas/escritorio.webp) | ![TaskFlow en móvil](docs/capturas/movil.webp) |

---

## ✨ Funcionalidades

- **Gestión de misiones:** crea, edita, marca como completadas y elimina misiones.
- **Rareza (prioridad):** cada misión es Común, Rara, Épica o Legendaria; las épicas y legendarias llevan marco dorado.
- **Búsqueda:** encuentra misiones por su título mientras escribes, sin distinguir mayúsculas ni tildes.
- **Filtros:** por estado (todas, pendientes o completadas, con el número de misiones en cada pestaña) y por rareza. Se pueden combinar con la búsqueda.
- **Validaciones:** avisa si el título está vacío, es demasiado corto o largo, o repite el de una misión pendiente. La API aplica las mismas reglas.
- **Estadísticas en tiempo real:** total, pendientes, completadas y un medallón con el porcentaje de progreso.
- **Guardado en el servidor:** las misiones se guardan en la API, así que se ven desde cualquier dispositivo.
- **Avisos:** la página indica si está cargando o guardando, si todo ha salido bien o si hay un error.
- **Diseño responsive:** una columna en móvil y dos paneles en escritorio.
- **Accesible:** se puede usar solo con teclado, tiene foco visible y anuncia el progreso a los lectores de pantalla.

## 🛠️ Stack tecnológico

| Tecnología | Uso |
|---|---|
| **HTML5 semántico** | Estructura accesible: `header`, `main`, `aside`, `nav`, `section`, `<template>` |
| **Tailwind CSS v4** | Estilos con clases utilitarias, tema propio y utilidades a medida |
| **JavaScript (ES6+, módulos)** | Lógica de la aplicación y renderizado dinámico del DOM |
| **Node.js + Express** | Servidor con la API REST de misiones |
| **cors y dotenv** | Permitir las peticiones de la página y leer las variables de entorno |
| **Postman** | Pruebas de la API |
| **Swagger** | Documentación interactiva de la API |
| **Docker + Oracle Cloud** | Despliegue de la API |
| **Cloudflare Tunnel** | Dirección pública de la API, con HTTPS |
| **Git + GitHub** | Control de versiones con ramas, Conventional Commits y Pull Requests |
| **Vercel** | Despliegue continuo de la página desde GitHub |

## 🚀 Instalación local

Necesitas [Node.js](https://nodejs.org/) (versión 20 o superior). El proyecto tiene dos partes: la página y el servidor.

### 1. La página

```bash
# Clona el repositorio
git clone git@github.com:SinthiaGonzalez/taskflow.git
cd taskflow

# Instala Tailwind CSS
npm install

# Genera el CSS (src/css/output.css)
npm run build
```

Mientras desarrollas, usa `npm run dev`: Tailwind vuelve a generar el CSS cada vez que guardas un cambio.

> `output.css` no está en el repositorio (está en `.gitignore`), porque se genera a partir de `input.css`. Sin `npm run build`, la página se ve sin estilos.

### 2. El servidor

Crea el archivo `server/.env` con el puerto:

```
PORT=3000
```

Después, en otra terminal:

```bash
cd server
npm install
npm run dev
```

Si sale `Servidor escuchando en http://localhost:3000`, la API está lista.

### 3. Abrir la aplicación

Con el servidor encendido, abre `index.html` con un servidor local (por ejemplo, la extensión **Live Server** de VS Code). En `localhost` o `127.0.0.1`, la página usa la API local; publicada, usa la de internet.

## 📁 Estructura del proyecto

```
taskflow/
├── index.html            ← página única de la aplicación
├── vercel.json           ← configuración del despliegue
├── package.json          ← scripts de Tailwind (dev y build)
├── .cursor/mcp.json      ← servidor MCP para Cursor
├── docs/
│   ├── ai/               ← documentación del uso de IA
│   ├── capturas/         ← capturas para la documentación
│   ├── backend-api.md    ← Axios, Postman, Sentry y Swagger
│   └── taskflow.postman_collection.json ← pruebas de la API
├── assets/img/
│   ├── emblemas/         ← medallón y escudos
│   ├── fondos/           ← fondo de la ciudad
│   ├── iconos/           ← caballero, cofre y trofeo
│   └── marcos/           ← marcos, esquineros, pergamino, riel y barra de scroll
├── server/               ← API (Node.js + Express)
│   ├── Dockerfile        ← imagen de Docker
│   ├── compose.yml       ← contenedores de la API y del túnel
│   └── src/
│       ├── index.js      ← arranca el servidor
│       ├── config/       ← variables de entorno
│       ├── docs/         ← descripción de la API para Swagger
│       ├── routes/       ← direcciones de la API
│       ├── controllers/  ← validan los datos y responden
│       ├── services/     ← guardan y cambian las misiones
│       └── middlewares/  ← manejo de errores
└── src/                  ← página
    ├── api/
    │   └── client.js     ← peticiones a la API
    ├── css/
    │   ├── input.css     ← tema y utilidades propias (lo que se edita)
    │   └── output.css    ← CSS generado por Tailwind (no se sube)
    └── js/
        ├── app.js        ← punto de entrada: conecta eventos, datos e interfaz
        ├── tasks.js      ← lógica de las misiones (validar, buscar, filtrar…)
        └── ui.js         ← pintar las misiones y las estadísticas en el DOM
```

## 🏗️ Arquitectura del servidor

El servidor está dividido en capas, y cada una tiene una sola tarea:

```
Página → Ruta → Controlador → Servicio
```

| Capa | Qué hace |
|---|---|
| **Rutas** | Deciden qué función atiende cada dirección |
| **Controladores** | Comprueban los datos, llaman al servicio y envían la respuesta |
| **Servicios** | Guardan, cambian y eliminan las misiones. No saben nada de HTTP |

Las misiones se guardan **en memoria**: la lista es la misma para todos los visitantes y vuelve a su estado inicial cuando se reinicia el servidor.

### Middlewares

Son funciones por las que pasan las peticiones. Se usan en este orden:

| Middleware | Qué hace |
|---|---|
| `cors()` | Permite que la página use la API aunque estén en dominios distintos |
| `express.json()` | Convierte el JSON recibido en un objeto, disponible en `req.body` |
| `manejarErrores` | Recoge los errores de las rutas y responde. Va el último |

`manejarErrores` responde **404** si la misión no existe, **409** si el título está repetido y **500** con cualquier otro error. En este último caso, los detalles solo se ven en la consola del servidor.

## 🔌 API

Dirección base: `https://api-taskflow.sinthiagonzalez.com/api/v1/tasks`

Las rutas también se pueden ver y probar en la [página de Swagger](https://api-taskflow.sinthiagonzalez.com/api-docs), en `/api-docs`.

| Método | Ruta | Qué hace | Respuesta |
|---|---|---|---|
| `GET` | `/` | Lista las misiones | 200 |
| `POST` | `/` | Crea una misión | 201 |
| `PATCH` | `/:id` | Cambia el título, la prioridad o el estado | 200 |
| `DELETE` | `/:id` | Elimina una misión | 204 |

### Crear una misión

```http
POST /api/v1/tasks
Content-Type: application/json

{
  "titulo": "Explorar la cueva",
  "prioridad": 2
}
```

El título debe tener entre 3 y 100 caracteres y no puede repetir el de una misión pendiente, sin contar mayúsculas ni tildes. La prioridad va del 1 (Común) al 4 (Legendaria).

Respuesta (`201 Created`):

```json
{
  "id": "c97e030d-7e90-482b-84a7-48b03353a760",
  "titulo": "Explorar la cueva",
  "completada": false,
  "prioridad": 2,
  "creadaEn": "2026-12-08T17:49:07.043Z"
}
```

### Completar una misión

Solo se envía lo que cambia:

```http
PATCH /api/v1/tasks/1
Content-Type: application/json

{
  "completada": true
}
```

### Errores

Todos tienen el mismo formato:

```json
{
  "error": "Misión no encontrada"
}
```

| Código | Cuándo |
|---|---|
| **400** | Los datos enviados no son válidos |
| **404** | La misión no existe |
| **409** | Ya hay una misión pendiente con ese título |
| **500** | Error inesperado en el servidor |

📚 **Más información:** [herramientas para trabajar con APIs](docs/backend-api.md) · [colección de Postman](docs/taskflow.postman_collection.json)

## 🤖 IA aplicada al desarrollo

En la Fase 2 del bootcamp trabajé con herramientas de IA y documenté el proceso: prompts, comparativa entre ChatGPT y Claude, pruebas con Cursor, servidores MCP y una reflexión final.

📚 **Documentación:** [docs/ai](docs/ai/README.md)

## 🧠 Decisiones técnicas y aprendizajes

- **Código separado por responsabilidades.** `tasks.js` solo trabaja con datos, `ui.js` solo toca el DOM y `client.js` es el único que habla con la API.
- **`PATCH` en lugar de `PUT`.** `PUT` reemplaza la misión entera; con `PATCH` basta con enviar lo que cambia, por ejemplo `{ "completada": true }`.
- **Túnel en lugar de puertos abiertos.** La API está en un contenedor sin puertos públicos: solo se llega a ella a través de Cloudflare, que también pone el HTTPS.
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
