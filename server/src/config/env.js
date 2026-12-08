import 'dotenv/config';

if (!process.env.PORT) {
  throw new Error('Falta la variable PORT en el archivo .env');
}

export const PORT = process.env.PORT;