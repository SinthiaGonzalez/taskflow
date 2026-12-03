// Punto de entrada: guarda el estado, escucha los eventos y conecta la lógica con la interfaz.
import { crearMision, alternarCompletada, eliminarMision } from './tasks.js';
import { renderizarMisiones } from './ui.js';
import { cargarMisiones, guardarMisiones } from './storage.js';

let misiones = cargarMisiones();

const formulario = document.getElementById('form-mision');
const campoTitulo = document.getElementById('titulo-mision');
const campoPrioridad = document.getElementById('prioridad-mision');
const lista = document.getElementById('lista-misiones');

/**
 * Sustituye el estado por uno nuevo, lo guarda y vuelve a pintar.
 * Todos los cambios pasan por aquí, así que se guardan siempre.
 * @param {Array} nuevasMisiones
 */
function actualizar(nuevasMisiones) {
  misiones = nuevasMisiones;
  guardarMisiones(misiones);
  renderizarMisiones(misiones);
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
  lista.querySelector(`[data-id="${id}"] .mision-check`).focus();
});

// Eliminar una misión
lista.addEventListener('click', (evento) => {
  const boton = evento.target.closest('.mision-eliminar');
  if (!boton) return;

  const id = boton.closest('.mision').dataset.id;
  actualizar(eliminarMision(misiones, id));
  campoTitulo.focus();
});

renderizarMisiones(misiones);
