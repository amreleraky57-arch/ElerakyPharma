import './env';
import {useSupabase} from '../lib/supabase';
import { randomUUID } from 'node:crypto';
import { db } from '../lib/db';
import { hashPassword } from '../lib/password';
async function main() {
 if(useSupabase())throw Error('Use npm run supabase:owner for Supabase Auth.');
 const email = (process.env.ADMIN_USERNAME || process.env.ADMIN_EMAIL || '').trim().toLowerCase();
 const password = process.env.ADMIN_PASSWORD || '';
 if ((!/^[a-z][a-z0-9_.-]{2,39}$/.test(email) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) || password.length < 14 || password.length > 128) throw new Error('Set ADMIN_USERNAME or ADMIN_EMAIL and ADMIN_PASSWORD (14–128 characters).');
 const pool=db();
 try {
  const hash=await hashPassword(password);
  await pool.query('INSERT INTO admins(id,email,password_hash) VALUES($1,$2,$3)',[randomUUID(),email,hash]);
  console.log('Admin created. Remove ADMIN_PASSWORD from the environment.');
 } finally { await pool.end(); }
}
main().catch(e => { console.error(e.message); process.exitCode=1; });

