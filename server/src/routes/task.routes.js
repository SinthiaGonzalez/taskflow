import { Router } from 'express';
import { listarTareas, crearTarea, actualizarTarea, eliminarTarea } from '../controllers/task.controller.js';

const router = Router();

router.get('/', listarTareas);
router.post('/', crearTarea);
router.patch('/:id', actualizarTarea);
router.delete('/:id', eliminarTarea);

export default router;