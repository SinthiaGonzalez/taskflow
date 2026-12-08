import { Router } from 'express';
import { listarTareas, crearTarea  } from '../controllers/task.controller.js';

const router = Router();

router.get('/', listarTareas);
router.post('/', crearTarea);

export default router;