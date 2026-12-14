const tareas = [
  {
    id: '1',
    titulo: 'Derrotar al dragón',
    completada: false,
    prioridad: 4,
    creadaEn: new Date().toISOString(),
  },
];

// Prepara un título para compararlo: sin espacios a los lados, en minúsculas y sin tildes.
function normalizar(texto) {
  return texto.trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

// Solo cuentan las misiones pendientes: una ya completada se puede volver a crear.
// Al editar, idEditada evita que la misión se compare consigo misma.
function hayPendienteConTitulo(titulo, idEditada = null) {
  return tareas.some(
    (tarea) =>
      tarea.id !== idEditada &&
      !tarea.completada &&
      normalizar(tarea.titulo) === normalizar(titulo)
  );
}

export function obtenerTodas() {
  return tareas;
}
export function crearTarea({ titulo, prioridad }) {
  if (hayPendienteConTitulo(titulo)) {
    throw new Error('DUPLICADA');
  }

  const tarea = {
    id: crypto.randomUUID(),
    titulo,
    completada: false,
    prioridad,
    creadaEn: new Date().toISOString(),
  };

  tareas.push(tarea);
  return tarea;
}

export function eliminarTarea(id) {
  const indice = tareas.findIndex((tarea) => tarea.id === id);

  if (indice === -1) {
    throw new Error('NOT_FOUND');
  }

  tareas.splice(indice, 1);
}

export function actualizarTarea(id, cambios) {
  const tarea = tareas.find((tarea) => tarea.id === id);

  if (!tarea) {
    throw new Error('NOT_FOUND');
  }

  const completada = cambios.completada ?? tarea.completada;
  if (cambios.titulo !== undefined && !completada && hayPendienteConTitulo(cambios.titulo, id)) {
    throw new Error('DUPLICADA');
  }

  Object.assign(tarea, cambios);
  return tarea;
}
