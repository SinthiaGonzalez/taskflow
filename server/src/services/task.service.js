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