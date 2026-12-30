import { NextResponse } from 'next/server';
import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import { currentAdmin, sameOrigin, login, logout, changePassword } from '@/lib/auth';
import { db } from '@/lib/db';
import { kinds, entrySchema, settingsSchema, type Kind } from '@/lib/model';
import { allEntries, getSettings } from '@/lib/content';
import { saveImage } from '@/lib/storage';
export const runtime='nodejs';
export const dynamic='force-dynamic';
type Context={params:Promise<{action:string[]}>};
const reply=(data:unknown,status=200)=>NextResponse.json(data,{status,headers:{'Cache-Control':'no-store'}});
const uuid=z.string().uuid();
async function body(req:Request,max=100000) {
 const reader=req.body?.getReader(); if (!reader) throw new Error('Invalid request');
 const chunks:Uint8Array[]=[]; let size=0;
 while (true) {const {done,value}=await reader.read(); if(done) break; size+=value.length; if(size>max) {await reader.cancel(); throw new Error('Request too large');} chunks.push(value);}
 return Buffer.concat(chunks);
}
async function json(req:Request) { return JSON.parse((await body(req)).toString('utf8')); }
async function audit(id:string,action:string) { await db().query('INSERT INTO audit_events(admin_id,action) VALUES($1,$2)',[id,action]); }
function kindOf(s:string):Kind { if (!kinds.includes(s as Kind)) throw new Error('Invalid section'); return s as Kind; }
async function handle(req:Request,ctx:Context) {
 const {action}=await ctx.params; const [section,key]=action;
 try {
  if (req.method!=='GET' && !sameOrigin(req)) return reply({error:'Invalid origin'},403);
  if (section==='login' && req.method==='POST') {
   const v=z.object({email:z.union([z.string().email().max(254),z.string().regex(/^[a-zA-Z][a-zA-Z0-9_.-]{2,39}$/)]),password:z.string().min(1).max(128)}).parse(await json(req));
   const result=await login(v.email.trim().toLowerCase(),v.password,req);
   return result.status===200 ? reply({ok:true}) : reply({error:result.status===429?'Too many attempts. Try again later.':'Invalid email or password.'},result.status);
  }
  const admin=await currentAdmin(); if (!admin) return reply({error:'Sign in required'},401);
  if (section==='logout' && req.method==='POST') {await logout(); return reply({ok:true});}
  if (section==='password' && req.method==='POST') {
   const v=z.object({current:z.string().min(1).max(128),next:z.string().min(14).max(128)}).parse(await json(req));
   if (!await changePassword(admin.id,v.current,v.next)) return reply({error:'Current password is incorrect.'},400);
   await audit(admin.id,'password changed'); return reply({ok:true});
  }
  if (section==='settings') {
   if (req.method==='GET') return reply(await getSettings());
   if (req.method==='PUT') {
    const v=settingsSchema.parse(await json(req));
    if (!v.phone || !v.maps || !v.heroTitle_ar || !v.heroTitle_en) return reply({error:'Phone and map link are required.'},400);
    await db().query("INSERT INTO settings(key,value) VALUES('site',$1) ON CONFLICT(key) DO UPDATE SET value=EXCLUDED.value",[JSON.stringify(v)]);
    await audit(admin.id,'settings updated'); return reply({ok:true});
   }
  }
  if (section==='media') {
   if (req.method==='GET') {
    const r=await db().query('SELECT id,alt_en,alt_ar,created_at FROM media ORDER BY created_at DESC LIMIT 200'); return reply(r.rows);
   }
   if (req.method==='POST') {
    const bytes=await body(req,6*1024*1024);
    const form=await new Response(new Uint8Array(bytes),{headers:{'Content-Type':req.headers.get('content-type') || ''}}).formData();
    const file=form.get('file'); if (!(file instanceof File)) return reply({error:'Select an image.'},400);
    if (form.get('authentic')!=='true') return reply({error:'Confirm the photo is authentic and authorized.'},400);
    const altEn=z.string().trim().min(1).max(180).parse(form.get('alt_en') || ''); const altAr=z.string().trim().min(1).max(180).parse(form.get('alt_ar') || '');
    const id=await saveImage(file,altEn,altAr); await audit(admin.id,'image uploaded'); return reply({id});
   }
   if (req.method==='PUT' && key) {
    uuid.parse(key);
    const v=z.object({alt_en:z.string().trim().min(1).max(180),alt_ar:z.string().trim().min(1).max(180)}).parse(await json(req));
    const r=await db().query('UPDATE media SET alt_en=$1,alt_ar=$2 WHERE id=$3 RETURNING id',[v.alt_en,v.alt_ar,key]);
    if (!r.rowCount) return reply({error:'Image not found.'},404);
    await audit(admin.id,'image descriptions updated'); return reply({ok:true});
   }
   if (req.method==='DELETE' && key) {
    uuid.parse(key);
    const used=await db().query("SELECT 1 FROM entries WHERE $1 IN (data->>'image',data->>'image2',data->>'image3') LIMIT 1",[key]);
    if (used.rowCount) return reply({error:'Image is used by an entry.'},409);
    const r=await db().query('DELETE FROM media WHERE id=$1 RETURNING object_key',[key]);
    if (r.rows[0]?.object_key) {
     const {deleteObject}=await import('@/lib/storage'); await deleteObject(r.rows[0].object_key);
    }
    await audit(admin.id,'image deleted'); return reply({ok:true});
   }
  }
  if ((kinds as readonly string[]).includes(section)) {
   const kind=kindOf(section);
   if (req.method==='GET') return reply(await allEntries(kind));
   if (req.method==='POST' || req.method==='PUT') {
    const v=entrySchema.parse(await json(req));
    if (v.visible && !v.reviewed) return reply({error:'Confirm publication review and required approvals first.'},400);
    if (kind==='gallery' && v.visible && !v.data.image) return reply({error:'Select an authorized pharmacy photo before publishing.'},400);
    if (kind==='products' && v.data.price && Number(v.data.price)<0) return reply({error:'Invalid price'},400);
    if (v.data.link && !/^https:\/\//i.test(v.data.link)) return reply({error:'Use an HTTPS link.'},400);
    const images=[v.data.image, v.data.image2, v.data.image3].filter(Boolean);
    if((v.data.image2 || v.data.image3) && (kind!=='products'||!v.data.image) || new Set(images).size!==images.length) return reply({error:'Check the required fields and formats.'},400);
    if (images.length && (await db().query('SELECT id FROM media WHERE id=ANY($1::uuid[])',[images])).rowCount!==images.length) return reply({error:'Image not found.'},400);
    if (kind==='products' && v.data.category && !(await db().query("SELECT 1 FROM entries WHERE kind='categories' AND slug=$1",[v.data.category])).rowCount) return reply({error:'Category not found.'},400);
    if (req.method==='PUT') {
     uuid.parse(key);
     if (kind==='categories') {
      const old=await db().query("SELECT slug FROM entries WHERE id=$1 AND kind='categories'",[key]);
      if (old.rows[0] && old.rows[0].slug!==v.slug && (await db().query("SELECT 1 FROM entries WHERE kind='products' AND data->>'category'=$1 LIMIT 1",[old.rows[0].slug])).rowCount) return reply({error:'Move products before changing this category URL.'},409);
     }
     const r=await db().query('UPDATE entries SET slug=$1,data=$2,visible=$3,featured=$4,sort_order=$5,updated_at=now() WHERE id=$6 AND kind=$7 RETURNING id',[v.slug,JSON.stringify(v.data),v.visible,v.featured,v.sort_order,key,kind]);
     if (!r.rowCount) return reply({error:'Entry not found.'},404);
    } else await db().query('INSERT INTO entries(id,kind,slug,data,visible,featured,sort_order) VALUES($1,$2,$3,$4,$5,$6,$7)',[randomUUID(),kind,v.slug,JSON.stringify(v.data),v.visible,v.featured,v.sort_order]);
    await audit(admin.id,kind+(v.visible?' reviewed and published':' saved')); return reply({ok:true});
   }
   if (req.method==='DELETE' && key) {
    uuid.parse(key);
    if (kind==='categories') {
     const r=await db().query("SELECT slug FROM entries WHERE id=$1 AND kind='categories'",[key]);
     if (r.rows[0] && (await db().query("SELECT 1 FROM entries WHERE kind='products' AND data->>'category'=$1 LIMIT 1",[r.rows[0].slug])).rowCount) return reply({error:'Move products before deleting this category.'},409);
    }
    await db().query('DELETE FROM entries WHERE id=$1 AND kind=$2',[key,kind]); await audit(admin.id,kind+' deleted'); return reply({ok:true});
   }
  }
  return reply({error:'Not found'},404);
 } catch(e) {
  if (e instanceof z.ZodError || e instanceof SyntaxError) return reply({error:'Check the required fields and formats.'},400);
  if ((e as {code?:string}).code==='23505') return reply({error:'This URL already exists.'},409);
  if (e instanceof Error && ['Request too large','Use a JPEG, PNG or WebP image up to 5 MB.'].includes(e.message)) return reply({error:e.message},400);
  console.error('Admin request failed',e instanceof Error ? e.message : 'unknown error');
  return reply({error:'Unable to complete the request. Check server configuration.'},500);
 }
}
export { handle as GET, handle as POST, handle as PUT, handle as DELETE };

