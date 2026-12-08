import * as taskService from '../services/task.service.js';

export function listarTareas(req, res) {
  const tareas = taskService.obtenerTodas();
  res.json(tareas);
}