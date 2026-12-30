import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import sharp from 'sharp';
// Run only against an isolated local test database.
const base=process.env.TEST_URL || 'http://localhost:3000';
if (!['localhost','127.0.0.1'].includes(new URL(base).hostname)) throw new Error('Local test server required.');
const email=process.env.TEST_ADMIN_EMAIL, password=process.env.TEST_ADMIN_PASSWORD;
if (!email || !password) throw new Error('Set TEST_ADMIN_EMAIL and TEST_ADMIN_PASSWORD.');
const browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
const context=await browser.newContext({viewport:{width:1280,height:900}});
const page=await context.newPage(); const errors=[]; page.on('pageerror',e=>errors.push(e.message));
const origin=new URL(base).origin;
async function call(path,method='GET',data) {
 const response=await context.request.fetch(base+'/api/admin/'+path,{method,headers:{Origin:origin},...(data?{data}:{})});
 return {status:response.status(),data:await response.json()};
}
const created=[];const suffix=randomUUID().slice(0,8);
function draft(kind,extra={}) {return {slug:'test-'+kind+'-'+suffix,visible:true,reviewed:true,featured:false,sort_order:9999,data:{name_en:'Test fixture '+kind,name_ar:'اختبار '+kind,description_en:'Temporary test fixture',description_ar:'بيانات اختبار مؤقتة',image:'',price:'',category:'',link:'',...extra}};}
async function create(kind,entry) {
 assert.equal((await call(kind,'POST',entry)).status,200);
 const row=(await call(kind)).data.find(r=>r.slug===entry.slug);assert.ok(row);
 created.push(kind+'/'+row.id);return row;
}
try {
 for (const lang of ['en','ar']) for (const path of ['', '/about','/products','/offers','/services','/contact','/privacy','/terms']) {
  const r=await page.goto(base+'/'+lang+path);assert.equal(r.status(),200);assert.equal(await page.locator('h1').count(),1);
 }
 for (const lang of ['ar','en']) for(const width of [320,390,768,1024,1280,1440]) {
  await page.setViewportSize({width,height:880});await page.goto(base+'/'+lang);
  await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0);
  for(const link of await page.locator('a[href^="https://wa.me/"]').evaluateAll(links=>links.map(a=>a.href))) {
   const target=new URL(link);
   assert.equal(target.pathname,'/201226394885');assert.ok(target.searchParams.get('text'));
  }
 }
 await page.goto(base+'/admin');await page.locator('input[name=email]').fill(email);await page.locator('input[name=password]').fill(password);
 await page.getByRole('button',{name:'دخول لوحة الإدارة'}).click();await page.getByText('نظرة عامة').first().waitFor();
 await page.getByRole('button',{name:'إدارة المنتجات'}).click();
 await page.getByRole('button',{name:'إضافة',exact:true}).click();
 const priceInput=page.locator('input[inputmode=decimal]');
 await priceInput.fill('١٢٫٥٠');
 assert.equal(await priceInput.inputValue(),'12.50');
 assert.ok(await priceInput.evaluate(el=>el.checkValidity()));
 await page.locator('.admin-preview summary').click();
 await page.locator('.admin-preview').getByText('12.50 EGP').waitFor();
 await priceInput.fill('12.345');
 assert.equal(await priceInput.evaluate(el=>el.checkValidity()),false);
 await priceInput.fill('');
 await page.locator('.admin-preview').getByText('Ask for price').waitFor();
 assert.equal((await call('products','POST',{slug:'invalid'})).status,400);
 assert.equal((await call('products','POST',{...draft('unreviewed'),reviewed:false})).status,400);
 const rejected=await context.request.post(base+'/api/admin/products',{headers:{Origin:'https://example.invalid'},data:{}});
 assert.equal(rejected.status(),403);
 const category=await create('categories',draft('categories'));
 const product=await create('products',draft('products',{category:category.slug,price:'12.50'}));
 assert.equal((await call('categories/'+category.id,'DELETE')).status,409);
 await page.goto(base+'/en/products');await page.getByPlaceholder('Search products').fill('Test fixture products');
 assert.equal(await page.locator('.product-card .money').first().innerText(),'12.50 EGP');
 await page.getByText('Test fixture products').first().click();
 await page.getByRole('button',{name:'Increase quantity'}).click();
 assert.equal(await page.locator('.unit-price .money').innerText(),'12.50 EGP');
 assert.equal(await page.locator('.estimate .money').innerText(),'25.00 EGP');
 assert.match(await page.getByRole('link',{name:'Inquire on WhatsApp'}).getAttribute('href'),/quantity%3A%202/);
 const draftEntry=await create('services',{...draft('draft'),visible:false});
 assert.equal((await page.goto(base+'/admin/preview/services/'+draftEntry.id+'?lang=en')).status(),200);
 assert.equal(await page.locator('.preview-site h1').innerText(),'Test fixture draft');
 const updated=await call('services/'+draftEntry.id,'PUT',{...draft('draft'),visible:true});
 assert.equal(updated.status,200);
 const anonymous=await browser.newContext();
 assert.equal((await anonymous.request.get(base+'/api/admin/products')).status(),401);
 await anonymous.close();
 for (const kind of ['offers','services','banners','testimonials']) await create(kind,draft(kind));
 const png=await sharp({create:{width:8,height:8,channels:3,background:'#087f5b'}}).png().toBuffer();
 const upload=await context.request.post(base+'/api/admin/media',{headers:{Origin:origin},multipart:{file:{name:'fixture.png',mimeType:'image/png',buffer:png},alt_ar:'اختبار مؤقت',alt_en:'Temporary test fixture',authentic:'true'}});
 assert.equal(upload.status(),200);const media=await upload.json();created.push('media/'+media.id);
 const visitor=await browser.newContext();
 assert.equal((await visitor.request.get(base+'/media/'+media.id)).status(),404);
 assert.equal((await call('media/'+media.id,'PUT',{alt_ar:'اختبار',alt_en:'Test'})).status,200);
 await create('gallery',draft('gallery',{image:media.id}));
 const publicImage=await visitor.request.get(base+'/media/'+media.id+'?w=480');
 assert.equal(publicImage.status(),200);assert.match(publicImage.headers()['content-type'],/image\/webp/);
 await visitor.close();
 await page.setViewportSize({width:390,height:844});await page.goto(base+'/en');
 await page.getByRole('button',{name:'Open menu'}).click();await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Services',exact:true}).click();
 await page.waitForURL('**/en/services');assert.deepEqual(errors,[]);
 console.log('Browser smoke checks passed.');
} finally {
 // Products must be removed before their categories.
 for (const path of [...created].reverse()) {
  const result=await call(path,'DELETE');if(result.status!==200) console.error('Cleanup failed:',path,result.status);
 }
 await call('logout','POST');await browser.close();
}

