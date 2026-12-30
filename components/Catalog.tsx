'use client';
import {Price} from './ProductInquiry';
import {Guide,guideItems} from './Guide';
import { Departments,CategoryPhoto } from './Departments';
import {departmentOrder, normalize} from '@/lib/departments';
import { useState } from 'react';
import Link from 'next/link';
import { Search, ArrowUpRight, PackageOpen } from 'lucide-react';
import { t, route } from '@/lib/i18n';
import { inquiry, whatsapp, localized, type Lang, type Entry } from '@/lib/model';
import { MediaImage } from './MediaImage';
export function ProductCard({entry,lang}:{entry:Entry;lang:Lang}) {
 const s=t(lang); const name=localized(entry.data,'name',lang);
 return <Link className="product-card" href={route(lang,'products/'+entry.slug)}>
  <div className="product-image">{entry.data.image ? <MediaImage id={entry.data.image} alt={name} sizes="(max-width: 760px) 50vw, 25vw"/> : <PackageOpen size={38} strokeWidth={1}/>}</div>
  <div className="product-info"><h3>{name}</h3><p><Price lang={lang} price={entry.data.price}/></p><span className="text-link">{s.details}<ArrowUpRight size={16}/></span></div>
 </Link>;
}
export function Catalog({lang,products,categories,phone,initialCategory=''}:{lang:Lang;products:Entry[];categories:Entry[];phone:string;initialCategory?:string}){
 const [query,setQuery]=useState('');
 const [category,setCategory]=useState(categories.find(c=>c.slug===initialCategory)?.slug||'');
 const ar=lang==='ar',s=t(lang),term=normalize(query);
 const selected=categories.find(c=>c.slug===category);
 const name=selected?localized(selected.data,'name',lang):'';
 const filtered=products.filter(p=>(!category||p.data.category===category)&&normalize([p.data.name_en,p.data.name_ar,p.data.description_en,p.data.description_ar].join(' ')).includes(term));
 const options=category?[]:categories.filter(c=>normalize(c.data.name_ar+' '+c.data.name_en).includes(term));
 const topics=guideItems(categories,products,term,category);
 const message=selected?(ar?'مرحبًا، أود الاستفسار عن منتجات فئة '+name+' والأسعار والتوافر.':'Hello, could I ask about prices and availability in '+name+'?'):inquiry(lang,'general');
 function select(slug:string){
  setCategory(slug);setQuery('');
  const u=new URL(location.href);u.hash='';
  if(slug)u.searchParams.set('category',slug);else u.searchParams.delete('category');
  window.history.replaceState(window.history.state,'',u);
 }
 return <>
  <div className="catalog-filters">
   <label className="search-field"><Search size={19}/><input id="search" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={s.search} aria-label={s.search} maxLength={120}/></label>
   <select value={category} onChange={e=>select(e.target.value)} aria-label={s.categories}><option value="">{s.allCategories}</option>{departmentOrder(categories).map(c=><option value={c.slug} key={c.id}>{localized(c.data,'name',lang)}</option>)}</select>
  </div>
  {selected&&<div className="chosen"><CategoryPhoto item={selected}/><div><h2>{name}</h2><p>{localized(selected.data,'description',lang)}</p></div>
   <button className="clear-category" type="button" onClick={()=>select('')}>{ar?'كل الفئات':'All categories'}</button>
  </div>}
  {filtered.length>0&&<div className="product-grid">{filtered.map(p=><ProductCard key={p.id} entry={p} lang={lang}/>)}</div>}
  <Guide key={category+term} items={topics} lang={lang} phone={phone}/>
  {options.length>0&&<Departments items={options} lang={lang}/>}
  {!filtered.length&&!topics.length&&<div className="empty-state" aria-live="polite">
   <p>{term&&!options.length?s.noResults:selected?(ar?'لم تُنشر منتجات في هذه الفئة بعد. اسأل الصيدلي عن المتاح.':'No listings in this category yet. Ask the pharmacist about availability.'):s.emptyProducts}</p>
   <a className="button button-primary" href={whatsapp(phone,message)} target="_blank" rel="noreferrer">{selected?(ar?'استفسر عن هذه الفئة':'Ask about this category'):s.whatsapp}</a>
  </div>}
 </>;
}
