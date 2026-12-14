export function manejarErrores(err, req, res, next) {
  if (err.message === 'NOT_FOUND') {
    return res.status(404).json({ error: 'Misión no encontrada' });
  }

  if (err.message === 'DUPLICADA') {
    return res.status(409).json({ error: 'Ya tienes una misión pendiente con ese título' });
  }

  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
}