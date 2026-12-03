// Persistencia: guarda y lee las misiones en LocalStorage.
// Es el único archivo que sabe dónde se guardan los datos: en la Fase 3
// se sustituirá por llamadas al servidor sin tocar el resto de la app.

const CLAVE = 'taskflow:misiones';

/**
 * Lee las misiones guardadas.
 * Si no hay nada o los datos están dañados, devuelve una lista vacía.
 * @returns {Array}
 */
export function cargarMisiones() {
  try {
    const guardado = localStorage.getItem(CLAVE);
    const misiones = guardado ? JSON.parse(guardado) : [];
    return Array.isArray(misiones) ? misiones : [];
  } catch (error) {
    console.error('No se pudieron cargar las misiones:', error);
    return [];
  }
}

/**
 * Guarda la lista completa de misiones.
 * @param {Array} misiones
 */
export function guardarMisiones(misiones) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(misiones));
  } catch (error) {
    console.error('No se pudieron guardar las misiones:', error);
  }
}
