import {test} from 'node:test';
import assert from 'node:assert/strict';
import {defaults,isMapUrl,entrySchema,whatsapp,inquiry} from '../lib/model';
test('map links stay on the designated hosts',()=>{
 assert.ok(isMapUrl(defaults.maps));
 for(const bad of ['https://google.fake/maps','https://maps.app.goo.gl.evil.invalid/123','http://www.google.com/maps','https://google.com@fake.invalid/maps'])assert.equal(isMapUrl(bad),false);
});
test('three media IDs must be valid',()=>{
 const data={name_ar:'اختبار',name_en:'Test',image:'82f61cb7-ef86-426d-a596-81a453239c0b',image2:'e72a9143-6cf4-4e27-bc12-749812a6fb78',image3:'3a296513-955c-4284-9cb7-f9616270ecbf'};
 const base={slug:'test',sort_order:0,visible:false,featured:false,data};
 assert.ok(entrySchema.safeParse(base).success);
 assert.equal(entrySchema.safeParse({...base,data:{...data,image3:'test'}}).success,false);
});
test('inquiry messages encode names and quantities in both languages',()=>{
 for(const lang of ['ar','en'] as const){
  const name='اختبار & sample #2';
  const link=new URL(whatsapp(defaults.phone,inquiry(lang,'product',name,7)));
  assert.equal(link.origin,'https://wa.me');
  assert.equal(link.pathname,'/201226394885');
  assert.ok(link.searchParams.get('text')?.includes(name));
  assert.ok(link.searchParams.get('text')?.includes('7'));
 }
});
