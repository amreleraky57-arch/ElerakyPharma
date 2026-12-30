import './env';
import {project, supabaseRequest} from '../lib/supabase';
import {db,configured} from '../lib/db';
async function main(){
 const response=await supabaseRequest('settings');
 if(!response.ok || !(await response.json()).external?.email)throw Error('Supabase email login unavailable');
 console.log('Supabase Auth reachable, email enabled:',project().url);
 if(!configured()){console.log('Database not checked. Set DATABASE_URL to enable the CMS.');return;}
 const pool=db();
 try {
  const result=await pool.query("SELECT current_schema() AS schema, count(*) FROM schema_migrations");
  console.log('Database schema:',result.rows[0].schema,'migrations:',result.rows[0].count);
 } finally {await pool.end()}
}
main().catch(()=>{console.error('Check the pharmacy connection settings and migrations.');process.exitCode=1;});
