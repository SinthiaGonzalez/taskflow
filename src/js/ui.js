// Pintado de la interfaz: convierte los datos en HTML a partir de la plantilla.

const RAREZAS = {
  1: 'Común',
  2: 'Rara',
  3: 'Épica',
  4: 'Legendaria',
};

const lista = document.getElementById('lista-misiones');
const plantilla = document.getElementById('plantilla-mision');
const estadoVacio = document.getElementById('estado-vacio');
const botonesFiltro = document.querySelectorAll('[data-filtro]');
const statTotal = document.getElementById('stat-total');
const statPendientes = document.getElementById('stat-pendientes');
const statCompletadas = document.getElementById('stat-completadas');
const barraProgreso = document.getElementById('barra-progreso');
const textoProgreso = document.getElementById('texto-progreso');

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
 * Actualiza los números del panel y la barra de progreso.
 * @param {{total: number, pendientes: number, completadas: number, porcentaje: number}} estadisticas
 */
export function renderizarEstadisticas({ total, pendientes, completadas, porcentaje }) {
  statTotal.textContent = total;
  statPendientes.textContent = pendientes;
  statCompletadas.textContent = completadas;
  barraProgreso.value = porcentaje;
  barraProgreso.textContent = `${porcentaje}%`;
  textoProgreso.textContent = `${porcentaje}% completado`;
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
    .querySelector('.mision-eliminar')
    .setAttribute('aria-label', `Eliminar misión: ${mision.titulo}`);

  return elemento;
}
