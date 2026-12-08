import { Router } from 'express';
import { listarTareas } from '../controllers/task.controller.js';

const router = Router();

router.get('/', listarTareas);

export default router;