# Herramientas para trabajar con APIs

Qué son Axios, Postman, Sentry y Swagger, para qué se usan y qué relación tienen con TaskFlow.

| Herramienta | Para qué sirve | ¿La usa TaskFlow? |
|---|---|---|
| **Axios** | Hacer peticiones a una API desde el código | No, usa `fetch` |
| **Postman** | Probar una API sin tener una página | Sí |
| **Sentry** | Enterarse de los errores de una aplicación publicada | No |
| **Swagger** | Documentar una API | Sí |

## Axios

Es una librería de JavaScript para hacer peticiones HTTP, tanto en el navegador como en Node.js. Hace lo mismo que `fetch`, que ya viene incluido en los dos, pero ahorra algunos pasos:

| | `fetch` | Axios |
|---|---|---|
| Instalación | No hace falta | `npm install axios` |
| Enviar JSON | Hay que convertirlo con `JSON.stringify` | Lo convierte solo |
| Leer la respuesta | Hay que usar `await respuesta.json()` | Ya está en `respuesta.data` |
| Respuestas 400 o 500 | No fallan: hay que mirar `respuesta.ok` | Lanzan un error |

La misma petición con cada uno:

```js
// Con fetch
const respuesta = await fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ titulo: 'Explorar la cueva', prioridad: 2 }),
});
if (!respuesta.ok) throw new Error('No se ha podido crear la misión');
const mision = await respuesta.json();

// Con Axios
const { data } = await axios.post(url, { titulo: 'Explorar la cueva', prioridad: 2 });
```

**En TaskFlow:** usa `fetch`, porque son pocas peticiones y así no hay que instalar nada. Todas pasan por una sola función de [`src/api/client.js`](../src/api/client.js), que hace los pasos que Axios ahorraría.

## Postman

Es un programa para enviar peticiones a una API y ver qué responde. Hace falta porque, al escribir una dirección, el navegador solo hace peticiones `GET`: con Postman también se prueban `POST`, `PATCH` y `DELETE`.

Las peticiones se guardan en **colecciones**, que se pueden repetir y compartir.

**En TaskFlow:** se usó para probar la API antes de conectarla con la página. La colección está en [`taskflow.postman_collection.json`](taskflow.postman_collection.json) y tiene seis peticiones. Dos fallan a propósito, para comprobar que la API responde bien a los errores:

- Crear una misión sin título: **400**.
- Eliminar una misión que no existe: **404**.

## Sentry

Es un servicio que vigila una aplicación publicada y avisa cuando falla. De cada error guarda en qué línea ocurrió, cuántas veces ha pasado y en qué navegador o sistema.

Sirve para descubrir errores sin esperar a que alguien los cuente: muchas personas, cuando algo falla, simplemente se van.

**En TaskFlow:** no se usa. Los errores inesperados del servidor se muestran con `console.error`, así que hay que entrar en el servidor para verlos. Con Sentry llegaría un aviso.

## Swagger

Es un conjunto de herramientas para documentar APIs. La API se describe en un archivo con un formato estándar, llamado **OpenAPI**: qué rutas tiene, qué datos recibe y qué responde.

Con ese archivo, **Swagger UI** crea una página web donde se ven todas las rutas y se pueden probar. Así, quien quiera usar la API no necesita leer su código.

Un ejemplo de cómo se describiría la ruta que lista las misiones:

```yaml
openapi: 3.0.3
info:
  title: TaskFlow API
  version: 1.0.0
paths:
  /api/v1/tasks:
    get:
      summary: Lista las misiones
      responses:
        '200':
          description: Lista de misiones
```

**En TaskFlow:** la página de Swagger está en [`/api-docs`](https://api-taskflow.sinthiagonzalez.com/api-docs). La crea el paquete `swagger-ui-express` a partir de [`openapi.js`](../server/src/docs/openapi.js), donde está la descripción de la API.

Ese archivo se escribe a mano, así que hay que actualizarlo cuando cambia una ruta o una validación. Además, el botón **Try it out** hace peticiones reales: si se elimina una misión desde ahí, se elimina de verdad.

## En resumen

Cada herramienta ayuda en un momento distinto:

1. **Swagger**, para explicar cómo es la API.
2. **Postman**, para probarla.
3. **Axios** (o `fetch`), para usarla desde el código.
4. **Sentry**, para saber si falla cuando ya está publicada.
