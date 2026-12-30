import { Pool } from 'pg';
import {privateSchema} from './supabase';
const globalDb = globalThis as unknown as { pool?: Pool };
export function db(): Pool {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required');
  if (!globalDb.pool) {
   const url=new URL(process.env.DATABASE_URL);
   const remote=/\.supabase\.(com|co)$/.test(url.hostname);
   if(remote){
    const ref='bdrwrlnzxmbaeharjhym';
    if(!(url.hostname==='db.'+ref+'.supabase.co'||(url.hostname.endsWith('.pooler.supabase.com')&&url.username==='postgres.'+ref))||url.port==='6543')throw Error('Use the pharmacy direct or session pooler connection');
    url.searchParams.set('sslmode','verify-full');
   }
   globalDb.pool = new Pool({ connectionString: url.toString(),
    ...(privateSchema()?{onConnect:async(client:import('pg').ClientBase)=>{await client.query('SET search_path TO eleraky')}}:{}), max: 5, connectionTimeoutMillis: 5000, idleTimeoutMillis: 30000 });
  }
  return globalDb.pool;
}
export const configured = () => Boolean(process.env.DATABASE_URL);

