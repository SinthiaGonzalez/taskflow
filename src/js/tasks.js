// Lógica de las misiones.
// Funciones puras: reciben datos y devuelven datos nuevos, sin tocar el DOM
// ni modificar el array original.

const TITULO_MINIMO = 3;
const TITULO_MAXIMO = 100;

export const RAREZAS = {
  1: 'Común',
  2: 'Rara',
  3: 'Épica',
  4: 'Legendaria',
};

const PRIORIDADES = Object.keys(RAREZAS).map(Number);

/**
 * Comprueba si los datos de una misión son correctos antes de crearla o editarla.
 * @param {Array} misiones - Lista actual, para detectar misiones repetidas.
 * @param {string} titulo - Texto de la misión.
 * @param {number|string} prioridad - 1 Común, 2 Rara, 3 Épica, 4 Legendaria.
 * @param {string|null} idEditada - Id de la misión que se edita, o null si es nueva.
 * @returns {string} Mensaje de error, o un texto vacío si todo está bien.
 */
export function validarMision(misiones, titulo, prioridad, idEditada = null) {
  const limpio = titulo.trim();

  if (!limpio) return 'Escribe un título para la misión.';
  if (limpio.length < TITULO_MINIMO) return `El título necesita al menos ${TITULO_MINIMO} caracteres.`;
  if (limpio.length > TITULO_MAXIMO) return `El título no puede pasar de ${TITULO_MAXIMO} caracteres.`;
  if (!PRIORIDADES.includes(Number(prioridad))) return 'Elige una rareza de la lista.';

  // Solo cuentan las pendientes: una misión ya completada se puede volver a crear.
  // Al editar, la misión no se compara consigo misma.
  const editada = misiones.find((mision) => mision.id === idEditada);
  const repetida =
    !editada?.completada &&
    misiones.some(
      (mision) =>
        mision.id !== idEditada &&
        !mision.completada &&
        normalizar(mision.titulo) === normalizar(limpio)
    );
  if (repetida) return 'Ya tienes una misión pendiente con ese título.';

  return '';
}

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
 * Cambia el título y la rareza de una misión. El resto de sus datos se conserva.
 * @param {Array} misiones - Lista actual.
 * @param {string} id - Id de la misión que se edita.
 * @param {string} titulo - Título nuevo.
 * @param {number|string} prioridad - Rareza nueva.
 * @returns {Array} Lista nueva con esa misión cambiada.
 */
export function editarMision(misiones, id, titulo, prioridad) {
  return misiones.map((mision) =>
    mision.id === id
      ? { ...mision, titulo: titulo.trim(), prioridad: Number(prioridad) }
      : mision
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
 * Devuelve solo las misiones de una rareza.
 * El desplegable da un texto ("3") y la misión guarda un número (3): Number() los iguala.
 * @param {Array} misiones - Lista en la que se filtra.
 * @param {'todas'|'1'|'2'|'3'|'4'} rareza - Valor elegido en el desplegable.
 * @returns {Array}
 */
export function filtrarPorRareza(misiones, rareza) {
  if (rareza === 'todas') return misiones;
  return misiones.filter((mision) => mision.prioridad === Number(rareza));
}

/**
 * Prepara un texto para compararlo: sin espacios a los lados, en minúsculas y sin tildes.
 * normalize('NFD') separa cada letra de su tilde ("á" → "a" + "´") y replace quita las tildes.
 * @param {string} texto
 * @returns {string}
 */
function normalizar(texto) {
  return texto.trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

/**
 * Devuelve solo las misiones cuyo título contiene el texto buscado.
 * Con el texto vacío las devuelve todas.
 * @param {Array} misiones - Lista en la que se busca.
 * @param {string} texto - Lo que ha escrito el usuario.
 * @returns {Array}
 */
export function buscarMisiones(misiones, texto) {
  const buscado = normalizar(texto);
  return misiones.filter((mision) => normalizar(mision.titulo).includes(buscado));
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
