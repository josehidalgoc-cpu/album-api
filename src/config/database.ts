import { fileURLToPath } from 'node:url';
import type { DataSourceOptions } from 'typeorm';

// Carpeta dist/ como ruta normal. Con new URL(...).pathname, en Windows la ruta
// queda como /C:/.../Desarrollo%20de%20... y TypeORM no encuentra los archivos.
const dist = fileURLToPath(new URL('..', import.meta.url)).replaceAll('\\', '/');

// PASO 56: una sola configuración de la base para la app y la CLI de TypeORM
export function opcionesBD(env = process.env): DataSourceOptions {
  const produccion = env.NODE_ENV === 'production';
  return {
    type: 'postgres',
    ...(env.DATABASE_URL
      ? { url: env.DATABASE_URL, ssl: { rejectUnauthorized: false } }
      : {
          host: env.DB_HOST,
          port: Number(env.DB_PORT ?? 5432),
          username: env.DB_USER,
          password: env.DB_PASSWORD,
          database: env.DB_NAME,
        }),
    entities: [`${dist}**/*.entity.js`],
    migrations: [`${dist}migrations/*.js`],
    synchronize: !produccion, // en producción, SOLO migraciones
    migrationsRun: produccion, // aplica migraciones pendientes al arrancar
  };
}
