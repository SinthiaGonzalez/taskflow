// Punto de entrada: guarda el estado, escucha los eventos y conecta la lógica con la interfaz.
import {
  validarMision,
  filtrarMisiones,
  filtrarPorRareza,
  buscarMisiones,
  calcularEstadisticas,
} from './tasks.js';
import {
  renderizarMisiones,
  renderizarEstadisticas,
  marcarFiltroActivo,
  prepararFormulario,
  mostrarAviso,
  marcarCargando,
} from './ui.js';
import * as api from '../api/client.js';

const MENSAJES_VACIO = {
  todas: 'Tu diario está vacío. ¡Añade tu primera misión!',
  pendientes: '¡Ninguna misión pendiente! Buen trabajo.',
  completadas: 'Aún no has completado ninguna misión.',
  busqueda: 'Ninguna misión coincide con lo que buscas.',
  cargando: 'Cargando misiones...',
  error: 'No se han podido cargar las misiones. Recarga la página para intentarlo otra vez.',
};

let misiones = [];
let cargada = false; // true cuando ya han llegado las misiones de la API
let ocupada = false; // true mientras se espera una respuesta de la API
let filtro = 'todas';
let rareza = 'todas';
let busqueda = '';
let idEditada = null; // id de la misión que se está editando; null = se está añadiendo una nueva

const formulario = document.getElementById('form-mision');
const botonAnadir = formulario.querySelector('[type="submit"]');
const botonCancelar = document.getElementById('cancelar-edicion');
const campoTitulo = document.getElementById('titulo-mision');
const campoPrioridad = document.getElementById('prioridad-mision');
const campoRareza = document.getElementById('filtro-rareza');
const campoBusqueda = document.getElementById('buscar-mision');
const lista = document.getElementById('lista-misiones');
const filtros = document.querySelector('.filtros');

/**
 * Pinta toda la interfaz a partir del estado actual (misiones + filtro + rareza + búsqueda).
 */
function renderizar() {
  // Primero la pestaña, después la rareza y por último la búsqueda: cada paso reduce la lista del anterior.
  const filtradas = filtrarMisiones(misiones, filtro);
  const visibles = buscarMisiones(filtrarPorRareza(filtradas, rareza), busqueda);

  let mensaje = MENSAJES_VACIO[filtro];
  if (!cargada) mensaje = ocupada ? MENSAJES_VACIO.cargando : MENSAJES_VACIO.error;
  else if (misiones.length === 0) mensaje = MENSAJES_VACIO.todas;
  else if (filtradas.length > 0) mensaje = MENSAJES_VACIO.busqueda;

  renderizarMisiones(visibles, mensaje);
  renderizarEstadisticas(calcularEstadisticas(misiones));
  marcarFiltroActivo(filtro);
}

/**
 * Hace una operación con la API y avisa de si está en curso, ha salido bien o ha fallado.
 * Todos los cambios pasan por aquí. Solo se hace una operación a la vez.
 * @param {Function} operacion - Función asíncrona que llama a la API y devuelve la lista nueva.
 * @param {string} mensajeExito - Aviso para cuando sale bien.
 * @returns {Promise<boolean>} true si ha salido bien.
 */
async function ejecutar(operacion, mensajeExito) {
  if (ocupada) {
    renderizar(); // deshace lo que se haya marcado en la pantalla
    return false;
  }

  ocupada = true;
  marcarCargando(true);
  mostrarAviso(cargada ? 'Guardando...' : '', 'carga');

  let correcto = false;
  try {
    // Si la carga inicial falló, se repite antes de cambiar nada: así la lista está completa.
    if (!cargada) {
      misiones = await api.obtenerMisiones();
      cargada = true;
    }
    misiones = await operacion();
    correcto = true;
    mostrarAviso(mensajeExito, 'exito');
  } catch (error) {
    console.error(error);
    mostrarAviso(error.message, 'error');
  }

  ocupada = false;
  marcarCargando(false);
  renderizar();
  return correcto;
}

/**
 * Pide las misiones a la API y las muestra.
 */
async function cargar() {
  const carga = ejecutar(() => misiones, '');
  renderizar(); // mientras llegan, se ve "Cargando misiones..."
  await carga;
}

/**
 * Cambia una misión en la API.
 * @param {string} id
 * @param {object} cambios - Solo los datos que cambian.
 * @param {string} mensajeExito
 * @returns {Promise<boolean>}
 */
function cambiarMision(id, cambios, mensajeExito) {
  return ejecutar(async () => {
    const nueva = await api.actualizarMision(id, cambios);
    return misiones.map((mision) => (mision.id === id ? nueva : mision));
  }, mensajeExito);
}

