import express from 'express';
import cors from 'cors';
import { PORT } from './config/env.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensaje: 'La API de TaskFlow funciona' });
});

app.listen(PORT, () => {
     console.log(`Servidor escuchando en http://localhost:${PORT}`);
});