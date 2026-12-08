export function manejarErrores(err, req, res, next) {
  if (err.message === 'NOT_FOUND') {
    return res.status(404).json({ error: 'Misión no encontrada' });
  }

  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
}