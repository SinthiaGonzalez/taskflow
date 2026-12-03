// Punto de entrada: guarda el estado, escucha los eventos y conecta la lógica con la interfaz.
import {
  crearMision,
  alternarCompletada,
  eliminarMision,
  filtrarMisiones,
  calcularEstadisticas,
} from './tasks.js';
import { renderizarMisiones, renderizarEstadisticas, marcarFiltroActivo } from './ui.js';
import { cargarMisiones, guardarMisiones } from './storage.js';

const MENSAJES_VACIO = {
  todas: 'Tu diario está vacío. ¡Añade tu primera misión!',
  pendientes: '¡Ninguna misión pendiente! Buen trabajo.',
  completadas: 'Aún no has completado ninguna misión.',
};

let misiones = cargarMisiones();
let filtro = 'todas';

const formulario = document.getElementById('form-mision');
const campoTitulo = document.getElementById('titulo-mision');
const campoPrioridad = document.getElementById('prioridad-mision');
const lista = document.getElementById('lista-misiones');
const filtros = document.querySelector('.filtros');

/**
 * Pinta toda la interfaz a partir del estado actual (misiones + filtro).
 */
function renderizar() {
  const mensaje = misiones.length === 0 ? MENSAJES_VACIO.todas : MENSAJES_VACIO[filtro];

  renderizarMisiones(filtrarMisiones(misiones, filtro), mensaje);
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

// Crear una misión
formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const titulo = campoTitulo.value.trim();
  if (!titulo) {
    campoTitulo.value = '';
    campoTitulo.focus();
    return;
  }

  // Una misión nueva está pendiente: si estamos viendo las completadas, no se vería.
  if (filtro === 'completadas') filtro = 'todas';

  actualizar([...misiones, crearMision(titulo, campoPrioridad.value)]);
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

renderizar();
