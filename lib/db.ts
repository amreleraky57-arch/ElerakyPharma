import { Pool } from 'pg';
const globalDb = globalThis as unknown as { pool?: Pool };
export function db(): Pool {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required');
  if (!globalDb.pool) globalDb.pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 5, connectionTimeoutMillis: 5000, idleTimeoutMillis: 30000 });
  return globalDb.pool;
}
export const configured = () => Boolean(process.env.DATABASE_URL);

