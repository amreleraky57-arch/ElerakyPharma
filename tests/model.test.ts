import { test } from 'node:test';
import assert from 'node:assert/strict';
import { entrySchema, settingsSchema, defaults, whatsapp, inquiry, localized, seoPages } from '../lib/model';
const valid={slug:'sample',visible:false,featured:false,sort_order:0,data:{name_en:'Sample',name_ar:'مثال'}};
test('valid bilingual entries default to empty optional fields',()=>{
 const result=entrySchema.parse(valid);
 assert.equal(result.data.price,'');assert.equal(result.data.image,'');
});
test('reject unsafe or incomplete entries',()=>{
 assert.equal(entrySchema.safeParse({...valid,slug:'../bad'}).success,false);
 assert.equal(entrySchema.safeParse({...valid,data:{name_en:'Only English'}}).success,false);
 assert.equal(entrySchema.safeParse({...valid,data:{...valid.data,price:'-5'}}).success,false);
 assert.equal(entrySchema.safeParse({...valid,data:{...valid.data,image:'https://example.com/image'}}).success,false);
});
test('settings validate contact data and support all SEO pages',()=>{
 assert.equal(settingsSchema.safeParse(defaults).success,true);
 assert.equal(settingsSchema.safeParse({phone:'abc'}).success,false);
 assert.equal(settingsSchema.safeParse({maps:'javascript:alert(1)'}).success,false);
 assert.equal(settingsSchema.safeParse({unknown:'value'}).success,false);
 for (const p of seoPages) assert.ok(defaults['seo'+p[0].toUpperCase()+p.slice(1)+'Description_ar']);
});
test('WhatsApp links encode the message and Egyptian number',()=>{
 const url=new URL(whatsapp(defaults.phone,inquiry('en','product','Example',2)));
 assert.equal(url.pathname,'/201226394885');
 assert.match(url.searchParams.get('text') || '',/quantity: 2/);
 assert.match(inquiry('ar','prescription'),/وصفة/);
});
test('localized content falls back to the other language',()=>assert.equal(localized({name_en:'Example'},'name','ar'),'Example'));

