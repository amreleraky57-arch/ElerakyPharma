import {useSupabase,ownerEmail,signInOwner,supabaseRequest} from './supabase';
import { cookies } from 'next/headers';
import { randomBytes, createHash } from 'node:crypto';
import { db } from './db';
import { tokenHash, verifyPassword, hashPassword } from './password';
const cookieName='eleraky_session';
export async function currentAdmin():Promise<{id:string;email:string}|null> {
 const token=(await cookies()).get(cookieName)?.value;
 if (!token || !/^[a-f0-9]{64}$/.test(token) || !process.env.DATABASE_URL) return null;
 const r=await db().query('SELECT a.id,a.email FROM sessions s JOIN admins a ON a.id=s.admin_id WHERE s.token_hash=$1 AND s.expires_at>now() AND ($2::text IS NULL OR a.email=$2)',[tokenHash(token),useSupabase()?ownerEmail():null]);
 return r.rows[0] || null;
}
export function sameOrigin(req:Request) {
 const origin=req.headers.get('origin');
 if (!origin) return false;
 try {
  const expected=process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : new URL(req.url).origin;
  return new URL(origin).origin===expected && origin!=='null';
 } catch { return false; }
}
export async function login(email:string,password:string,req:Request) {
 const ip=process.env.TRUST_PROXY==='true' ? (req.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim() : 'shared';
 const key=createHash('sha256').update(ip).digest('hex');
 const limit=await db().query(`INSERT INTO login_limits(key,attempts,reset_at) VALUES($1,1,now()+interval '15 minutes')
 ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN login_limits.reset_at<now() THEN 1 ELSE login_limits.attempts+1 END,
 reset_at=CASE WHEN login_limits.reset_at<now() THEN now()+interval '15 minutes' ELSE login_limits.reset_at END RETURNING attempts`,[key]);
 if (limit.rows[0].attempts>10) return {status:429};
 let adminId:string;
 if(useSupabase()){
  const verified=await signInOwner(email,password);
  if(!verified)return {status:401};
  const owner=await db().query("INSERT INTO admins(id,email,password_hash) VALUES($1,$2,'external') ON CONFLICT DO NOTHING RETURNING id",[verified.id,email]);
  if(!owner.rowCount && !(await db().query("SELECT 1 FROM admins WHERE id=$1 AND email=$2 AND password_hash='external'",[verified.id,email])).rowCount)return {status:401};
  adminId=verified.id;
 } else {
  const r=await db().query('SELECT id,password_hash FROM admins WHERE email=$1',[email.toLowerCase()]);
  // Equalize the expensive hash operation for unknown accounts.
  const stored=r.rows[0]?.password_hash || 'scrypt:00000000000000000000000000000000:'+'00'.repeat(64);
  const valid=await verifyPassword(password,stored);
  if (!r.rows[0] || !valid) return {status:401};
  adminId=r.rows[0].id;
 }
 const token=randomBytes(32).toString('hex');
 await db().query("INSERT INTO sessions(token_hash,admin_id,expires_at) VALUES($1,$2,now()+interval '12 hours')",[tokenHash(token),adminId]);
 await db().query('DELETE FROM login_limits WHERE key=$1',[key]);
 (await cookies()).set(cookieName,token,{httpOnly:true,secure:process.env.NODE_ENV==='production' && (process.env.SITE_URL || '').startsWith('https:'),sameSite:'strict',path:'/',maxAge:43200});
 return {status:200};
}
export async function logout() {
 const jar=await cookies(); const token=jar.get(cookieName)?.value;
 if (token) await db().query('DELETE FROM sessions WHERE token_hash=$1',[tokenHash(token)]);
 jar.delete(cookieName);
}
export async function changePassword(id:string,current:string,next:string) {
 if(useSupabase()){
  const verified=await signInOwner(ownerEmail(),current);
  if(!verified||verified.id!==id)return false;
  const response=await supabaseRequest('user',{password:next},verified.accessToken);
  if(!response.ok)return false;
  await db().query('DELETE FROM sessions WHERE admin_id=$1',[id]);
  (await cookies()).delete(cookieName);
  return true;
 }
 const r=await db().query('SELECT password_hash FROM admins WHERE id=$1',[id]);
 if (!r.rows[0] || !await verifyPassword(current,r.rows[0].password_hash)) return false;
 const hash=await hashPassword(next);
 const client=await db().connect();
 try {
  await client.query('BEGIN');
  await client.query('UPDATE admins SET password_hash=$1 WHERE id=$2',[hash,id]);
  await client.query('DELETE FROM sessions WHERE admin_id=$1',[id]);
  await client.query('COMMIT');
 } catch(e) { await client.query('ROLLBACK'); throw e; } finally { client.release(); }
 (await cookies()).delete(cookieName); return true;
}

