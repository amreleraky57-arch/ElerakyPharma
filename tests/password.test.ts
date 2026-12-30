import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hashPassword, verifyPassword, tokenHash } from '../lib/password';
test('password hashes use random salts and verify correctly',async()=>{
 const a=await hashPassword('test-password-123456');const b=await hashPassword('test-password-123456');
 assert.notEqual(a,b);assert.equal(await verifyPassword('test-password-123456',a),true);
 assert.equal(await verifyPassword('incorrect',a),false);assert.equal(await verifyPassword('anything','invalid'),false);
});
test('session token hashes are stable and do not contain the token',()=>{
 assert.equal(tokenHash('example'),tokenHash('example'));assert.notEqual(tokenHash('example'),'example');
});

