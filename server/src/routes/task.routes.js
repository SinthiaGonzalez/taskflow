import { Router } from 'express';
import { listarTareas, crearTarea, eliminarTarea } from '../controllers/task.controller.js';

const router = Router();

router.get('/', listarTareas);
router.post('/', crearTarea);
router.delete('/:id', eliminarTarea);

export default router;