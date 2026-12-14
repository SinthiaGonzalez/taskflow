// Descripción de la API en formato OpenAPI. Swagger la lee para crear la página /api-docs.
// Si cambia una ruta o una validación, hay que cambiarla también aquí.

const respuestaError = (description, error) => ({
  description,
  content: {
    'application/json': {
      schema: { $ref: '#/components/schemas/Error' },
      example: { error },
    },
  },
});

const misionInexistente = respuestaError('La misión no existe', 'Misión no encontrada');
const misionDuplicada = respuestaError(
  'Ya hay una misión pendiente con ese título',
  'Ya tienes una misión pendiente con ese título'
);

const cuerpoMision = {
  'application/json': { schema: { $ref: '#/components/schemas/Mision' } },
};

// Propiedades que se repiten en varios esquemas
const titulo = {
  type: 'string',
  minLength: 3,
  maxLength: 100,
  example: 'Explorar la cueva',
};
const prioridad = {
  type: 'integer',
  minimum: 1,
  maximum: 4,
  description: '1 Común, 2 Rara, 3 Épica, 4 Legendaria',
  example: 2,
};
const completada = { type: 'boolean', example: true };

export const openapi = {
  openapi: '3.0.3',
  info: {
    title: 'TaskFlow API',
    version: '1.0.0',
    description:
      'API para gestionar las misiones de TaskFlow. Las misiones se guardan en memoria: se pierden al reiniciar el servidor. ' +
      'Las pruebas hechas desde esta página cambian las misiones de verdad.',
  },
  // "/" = el mismo servidor que muestra esta página, en local o publicado
  servers: [{ url: '/' }],
  tags: [{ name: 'Misiones' }],
  paths: {
    '/api/v1/tasks': {
      get: {
        tags: ['Misiones'],
        summary: 'Lista las misiones',
        responses: {
          200: {
            description: 'Lista de misiones',
            content: {
              'application/json': {
                schema: { type: 'array', items: { $ref: '#/components/schemas/Mision' } },
              },
            },
          },
        },
      },
      post: {
        tags: ['Misiones'],
        summary: 'Crea una misión',
        description:
          'No puede haber dos misiones pendientes con el mismo título, sin contar mayúsculas ni tildes.',
        requestBody: {
          required: true,
          content: {
            'application/json': { schema: { $ref: '#/components/schemas/MisionNueva' } },
          },
        },
        responses: {
          201: { description: 'Misión creada', content: cuerpoMision },
          400: respuestaError(
            'Los datos no son válidos',
            'El título debe tener entre 3 y 100 caracteres'
          ),
          409: misionDuplicada,
        },
      },
    },
    '/api/v1/tasks/{id}': {
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          description: 'Id de la misión',
          schema: { type: 'string' },
          example: '1',
        },
      ],
      patch: {
        tags: ['Misiones'],
        summary: 'Completa o edita una misión',
        description: 'Solo hay que enviar los datos que cambian, al menos uno.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CambiosMision' },
            },
          },
        },
        responses: {
          200: { description: 'Misión actualizada', content: cuerpoMision },
          400: respuestaError('Los datos no son válidos', 'No has enviado ningún cambio'),
          404: misionInexistente,
          409: misionDuplicada,
        },
      },
      delete: {
        tags: ['Misiones'],
        summary: 'Elimina una misión',
        responses: {
          204: { description: 'Misión eliminada' },
          404: misionInexistente,
        },
      },
    },
  },
  components: {
    schemas: {
      Mision: {
        type: 'object',
        required: ['id', 'titulo', 'completada', 'prioridad', 'creadaEn'],
        properties: {
          id: { type: 'string', example: 'c97e030d-7e90-482b-84a7-48b03353a760' },
          titulo,
          completada: { type: 'boolean', example: false },
          prioridad,
          creadaEn: { type: 'string', format: 'date-time' },
        },
      },
      MisionNueva: {
        type: 'object',
        required: ['titulo', 'prioridad'],
        properties: { titulo, prioridad },
      },
      CambiosMision: {
        type: 'object',
        minProperties: 1,
        properties: { titulo, prioridad, completada },
      },
      Error: {
        type: 'object',
        required: ['error'],
        properties: { error: { type: 'string' } },
      },
    },
  },
};
