'use client';
import {guideItems} from './Guide';
import {useRef,useState} from 'react';
import Link from 'next/link';
import {Search,X} from 'lucide-react';
import {localized,whatsapp,inquiry,type Entry,type Lang} from '@/lib/model';
import {departmentOrder,normalize} from '@/lib/departments';
import {route,t} from '@/lib/i18n';
import {CategoryPhoto} from './Departments';

export function SearchPanel({lang,categories,products,phone,onOpen}:{lang:Lang;categories:Entry[];products:Entry[];phone:string;onOpen:()=>void}){
 const modal=useRef<HTMLDialogElement>(null),input=useRef<HTMLInputElement>(null);
 const [value,setValue]=useState('');
 const ar=lang==='ar',s=t(lang),term=normalize(value);
 const matches=(e:Entry)=>normalize([e.data.name_ar,e.data.name_en,e.data.description_ar,e.data.description_en].join(' ')).includes(term);
 const suggestions=departmentOrder(categories).filter(matches).slice(0,term?12:6);
 const hits=term?products.filter(matches).slice(0,8):[];
 const examples=term?guideItems(categories,products,term).filter(t=>!suggestions.includes(t.c)):[];
 const close=()=>modal.current?.close();
 return <>
  <button type="button" className="nav-search" aria-label={s.search} aria-haspopup="dialog" onClick={()=>{onOpen();setValue('');modal.current?.showModal();input.current?.focus()}}><Search size={21}/></button>
  <dialog ref={modal} className="search-modal" aria-labelledby="lookup" onClick={e=>{if(e.target===modal.current)close()}}>
   <div className="shop-heading"><h2 id="lookup">{ar?'ابحث عن منتج أو فئة':'Find a product or category'}</h2>
   <button type="button" className="nav-search" aria-label={ar?'إغلاق':'Close'} onClick={close}><X size={20}/></button></div>
   <form onSubmit={e=>{e.preventDefault();modal.current?.querySelector<HTMLAnchorElement>('.hints a[data-match]')?.click()}}>
    <label className="search-field"><Search size={20}/><input ref={input} type="search" autoComplete="off" aria-label={s.search} placeholder={ar?'مثلاً، العناية بالبشرة':'For example, skin care'} maxLength={100} value={value} onChange={e=>setValue(e.target.value)}/></label>
   </form>
   <div className="hints" aria-live="polite">
    {hits.map(p=><Link data-match="" key={p.id} href={route(lang,'products/'+p.slug)} onClick={close}>{localized(p.data,'name',lang)}</Link>)}
    {suggestions.map(c=><Link data-match="" key={c.id} href={route(lang,'products?category='+c.slug)} onClick={close}><CategoryPhoto item={c}/>{localized(c.data,'name',lang)}</Link>)}
    {examples.map(t=><Link data-match="" key={t.slug} href={route(lang,'products?category='+t.slug)} onClick={close}><CategoryPhoto item={t.c}/>{t[lang]}</Link>)}
    {!hits.length&&!suggestions.length&&!examples.length&&<><p>{s.noResults}</p><a target="_blank" rel="noreferrer" href={whatsapp(phone,inquiry(lang,'general'))}>{s.whatsapp}</a></>}
   </div>
  </dialog>
 </>;
}
