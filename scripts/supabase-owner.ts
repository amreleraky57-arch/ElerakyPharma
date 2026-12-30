import './env';
import {ownerEmail,supabaseRequest} from '../lib/supabase';
import {randomBytes} from 'node:crypto';

async function main(){
 if(!process.stdout.isTTY)throw Error('Interactive terminal required');
 const email=ownerEmail();
 const password=randomBytes(21).toString('base64url')+'!7aA';
 const response=await supabaseRequest('signup',{email,password});
 if(!response.ok)throw Error('Signup declined');
 const data=await response.json();
 const account=data.user??data;
 if(!account.id||account.email?.toLowerCase()!==email||!account.identities?.length){
  console.log('No new account confirmed. If registered already, use the existing password.');
  return;
 }
 console.log('Save this generated password in your password manager, then clear the terminal.');
 console.log(email,password);
 if(!account.email_confirmed_at)console.log('Confirm the email before logging in.');
}
main().catch(()=>{console.error('Use a private interactive terminal. Check SUPABASE_ADMIN_EMAIL and Supabase signup settings.');process.exitCode=1});
