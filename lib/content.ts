import { departments } from './departments';
import { cache } from 'react';
import { db, configured } from './db';
import { defaults, type Entry, type Kind, type SiteSettings } from './model';
export const getSettings = cache(async ():Promise<SiteSettings> => {
 if (!configured()) return {...defaults};
 const r=await db().query("SELECT value FROM settings WHERE key='site'");
 return {...defaults,...(r.rows[0]?.value || {})};
});
export const getEntries = cache(async (kind:Kind):Promise<Entry[]> => {
 if (!configured()) return kind==='categories'?departments:[];
 const r=await db().query('SELECT id,kind,slug,data,visible,featured,sort_order FROM entries WHERE kind=$1 AND visible=true ORDER BY sort_order,created_at DESC',[kind]);
 return r.rows;
});
export async function allEntries(kind:Kind):Promise<Entry[]> {
 const r=await db().query('SELECT id,kind,slug,data,visible,featured,sort_order FROM entries WHERE kind=$1 ORDER BY sort_order,created_at DESC',[kind]); return r.rows;
}

