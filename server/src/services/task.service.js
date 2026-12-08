const tareas = [
  {
    id: '1',
    titulo: 'Derrotar al dragón',
    completada: false,
    prioridad: 4,
    creadaEn: new Date().toISOString(),
  },
];

export function obtenerTodas() {
  return tareas;
}
export function crearTarea({ titulo, prioridad }) {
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

  Object.assign(tarea, cambios);
  return tarea;
}
