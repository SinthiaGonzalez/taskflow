import express from 'express';
import cors from 'cors';
import { PORT } from './config/env.js';
import taskRoutes from './routes/task.routes.js';
const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensaje: 'La API de TaskFlow funciona' });
});
app.use('/api/v1/tasks', taskRoutes);
app.listen(PORT, () => {
     console.log(`Servidor escuchando en http://localhost:${PORT}`);
});