/**
 * Valida el formulario. setCustomValidity le da el mensaje al navegador, que bloquea el envío
 * y lo enseña en un globo junto al campo. Con un texto vacío, el campo vuelve a ser válido.
 * @returns {boolean} true si todo está bien.
 */
function validarFormulario() {
  const error = validarMision(misiones, campoTitulo.value, campoPrioridad.value, idEditada);
  campoTitulo.setCustomValidity(error);
  return error === '';
}

/**
 * Empieza a editar una misión: sube sus datos al formulario.
 * @param {string} id
 */
function empezarEdicion(id) {
  if (ocupada) return;

  idEditada = id;
  prepararFormulario(misiones.find((mision) => mision.id === id));
  campoTitulo.focus();
}

/**
 * Sale del modo edición y devuelve el foco al lápiz de esa misión (o al formulario, si ya no se ve).
 */
function terminarEdicion() {
  const lapiz = lista.querySelector(`[data-id="${idEditada}"] .mision-editar`);

  idEditada = null;
  prepararFormulario(null);
  (lapiz ?? campoTitulo).focus();
}

// Se valida en el click porque ocurre antes de que el navegador decida si envía el formulario
// (pulsar Enter en el campo también cuenta como un click en el botón).
botonAnadir.addEventListener('click', validarFormulario);

// Al corregir el título, el error desaparece
campoTitulo.addEventListener('input', () => campoTitulo.setCustomValidity(''));

// Crear una misión o guardar la que se está editando
formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  // Segunda comprobación, por si el formulario se envía sin pasar por el botón
  if (!validarFormulario()) {
    campoTitulo.reportValidity();
    return;
  }

  const datos = { titulo: campoTitulo.value.trim(), prioridad: Number(campoPrioridad.value) };

  if (idEditada) {
    const guardada = await cambiarMision(idEditada, datos, 'Misión guardada');
    if (guardada && idEditada) terminarEdicion();
    return;
  }

  const creada = await ejecutar(
    async () => [...misiones, await api.crearMision(datos)],
    '¡Misión añadida!'
  );
  if (!creada) return; // el título se queda escrito para poder intentarlo otra vez

  // Una misión nueva está pendiente: si estamos viendo las completadas, no se vería.
  if (filtro === 'completadas') filtro = 'todas';

  // Lo mismo con la rareza y la búsqueda: las quitamos para que la misión nueva se vea seguro.
  rareza = 'todas';
  campoRareza.value = 'todas';
  busqueda = '';
  campoBusqueda.value = '';

  renderizar();
  prepararFormulario(null);
  campoTitulo.focus();
});

// Editar una misión
lista.addEventListener('click', (evento) => {
  const boton = evento.target.closest('.mision-editar');
  if (boton) empezarEdicion(boton.closest('.mision').dataset.id);
});

// Cancelar la edición, con la ✕ o con Escape
botonCancelar.addEventListener('click', terminarEdicion);
formulario.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && idEditada) terminarEdicion();
});

// Completar una misión (delegación de eventos: un solo escuchador para toda la lista)
lista.addEventListener('change', async (evento) => {
  if (!evento.target.matches('.mision-check')) return;

  const id = evento.target.closest('.mision').dataset.id;
  const completada = evento.target.checked;
  await cambiarMision(
    id,
    { completada },
    completada ? '¡Misión completada!' : 'La misión vuelve a estar pendiente'
  );

  // Al repintar, la casilla es nueva: le devolvemos el foco para no perderlo con el teclado.
  // Si el filtro la ha ocultado, el foco pasa al filtro activo.
  const casilla = lista.querySelector(`[data-id="${id}"] .mision-check`);
  if (casilla) {
    casilla.focus();
  } else {
    filtros.querySelector('[aria-pressed="true"]').focus();
  }
});

// Eliminar una misión
lista.addEventListener('click', async (evento) => {
  const boton = evento.target.closest('.mision-eliminar');
  if (!boton) return;

  const id = boton.closest('.mision').dataset.id;
  const eliminada = await ejecutar(async () => {
    await api.eliminarMision(id);
    return misiones.filter((mision) => mision.id !== id);
  }, 'Misión eliminada');
  if (!eliminada) return;

  if (id === idEditada) terminarEdicion(); // no se puede guardar una misión que ya no existe
  campoTitulo.focus();
});

// Cambiar de filtro
filtros.addEventListener('click', (evento) => {
  const boton = evento.target.closest('[data-filtro]');
  if (!boton) return;

  filtro = boton.dataset.filtro;
  renderizar();
});

// Filtrar por rareza
campoRareza.addEventListener('change', () => {
  rareza = campoRareza.value;
  renderizar();
});

// Buscar: el evento input salta con cada letra que se escribe o se borra
campoBusqueda.addEventListener('input', () => {
  busqueda = campoBusqueda.value;
  renderizar();
});

cargar();
