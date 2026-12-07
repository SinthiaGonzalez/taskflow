// Punto de entrada: guarda el estado, escucha los eventos y conecta la lógica con la interfaz.
import {
  validarMision,
  crearMision,
  alternarCompletada,
  eliminarMision,
  filtrarMisiones,
  filtrarPorRareza,
  buscarMisiones,
  calcularEstadisticas,
} from './tasks.js';
import { renderizarMisiones, renderizarEstadisticas, marcarFiltroActivo } from './ui.js';
import { cargarMisiones, guardarMisiones } from './storage.js';

const MENSAJES_VACIO = {
  todas: 'Tu diario está vacío. ¡Añade tu primera misión!',
  pendientes: '¡Ninguna misión pendiente! Buen trabajo.',
  completadas: 'Aún no has completado ninguna misión.',
  busqueda: 'Ninguna misión coincide con lo que buscas.',
};

let misiones = cargarMisiones();
let filtro = 'todas';
let rareza = 'todas';
let busqueda = '';

const formulario = document.getElementById('form-mision');
const botonAnadir = formulario.querySelector('[type="submit"]');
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
  if (misiones.length === 0) mensaje = MENSAJES_VACIO.todas;
  else if (filtradas.length > 0) mensaje = MENSAJES_VACIO.busqueda;

  renderizarMisiones(visibles, mensaje);
  renderizarEstadisticas(calcularEstadisticas(misiones));
  marcarFiltroActivo(filtro);
}

/**
 * Sustituye las misiones por unas nuevas, las guarda y vuelve a pintar.
 * Todos los cambios pasan por aquí, así que se guardan siempre.
 * @param {Array} nuevasMisiones
 */
function actualizar(nuevasMisiones) {
  misiones = nuevasMisiones;
  guardarMisiones(misiones);
  renderizar();
}

/**
 * Valida el formulario. setCustomValidity le da el mensaje al navegador, que bloquea el envío
 * y lo enseña en un globo junto al campo. Con un texto vacío, el campo vuelve a ser válido.
 * @returns {boolean} true si todo está bien.
 */
function validarFormulario() {
  const error = validarMision(misiones, campoTitulo.value, campoPrioridad.value);
  campoTitulo.setCustomValidity(error);
  return error === '';
}

// Se valida en el click porque ocurre antes de que el navegador decida si envía el formulario
// (pulsar Enter en el campo también cuenta como un click en el botón).
botonAnadir.addEventListener('click', validarFormulario);

// Al corregir el título, el error desaparece
campoTitulo.addEventListener('input', () => campoTitulo.setCustomValidity(''));

// Crear una misión
formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();

  // Segunda comprobación, por si el formulario se envía sin pasar por el botón
  if (!validarFormulario()) {
    campoTitulo.reportValidity();
    return;
  }

  // Una misión nueva está pendiente: si estamos viendo las completadas, no se vería.
  if (filtro === 'completadas') filtro = 'todas';

  // Lo mismo con la rareza y la búsqueda: las quitamos para que la misión nueva se vea seguro.
  rareza = 'todas';
  campoRareza.value = 'todas';
  busqueda = '';
  campoBusqueda.value = '';

  actualizar([...misiones, crearMision(campoTitulo.value, campoPrioridad.value)]);
  formulario.reset();
  campoTitulo.focus();
});

// Completar una misión (delegación de eventos: un solo escuchador para toda la lista)
lista.addEventListener('change', (evento) => {
  if (!evento.target.matches('.mision-check')) return;

  const id = evento.target.closest('.mision').dataset.id;
  actualizar(alternarCompletada(misiones, id));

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
lista.addEventListener('click', (evento) => {
  const boton = evento.target.closest('.mision-eliminar');
  if (!boton) return;

  const id = boton.closest('.mision').dataset.id;
  actualizar(eliminarMision(misiones, id));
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

renderizar();
