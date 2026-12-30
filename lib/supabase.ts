import {z} from 'zod';

// Only the project's public endpoint and publishable key may be used here.
const origin='https://bdrwrlnzxmbaeharjhym.supabase.co';
const publicKey='sb_publishable_Sy9u9mIhZJ3PUQ9ngLmIQw_Q8Okz-Aq';
export function project() {
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL || origin;
 const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || publicKey;
 if(url!==origin || !/^sb_publishable_[\w-]+$/.test(key))throw Error('Invalid pharmacy Supabase project settings');
 return {url,key};
}
export function ownerEmail(){
 return z.string().trim().email().parse(process.env.SUPABASE_ADMIN_EMAIL).toLowerCase();
}
export function privateSchema(){
 return Boolean(useSupabase() || process.env.PHARMACY_SCHEMA==='eleraky' ||
  /\.supabase\.(com|co)$/.test(new URL(process.env.DATABASE_URL||'http://localhost').hostname));
}
export function useSupabase(){
 return Boolean(process.env.SUPABASE_ADMIN_EMAIL || process.env.AUTH_PROVIDER==='supabase');
}
export async function supabaseRequest(path:string,body?:object,token?:string){
 const {url,key}=project();
 return fetch(url+'/auth/v1/'+path,{
  method:token?'PUT':body?'POST':'GET',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(10000),
  headers:{apikey:key,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},
  body:body?JSON.stringify(body):undefined
 });
}
export async function signInOwner(email:string,password:string){
 if(email!==ownerEmail())return null;
 const response=await supabaseRequest('token?grant_type=password',{email,password});
 if(!response.ok)return null;
 const data=await response.json();
 const user=data.user;
 if(!user?.email_confirmed_at || user.email?.toLowerCase()!==email || user.is_anonymous ||
    !z.string().uuid().safeParse(user.id).success || !data.access_token)return null;
 return {id:user.id as string,accessToken:data.access_token as string};
}
