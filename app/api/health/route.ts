import { db, configured } from '@/lib/db';
export const dynamic='force-dynamic';
export async function GET() {
 if (!configured()) return Response.json({status:'unconfigured'},{status:503});
 try {await db().query('SELECT 1 FROM schema_migrations LIMIT 1');return Response.json({status:'ok'});}
 catch {return Response.json({status:'unavailable'},{status:503});}
}

