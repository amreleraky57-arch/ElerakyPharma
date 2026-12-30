'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, MapPin, Phone, Globe2, Search } from 'lucide-react';
import {SearchPanel} from './SearchPanel';
import type {Entry} from '@/lib/model';
import { Brand, WhatsIcon } from './Brand';
import { t, route } from '@/lib/i18n';
import { inquiry, whatsapp, type Lang, type SiteSettings } from '@/lib/model';

export function Header({lang,categories,products,settings}:{lang:Lang;categories:Entry[];products:Entry[];settings:SiteSettings}) {
 const p=usePathname(), s=t(lang), ar=lang==='ar', other=ar?'en':'ar';
 const [open,setOpen]=useState(false);
 useEffect(()=>{
   document.cookie='eleraky_lang='+lang+'; Path=/; Max-Age=31536000; SameSite=Lax';
   const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};
   document.addEventListener('keydown',close);
   return ()=>document.removeEventListener('keydown',close);
 },[lang]);
 const links=[['',s.home],['products',s.products],['offers',s.offers],['services',s.services],['about',s.about],['contact',s.contact]];
 return <>
  <div className="announcement"><div className="shell announcement-inner">
    <a href={settings.maps} target="_blank" rel="noreferrer"><MapPin size={15}/>{s.location}</a>
    <a className="announcement-copy" href={whatsapp(settings.phone,inquiry(lang,'general'))} target="_blank" rel="noreferrer">{settings['announcement_'+lang]}</a>
    <a href={'tel:'+settings.phone}><Phone size={14}/><bdi dir="ltr">{settings.phone}</bdi></a>
  </div></div>
  <header className="site-header"><div className="shell header-inner">
   <Link className="brand-link" href={route(lang)} aria-label={s.home} onClick={()=>setOpen(false)}><Brand lang={lang}/></Link>
   <nav id="mainnav" className={open?'main-nav is-open':'main-nav'} aria-label={ar?'القائمة الرئيسية':'Main navigation'}>
    {links.map(([path,label])=>{
      const active=path?p.startsWith(route(lang,path)):p===route(lang);
      return <Link key={path} href={route(lang,path)} aria-current={active?'page':undefined} className={active?'active':''} onClick={()=>setOpen(false)}>{label}</Link>
    })}
   </nav>
   <div className="header-actions">
    <SearchPanel lang={lang} products={products} categories={categories} phone={settings.phone} onOpen={()=>setOpen(false)}/>
    <a className="language-switch" lang={other} href={p.replace(/^\/(en|ar)/,'/'+other)} onClick={e=>{e.currentTarget.search=location.search;setOpen(false)}} hrefLang={other}><Globe2 size={18}/>{s.language}</a>
    <a className="nav-wa" href={whatsapp(settings.phone,inquiry(lang,'general'))} target="_blank" rel="noreferrer"><WhatsIcon size={21}/>{ar?'واتساب':'WhatsApp'}</a>
    <button className="menu-toggle" aria-label={open?s.close:s.menu} aria-expanded={open} aria-controls="mainnav" onClick={()=>setOpen(!open)}>{open?<X size={22}/>:<Menu size={22}/>}</button>
   </div>
  </div></header>
 </>;
}
