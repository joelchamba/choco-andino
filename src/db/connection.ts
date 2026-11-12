import { neon } from '@neondatabase/serverless';

let _sql: ReturnType<typeof neon> | null = null;

export function hasDb(): boolean {
  return !!process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0;
}

export function getDb() {
  if (!_sql) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error(
        'Variable de entorno DATABASE_URL no configurada. ' +
        'Agrega la URL de conexión de Neon en las variables de entorno de Vercel.'
      );
    }
    _sql = neon(connectionString);
  }
  return _sql;
}

export async function query(strings: TemplateStringsArray, ...values: any[]) {
  const sql = getDb();
  return sql(strings, ...values);
}
