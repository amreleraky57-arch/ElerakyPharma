import './env';
import { readFileSync, readdirSync } from 'node:fs';
import { db } from '../lib/db';
async function main() {
 const pool = db(); const client = await pool.connect();
 try {
  await client.query('BEGIN');
  await client.query('SELECT pg_advisory_xact_lock(742061)');
  await client.query('CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())');
  for (const name of readdirSync('db').filter(n => /^\d+.*\.sql$/.test(n)).sort()) {
   const found = await client.query('SELECT 1 FROM schema_migrations WHERE name=$1',[name]);
   if (found.rowCount) continue;
   await client.query(readFileSync('db/'+name,'utf8'));
   await client.query('INSERT INTO schema_migrations(name) VALUES($1)',[name]); console.log('Applied',name);
  }
  await client.query('COMMIT');
 } catch (e) { await client.query('ROLLBACK'); throw e; }
 finally { client.release(); await pool.end(); }
}
main().catch(e => { console.error(e.message); process.exitCode=1; });

