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

/**
 * Pinta la lista completa de misiones y muestra u oculta el estado vacío.
 * @param {Array} misiones - Misiones que se muestran.
 */
export function renderizarMisiones(misiones) {
  lista.replaceChildren(...misiones.map(crearElementoMision));
  estadoVacio.hidden = misiones.length > 0;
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
