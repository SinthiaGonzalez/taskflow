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

