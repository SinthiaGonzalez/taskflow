import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import { PORT } from './config/env.js';
import taskRoutes from './routes/task.routes.js';
import { manejarErrores } from './middlewares/error.middleware.js';
import { openapi } from './docs/openapi.js';
const app = express();

app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
  res.json({ mensaje: 'La API de TaskFlow funciona' });
});
app.use('/api/v1/tasks', taskRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapi));
app.use(manejarErrores);
app.listen(PORT, () => {
     console.log(`Servidor escuchando en http://localhost:${PORT}`);
});