// Lógica de las misiones.
// Funciones puras: reciben datos y devuelven datos nuevos, sin tocar el DOM
// ni modificar el array original.

/**
 * Crea una misión nueva.
 * @param {string} titulo - Texto de la misión.
 * @param {number|string} prioridad - 1 Común, 2 Rara, 3 Épica, 4 Legendaria.
 * @returns {{id: string, titulo: string, completada: boolean, prioridad: number, creadaEn: string}}
 */
export function crearMision(titulo, prioridad) {
  return {
    id: crypto.randomUUID(),
    titulo: titulo.trim(),
    completada: false,
    prioridad: Number(prioridad),
    creadaEn: new Date().toISOString(),
  };
}

/**
 * Marca como completada una misión pendiente, o al revés.
 * @param {Array} misiones - Lista actual.
 * @param {string} id - Id de la misión que cambia.
 * @returns {Array} Lista nueva con esa misión cambiada.
 */
export function alternarCompletada(misiones, id) {
  return misiones.map((mision) =>
    mision.id === id ? { ...mision, completada: !mision.completada } : mision
  );
}

/**
 * Elimina una misión.
 * @param {Array} misiones - Lista actual.
 * @param {string} id - Id de la misión que se borra.
 * @returns {Array} Lista nueva sin esa misión.
 */
export function eliminarMision(misiones, id) {
  return misiones.filter((mision) => mision.id !== id);
}

/**
 * Devuelve solo las misiones que corresponden al filtro.
 * @param {Array} misiones - Lista completa.
 * @param {'todas'|'pendientes'|'completadas'} filtro
 * @returns {Array}
 */
export function filtrarMisiones(misiones, filtro) {
  if (filtro === 'pendientes') return misiones.filter((mision) => !mision.completada);
  if (filtro === 'completadas') return misiones.filter((mision) => mision.completada);
  return misiones;
}

/**
 * Calcula los números del panel de estadísticas.
 * @param {Array} misiones - Lista completa.
 * @returns {{total: number, pendientes: number, completadas: number, porcentaje: number}}
 */
export function calcularEstadisticas(misiones) {
  const total = misiones.length;
  const completadas = misiones.filter((mision) => mision.completada).length;
  const porcentaje = total === 0 ? 0 : Math.round((completadas / total) * 100);

  return { total, pendientes: total - completadas, completadas, porcentaje };
}
