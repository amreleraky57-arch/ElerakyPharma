import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {readFileSync} from 'node:fs';
import {departments,departmentOrder,normalize} from '../lib/departments';
import {entrySchema} from '../lib/model';

test('All twelve bilingual topics have unique IDs and matching migration names',()=>{
 const sql=readFileSync('db/003_departments.sql','utf8');
 assert.equal(new Set(departments.map(x=>x.slug)).size,12);
 for(const item of departments){
  assert.equal(item.kind,'categories');assert.ok(entrySchema.safeParse(item).success);
  for(const key of [item.id,item.slug,item.data.name_ar,item.data.name_en])assert.ok(sql.includes(key));
 }
});
test('Arabic vowel marks and English case do not block discovery',()=>{
 assert.equal(normalize('الأُمّ والطفل'),normalize('الام والطفل'));
 assert.equal(normalize(' SKIN Care '),'skin care');
});
test('Featured categories precede the configured display order',()=>{
 const item={...departments[11],featured:true};
 assert.equal(departmentOrder([departments[1],item,departments[0]])[0].id,item.id);
});
