// Mensajero: es el único archivo que habla con la API.

const EN_LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);

const ESPERA_MAXIMA = 10_000; // milisegundos

const API_URL = EN_LOCAL
  ? 'http://localhost:3000/api/v1/tasks'
  : 'https://api-taskflow.sinthiagonzalez.com/api/v1/tasks';

/**
 * Envía una petición a la API y devuelve su respuesta.
 * @param {string} ruta - Lo que va después de la dirección base, por ejemplo "/1".
 * @param {'GET'|'POST'|'PATCH'|'DELETE'} metodo
 * @param {object} [datos] - Datos que se envían, si los hay.
 * @returns {Promise<any>} La respuesta de la API, o null si no trae contenido.
 * @throws {Error} Si no hay conexión o la API responde con un error.
 */
async function pedir(ruta, metodo, datos) {
  const respuesta = await fetch(API_URL + ruta, {
    method: metodo,
    headers: datos ? { 'Content-Type': 'application/json' } : {},
    body: datos ? JSON.stringify(datos) : undefined,
    signal: AbortSignal.timeout(ESPERA_MAXIMA),
  }).catch(() => {
    throw new Error('No se puede conectar con el servidor');
  });

  if (respuesta.status === 204) return null;

  const resultado = await respuesta.json().catch(() => null);

  if (!respuesta.ok) {
    throw new Error(resultado?.error ?? 'El servidor no ha respondido bien');
  }

  return resultado;
}

export function obtenerMisiones() {
  return pedir('', 'GET');
}

export function crearMision(datos) {
  return pedir('', 'POST', datos);
}

export function actualizarMision(id, cambios) {
  return pedir(`/${id}`, 'PATCH', cambios);
}

export function eliminarMision(id) {
  return pedir(`/${id}`, 'DELETE');
}
