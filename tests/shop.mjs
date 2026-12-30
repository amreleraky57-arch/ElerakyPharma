import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const url=process.env.TEST_URL||'http://localhost:3000';
if(!['localhost','127.0.0.1'].includes(new URL(url).hostname))throw Error('Local server required');
const b=await chromium.launch({headless:true,...process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}});
const page=await b.newPage();
page.setDefaultTimeout(7500);
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
try{
 for (const lang of ['ar','en']){
  await page.goto(url+'/'+lang);
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForFunction(()=>document.cookie.includes('eleraky_lang='));
  assert.equal(await page.locator('.department').count(),6);
  for(const width of [1440,1280,1024,768,390,320]){
   await page.setViewportSize({width,height:width>1000?1030:910});
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0);
   if(process.env.QA_DIR)await page.screenshot({path:process.env.QA_DIR+'/'+lang+width+'.jpg',quality:85});
  }
  await page.locator('.expand-shop').click();
  assert.equal(await page.locator('.department').count(),12);
  const links=await page.locator('.department').evaluateAll(nodes=>nodes.map(a=>[a.href,a.textContent.trim()]));
  assert.equal(new Set(links.map(([u])=>u)).size,12);
  for (const [u,title] of links){
   const r=await page.request.get(u);assert.equal(r.status(),200);
   const html=await r.text();assert.ok(html.includes(encodeURIComponent(title)),title);
  }
  await page.locator('.department').last().click();
  await page.locator('.chosen h2').waitFor();
  assert.equal(await page.locator('.chosen h2').innerText(),links.at(-1)[1]);
  await page.locator('.language-switch').click();await page.waitForURL('**/'+(lang==='ar'?'en':'ar')+'/products?category=fragrance');
  await page.locator('.clear-category').click();await page.locator('.department').first().waitFor();
  await page.locator('.nav-search[aria-haspopup]').click();await page.locator('dialog input').fill('الام والطفل');
  await page.locator('dialog a[data-match]').click();await page.waitForURL('**/products?category=mother-baby');
  assert.equal(await page.locator('.catalog-filters select').inputValue(),'mother-baby');
 }
 assert.deepEqual(errors,[]);console.log('24 category destinations, WhatsApp text, search, language and responsive checks passed');
}finally{await b.close()}
