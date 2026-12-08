import * as taskService from '../services/task.service.js';

const ERROR_TITULO = 'El título debe tener entre 1 y 100 caracteres';
const ERROR_PRIORIDAD = 'La prioridad debe ser un número del 1 al 4';
const ERROR_COMPLETADA = 'El campo completada debe ser true o false';

function esTituloValido(titulo) {
  return typeof titulo === 'string' && titulo.trim() !== '' && titulo.trim().length <= 100;
}

function esPrioridadValida(prioridad) {
  return Number.isInteger(prioridad) && prioridad >= 1 && prioridad <= 4;
}

export function listarTareas(req, res) {
  const tareas = taskService.obtenerTodas();
  res.json(tareas);
}

export function crearTarea(req, res) {
  const { titulo, prioridad } = req.body ?? {};

  if (!esTituloValido(titulo)) {
    return res.status(400).json({ error: ERROR_TITULO });
  }

  if (!esPrioridadValida(prioridad)) {
    return res.status(400).json({ error: ERROR_PRIORIDAD });
  }

  const tarea = taskService.crearTarea({ titulo: titulo.trim(), prioridad });
  res.status(201).json(tarea);
}

export function actualizarTarea(req, res) {
  const { titulo, prioridad, completada } = req.body ?? {};
  const cambios = {};

  if (titulo !== undefined) {
    if (!esTituloValido(titulo)) {
      return res.status(400).json({ error: ERROR_TITULO });
    }
    cambios.titulo = titulo.trim();
  }

  if (prioridad !== undefined) {
    if (!esPrioridadValida(prioridad)) {
      return res.status(400).json({ error: ERROR_PRIORIDAD });
    }
    cambios.prioridad = prioridad;
  }

  if (completada !== undefined) {
    if (typeof completada !== 'boolean') {
      return res.status(400).json({ error: ERROR_COMPLETADA });
    }
    cambios.completada = completada;
  }

  if (Object.keys(cambios).length === 0) {
    return res.status(400).json({ error: 'No has enviado ningún cambio' });
  }

  const tarea = taskService.actualizarTarea(req.params.id, cambios);
  res.json(tarea);
}

export function eliminarTarea(req, res) {
  taskService.eliminarTarea(req.params.id);
  res.status(204).send();
}
