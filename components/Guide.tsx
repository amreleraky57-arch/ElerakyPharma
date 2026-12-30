'use client';
import {useState} from 'react';
import Link from 'next/link';
import {WhatsIcon} from './Brand';
import {departmentOrder,normalize} from '@/lib/departments';
import {localized,whatsapp,type Lang,type Entry} from '@/lib/model';
import {route} from '@/lib/i18n';

const topics=[
 ['skin-care','غسول الوجه','Face cleanser'],
 ['hair-care','شامبو','Shampoo'],
 ['mother-baby','ببرونة أطفال','Baby bottle'],
 ['oral-care','فرشاة أسنان','Toothbrush'],
 ['sun-care','واقي شمس','Sunscreen'],
 ['vitamins','فيتامينات','Vitamins'],
 ['personal-care','مزيل عرق','Deodorant'],
 ['devices','ترمومتر رقمي','Digital thermometer'],
 ['first-aid','شاش طبي','Gauze roll'],
 ['makeup','أحمر شفاه','Lipstick'],
 ['mens-care','رغوة حلاقة','Shaving foam'],
 ['fragrance','عطر','Perfume']
].map(([slug,ar,en],i)=>({slug,ar,en,i}));

export function guideItems(categories:Entry[],products:Entry[],term='',category=''){
 return departmentOrder(categories).flatMap(c=>{
  const topic=topics.find(t=>t.slug===c.slug);
  if(!topic || (category&&category!==c.slug) || products.some(p=>p.data.category===c.slug))return [];
  if(!normalize([topic.ar,topic.en,c.data.name_ar,c.data.name_en].join(' ')).includes(term))return [];
  return [{...topic,c}];
 });
}

export function HomeGuide({lang,phone,categories,products}:{lang:Lang;phone:string;categories:Entry[];products:Entry[]}){
 return <Guide home lang={lang} phone={phone} items={guideItems(categories,products)}/>;
}

type Props={lang:Lang;phone:string;items:ReturnType<typeof guideItems>;home?:boolean};
export function Guide({lang,phone,items,home=false}:Props){
 const [picked,setPicked]=useState<string[]>([]);
 const ar=lang==='ar';
 if(!items.length)return null;
 const shown=home?items.slice(0,4):items;
 const names=shown.filter(t=>picked.includes(t.slug)).map(t=>t[lang]);
 const ask=(values:string[])=>whatsapp(phone,ar?'مرحبًا، ما الأنواع المتاحة وأسعارها من '+values.join('، ')+'؟':'Hello, which options and prices are available for '+values.join(', ')+'?');
 return <section className={'guide'+(home?' shell':'')} aria-labelledby="guide-title">
  <div className="shop-heading"><h2 id="guide-title">{ar?'دليل المنتجات':'Product guide'}</h2>
   {home&&<Link className="text-link" href={route(lang,'products')}>{ar?'عرض الكل':'View all'}</Link>}
  </div>
  <p>{ar?'الصور للتوضيح فقط. اختر ما يهمك واسأل الصيدلي عن الأنواع والأسعار والتوافر.':'Illustrative examples. Select items to ask the pharmacist about brands, prices and availability.'}</p>
  <div className="product-grid">{shown.map(t=><article className="guide-item" key={t.slug}>
   <label>
    <span className="guide-art" style={{backgroundPosition:(t.i%4)*100/3+'% '+Math.floor(t.i/4)*50+'%'}}/>
    <input type="checkbox" checked={picked.includes(t.slug)} onChange={()=>setPicked(prev=>prev.includes(t.slug)?prev.filter(x=>x!==t.slug):[...prev,t.slug])}/>
    <small>{localized(t.c.data,'name',lang)}</small><strong>{t[lang]}</strong>
   </label>
   <a href={ask([t[lang]])} target="_blank" rel="noreferrer"><WhatsIcon size={17}/>{ar?'اسأل الصيدلي':'Ask pharmacist'}</a>
  </article>)}</div>
  {names.length>0&&<div className="guide-bar">
   <button type="button" onClick={()=>setPicked([])}>{ar?'مسح الاختيار':'Clear'}</button>
   <a className="button button-primary" target="_blank" rel="noreferrer" href={ask(names)}><WhatsIcon size={18}/>{ar?'استفسر عن المحدد':'Ask about selection'} ({names.length})</a>
  </div>}
 </section>
}