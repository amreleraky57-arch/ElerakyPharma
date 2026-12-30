import { currentAdmin } from '@/lib/auth';
import { db, configured } from '@/lib/db';
import { loadImage } from '@/lib/storage';
import sharp from 'sharp';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function GET(req:Request,{params}:{params:Promise<{id:string}>}) {
 const {id}=await params;
 if (!configured() || !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(id)) return new Response(null,{status:404});
 const published=(await db().query("SELECT 1 FROM entries WHERE visible=true AND $1 IN (data->>'image',data->>'image2',data->>'image3') LIMIT 1",[id])).rowCount;
 if (!published && !await currentAdmin()) return new Response(null,{status:404});
 const bytes=await loadImage(id); if (!bytes) return new Response(null,{status:404});
 const width=Number(new URL(req.url).searchParams.get('w'));
 const output=[480,800,1200,1600].includes(width)?await sharp(bytes).resize({width,withoutEnlargement:true}).webp({quality:80}).toBuffer():bytes;
 return new Response(new Uint8Array(output),{headers:{'Content-Type':'image/webp','Cache-Control':published?'public, max-age=0, must-revalidate':'private, no-store','X-Content-Type-Options':'nosniff'}});
}

