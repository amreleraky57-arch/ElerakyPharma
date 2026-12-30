'use client';
import {Price,ProductInquiry} from './ProductInquiry';
import {X,ArrowUpRight} from 'lucide-react';
import {useRef,useState} from 'react';
import Link from 'next/link';
import {WhatsIcon} from './Brand';
import {departmentOrder,normalize} from '@/lib/departments';
import {localized,whatsapp,type Lang,type Entry} from '@/lib/model';
import {route,t as copy} from '@/lib/i18n';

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

const questions:Record<string,[string,string]>={
 'skin-care':['هل تفضّل غسولًا جل أم رغوة؟ اذكر حجم العبوة أو اسم العلامة التي تبحث عنها.','Looking for a gel or foam cleanser? Mention your preferred brand and bottle size.'],
 'hair-care':['اذكر نوع الشامبو وحجم العبوة، أو أرسل صورة العبوة التي تبحث عنها.','Tell us the shampoo type and bottle size, or share a photo of the packaging.'],
 'mother-baby':['حدد سعة الببرونة بالملليلتر، وهل تفضّل الزجاج أم البلاستيك.','Mention the capacity in millilitres and whether you prefer glass or plastic.'],
 'oral-care':['هل تبحث عن فرشاة يدوية أم كهربائية؟ اذكر حجم الرأس ودرجة نعومة الشعيرات.','Manual or electric? Mention your preferred head size and bristle firmness.'],
 'sun-care':['اذكر درجة الحماية المكتوبة على العبوة، وحجم العبوة والقوام المفضل.','Tell us the SPF on the label, package size and preferred texture.'],
 'vitamins':['اذكر اسم الفيتامين والتركيز المكتوب على العبوة وعدد الوحدات. راجع الصيدلي قبل الاستخدام.','Share the vitamin name, labelled strength and pack count. Check with the pharmacist before use.'],
 'personal-care':['اختر بين البخاخ والرول أون، واذكر الرائحة أو النوع الذي تفضّله.','Mention whether you prefer a spray or roll-on and your preferred scent.'],
 'devices':['هل تبحث عن ترمومتر رقمي أم بدون تلامس؟ يمكنك ذكر رقم الموديل للمقارنة.','Digital or contactless? Include a model number if you have one in mind.'],
 'first-aid':['اذكر الأبعاد المطلوبة وعدد القطع، وهل تبحث عن شاش معقم أم غير معقم.','Specify the dimensions, pack count and whether you want sterile or non-sterile gauze.'],
 'makeup':['اذكر اسم العلامة ورقم الدرجة، وهل تفضّل لونًا مطفيًا أم لامعًا.','Include the brand, shade number and your preference for a matte or glossy finish.'],
 'mens-care':['هل تفضّل رغوة أم جل للحلاقة؟ اذكر حجم العبوة والعلامة المفضلة.','Mention whether you prefer shaving foam or gel, the size and the brand.'],
 'fragrance':['اذكر اسم العطر وتركيزه وحجم الزجاجة بالملليلتر.','Include the fragrance name, concentration and bottle size in millilitres.']
};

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
 const dialog=useRef<HTMLDialogElement>(null);
 const [active,setActive]=useState<Props['items'][number]>();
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
   <button className="open-guide" type="button" aria-haspopup="dialog" onClick={()=>{setActive(t);dialog.current?.showModal()}}>
    <span className="guide-art" style={{backgroundPosition:(t.i%4)*100/3+'% '+Math.floor(t.i/4)*50+'%'}}/>
    <small>{localized(t.c.data,'name',lang)}</small><strong>{t[lang]}</strong>
    <Price lang={lang}/>
    <span className="guide-details">{copy(lang).details}<ArrowUpRight size={15}/></span>
   </button>
   <input type="checkbox" aria-label={(ar?'تحديد ':'Select ')+t[lang]} checked={picked.includes(t.slug)} onChange={()=>setPicked(prev=>prev.includes(t.slug)?prev.filter(x=>x!==t.slug):[...prev,t.slug])}/>
   <a href={ask([t[lang]])} target="_blank" rel="noreferrer"><WhatsIcon size={17}/>{ar?'اسأل الصيدلي':'Ask pharmacist'}</a>
  </article>)}</div>
  <dialog className="guide-dialog" ref={dialog} aria-labelledby="guide-name" onClose={()=>setActive(undefined)} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
   <button className="guide-close" type="button" aria-label={ar?'إغلاق':'Close'} onClick={()=>dialog.current?.close()}><X size={20}/></button>
   {active&&<div className="guide-layout" key={active.slug}>
    <div className="guide-visual">
     <span className="guide-art" style={{backgroundPosition:(active.i%4)*100/3+'% '+Math.floor(active.i/4)*50+'%'}}/>
     <span>{ar?'صورة توضيحية':'Illustrative image'}</span>
    </div>
    <div className="guide-copy">
     <span className="section-kicker">{localized(active.c.data,'name',lang)}</span>
     <h2 id="guide-name">{active[lang]}</h2>
     <p>{questions[active.slug][ar?0:1]}</p>
     <ProductInquiry lang={lang} phone={phone} name={active[lang]}/>
    </div>
   </div>}
  </dialog>
  {names.length>0&&<div className="guide-bar">
   <button type="button" onClick={()=>setPicked([])}>{ar?'مسح الاختيار':'Clear'}</button>
   <a className="button button-primary" target="_blank" rel="noreferrer" href={ask(names)}><WhatsIcon size={18}/>{ar?'استفسر عن المحدد':'Ask about selection'} ({names.length})</a>
  </div>}
 </section>
}