import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import sharp from 'sharp';
import { randomUUID } from 'node:crypto';
import { db } from './db';
function client() {
 return new S3Client({region:process.env.S3_REGION || 'auto',
  ...(process.env.S3_ENDPOINT ? {endpoint:process.env.S3_ENDPOINT,forcePathStyle:true} : {}),
  ...(process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY ? {credentials:{accessKeyId:process.env.S3_ACCESS_KEY_ID,secretAccessKey:process.env.S3_SECRET_ACCESS_KEY}} : {})});
}
export async function saveImage(file:File,altEn:string,altAr:string) {
 if (!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size>5*1024*1024 || file.size===0) throw new Error('Use a JPEG, PNG or WebP image up to 5 MB.');
 const input=Buffer.from(await file.arrayBuffer());
 const metadata=await sharp(input,{limitInputPixels:25000000,failOn:'error'}).metadata().catch(()=>{throw new Error('Use a JPEG, PNG or WebP image up to 5 MB.')});
 if (!['jpeg','png','webp'].includes(metadata.format || '')) throw new Error('Use a JPEG, PNG or WebP image up to 5 MB.');
 const image=await sharp(input,{limitInputPixels:25000000,failOn:'error'}).rotate().resize({width:1600,height:1600,fit:'inside',withoutEnlargement:true}).webp({quality:82}).toBuffer();
 const id=randomUUID(); const bucket=process.env.S3_BUCKET;
 if (bucket) {
  const key='images/'+id+'.webp';
  await client().send(new PutObjectCommand({Bucket:bucket,Key:key,Body:image,ContentType:'image/webp'}));
  await db().query('INSERT INTO media(id,mime,object_key,alt_en,alt_ar) VALUES($1,$2,$3,$4,$5)',[id,'image/webp',key,altEn,altAr]);
 } else await db().query('INSERT INTO media(id,mime,bytes,alt_en,alt_ar) VALUES($1,$2,$3,$4,$5)',[id,'image/webp',image,altEn,altAr]);
 return id;
}
export async function loadImage(id:string):Promise<Uint8Array|null> {
 const r=await db().query('SELECT bytes,object_key FROM media WHERE id=$1',[id]); const row=r.rows[0];
 if (!row) return null;
 if (row.bytes) return row.bytes;
 if (!process.env.S3_BUCKET) throw new Error('Storage is not configured');
 const obj=await client().send(new GetObjectCommand({Bucket:process.env.S3_BUCKET,Key:row.object_key}));
 return obj.Body ? await obj.Body.transformToByteArray() : null;
}

export async function deleteObject(key:string) {
 if (process.env.S3_BUCKET) await client().send(new DeleteObjectCommand({Bucket:process.env.S3_BUCKET,Key:key}));
}
