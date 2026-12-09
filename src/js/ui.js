// Pintado de la interfaz: convierte los datos en HTML a partir de la plantilla.

import { RAREZAS } from './tasks.js';

const lista = document.getElementById('lista-misiones');
const plantilla = document.getElementById('plantilla-mision');
const estadoVacio = document.getElementById('estado-vacio');
const botonesFiltro = document.querySelectorAll('[data-filtro]');
const statTotal = document.getElementById('stat-total');
const statPendientes = document.getElementById('stat-pendientes');
const statCompletadas = document.getElementById('stat-completadas');
const barraProgreso = document.getElementById('barra-progreso');
const textoProgreso = document.getElementById('texto-progreso');
const medallonProgreso = document.getElementById('medallon-progreso');
const porcentajeProgreso = document.getElementById('porcentaje-progreso');
const totalMedallon = document.getElementById('total-medallon');
const formulario = document.getElementById('form-mision');
const campoTitulo = document.getElementById('titulo-mision');
const campoPrioridad = document.getElementById('prioridad-mision');
const etiquetaTitulo = document.getElementById('etiqueta-titulo');
const iconoGuardar = document.getElementById('icono-guardar');
const textoGuardar = document.getElementById('texto-guardar');
const botonCancelar = document.getElementById('cancelar-edicion');
const contadores = document.querySelectorAll('[data-contador]');
const aviso = document.getElementById('aviso');

const DURACION_AVISO = { exito: 3000, error: 6000 }; // milisegundos
let temporizadorAviso;

/**
 * Muestra un aviso en la parte de abajo. Los de éxito y error desaparecen solos.
 * @param {string} texto - Con un texto vacío, el aviso se oculta.
 * @param {'carga'|'exito'|'error'} tipo
 */
export function mostrarAviso(texto, tipo) {
  clearTimeout(temporizadorAviso);
  aviso.textContent = texto;
  aviso.dataset.tipo = tipo;

  if (DURACION_AVISO[tipo]) {
    temporizadorAviso = setTimeout(() => (aviso.textContent = ''), DURACION_AVISO[tipo]);
  }
}

/**
 * Indica a los lectores de pantalla que la lista se está actualizando.
 * @param {boolean} cargando
 */
export function marcarCargando(cargando) {
  lista.setAttribute('aria-busy', String(cargando));
}

/**
 * Pinta la lista de misiones. Si está vacía, muestra el mensaje indicado.
 * @param {Array} misiones - Misiones que se muestran.
 * @param {string} mensajeVacio - Texto para cuando no hay nada que mostrar.
 */
export function renderizarMisiones(misiones, mensajeVacio) {
  lista.replaceChildren(...misiones.map(crearElementoMision));
  estadoVacio.textContent = mensajeVacio;
  estadoVacio.hidden = misiones.length > 0;
}

/**
 * Actualiza los números del panel, la barra, el anillo del medallón y los contadores de las pestañas.
 * @param {{total: number, pendientes: number, completadas: number, porcentaje: number}} estadisticas
 */
export function renderizarEstadisticas({ total, pendientes, completadas, porcentaje }) {
  statTotal.textContent = total;
  statPendientes.textContent = pendientes;
  statCompletadas.textContent = completadas;
  barraProgreso.value = porcentaje;
  barraProgreso.textContent = `${porcentaje}%`;
  textoProgreso.textContent = `${porcentaje}% completado`;

  // El anillo se dibuja en CSS a partir de la variable --progreso (ver anillo-progreso en input.css)
  medallonProgreso.style.setProperty('--progreso', porcentaje);
  porcentajeProgreso.textContent = `${porcentaje}%`;
  totalMedallon.textContent = total;

  // Número entre paréntesis en cada pestaña: "Todas (3)", "Pendientes (2)"...
  const valores = { todas: total, pendientes, completadas };
  contadores.forEach((contador) => {
    contador.textContent = `(${valores[contador.dataset.contador]})`;
  });
}

/**
 * Marca como pulsado el botón del filtro activo y desmarca el resto.
 * @param {string} filtro - Filtro activo.
 */
export function marcarFiltroActivo(filtro) {
  botonesFiltro.forEach((boton) => {
    boton.setAttribute('aria-pressed', String(boton.dataset.filtro === filtro));
  });
}

/**
 * Pone el formulario en modo "editar" con los datos de una misión, o en modo "añadir" y vacío.
 * @param {object|null} mision - La misión que se edita, o null para volver a añadir.
 */
export function prepararFormulario(mision) {
  formulario.reset();
  campoTitulo.setCustomValidity('');

  if (mision) {
    campoTitulo.value = mision.titulo;
    campoPrioridad.value = mision.prioridad;
  }

  etiquetaTitulo.textContent = mision ? 'Editar misión' : 'Nueva misión';
  iconoGuardar.textContent = mision ? '✓' : '+';
  textoGuardar.textContent = mision ? 'Guardar' : 'Añadir';
  botonCancelar.hidden = !mision;
}

/**
 * Crea el <li> de una misión copiando la plantilla y rellenándola.
 * @param {object} mision - Una misión.
 * @returns {HTMLLIElement}
 */
function crearElementoMision(mision) {
  const copia = plantilla.content.cloneNode(true);
  const elemento = copia.querySelector('.mision');

  elemento.dataset.id = mision.id;
  elemento.dataset.prioridad = mision.prioridad;
  copia.querySelector('.mision-check').checked = mision.completada;
  copia.querySelector('.mision-titulo').textContent = mision.titulo;
  copia.querySelector('.mision-prioridad').textContent = RAREZAS[mision.prioridad];
  copia
    .querySelector('.mision-editar')
    .setAttribute('aria-label', `Editar misión: ${mision.titulo}`);
  copia
    .querySelector('.mision-eliminar')
    .setAttribute('aria-label', `Eliminar misión: ${mision.titulo}`);

  return elemento;
}
