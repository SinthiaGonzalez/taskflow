import * as taskService from '../services/task.service.js';

export function listarTareas(req, res) {
  const tareas = taskService.obtenerTodas();
  res.json(tareas);
}
export function crearTarea(req, res) {
  const { titulo, prioridad } = req.body ?? {};

  if (typeof titulo !== 'string' || titulo.trim() === '' || titulo.trim().length > 100) {
    return res.status(400).json({ error: 'El título debe tener entre 1 y 100 caracteres' });
  }

  if (!Number.isInteger(prioridad) || prioridad < 1 || prioridad > 4) {
    return res.status(400).json({ error: 'La prioridad debe ser un número del 1 al 4' });
  }

  const tarea = taskService.crearTarea({ titulo: titulo.trim(), prioridad });
  res.status(201).json(tarea);
}
export function eliminarTarea(req, res) {
  taskService.eliminarTarea(req.params.id);
  res.status(204).send();
}