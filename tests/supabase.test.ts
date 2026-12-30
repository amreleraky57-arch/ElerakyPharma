import test from 'node:test';
import assert from 'node:assert/strict';
import {signInOwner,project} from '../lib/supabase';

test('Admin requires an exact server allowlist and confirmed Supabase identity',async t=>{
 const email='owner@example.invalid';
 process.env.SUPABASE_ADMIN_EMAIL=email;
 let result:unknown={};
 const mock=t.mock.method(globalThis,'fetch',async(url:string,init:RequestInit)=>{
  assert.equal(url,project().url+'/auth/v1/token?grant_type=password');
  assert.equal(init.redirect,'error');
  return Response.json(result);
 });
 assert.equal(await signInOwner('different@example.invalid','fixture'),null);
 assert.equal(mock.mock.callCount(),0);
 const user={id:'2c4f53c2-efb6-40aa-825a-676f672e9ebb',email,email_confirmed_at:'2026-01-01'};
 for(const patch of [{email_confirmed_at:null},{email:'different@example.invalid'},{is_anonymous:true},{id:'invalid'}]){
  result={access_token:'fixture',user:{...user,...patch}};
  assert.equal(await signInOwner(email,'fixture'),null);
 }
 result={access_token:'fixture',user};
 assert.equal((await signInOwner(email,'fixture'))?.id,user.id);
 delete process.env.SUPABASE_ADMIN_EMAIL;
 await assert.rejects(signInOwner(email,'fixture'));
});
