import {HomeGuide} from './Guide';
import Link from 'next/link';
import { MapPin, Navigation, ShoppingBag, FileText, MessageCircle, MapPinned, ChevronRight, ChevronLeft } from 'lucide-react';
import { Departments } from './Departments';
import { MediaImage } from './MediaImage';
import { WAButton, TextLink, ExternalLink } from './Shared';
import { ProductCard } from './Catalog';
import { t, route } from '@/lib/i18n';
import { inquiry, whatsapp, localized, type Lang, type Entry, type SiteSettings } from '@/lib/model';
type Props={lang:Lang;settings:SiteSettings;products:Entry[];categories:Entry[];offers:Entry[];services:Entry[];banners:Entry[];testimonials:Entry[]};
export function Home({lang,settings,products,categories,offers,services,banners,testimonials}:Props) {
 const s=t(lang); const banner=banners[0];
 const title=banner?localized(banner.data,'name',lang):settings['heroTitle_'+lang];
 const intro=banner?localized(banner.data,'description',lang):settings['heroText_'+lang];
 const ar=lang==='ar', More=ar?ChevronLeft:ChevronRight;
 const lines=title.split('\n');
 const cards=[
  {title:ar?'استفسار عن منتج':'Product inquiry',desc:ar?'اسأل عن السعر والتوافر':'Check prices and availability',icon:MessageCircle,href:whatsapp(settings.phone,ar?'مرحبًا، أود الاستفسار عن سعر وتوافر منتج.':'Hello, can I check a product’s price and availability?')},
  {title:s.prescription,desc:ar?'تحدّث مع الصيدلي عبر واتساب':'Ask the pharmacist on WhatsApp',icon:FileText,href:whatsapp(settings.phone,inquiry(lang,'prescription'))},
  {title:s.visit,desc:ar?'اعرف الطريق على خرائط جوجل':'Get directions on Google Maps',icon:MapPinned,href:settings.maps}
 ];
 const why=[{title:s.why1,desc:s.why1Text},{title:s.why2,desc:s.why2Text},{title:s.why3,desc:s.why3Text}];
 const featured=[...products].sort((a,b)=>Number(b.featured)-Number(a.featured)).slice(0,4);
 return <>
  <section className="welcome">
   {banner?.data.image ? <div className="campaign"><MediaImage id={banner.data.image} alt={title} sizes="(max-width: 760px) 100vw, 50vw" priority/></div> :
    <picture className="still"><source media="(max-width:620px)" srcSet="/hero768.webp"/><img src="/hero1536.webp" width="1536" height="1024" fetchPriority="high" alt={ar?'تصميم توضيحي لحقيبة صيدلية العراقي':'Illustration of the Eleraky Pharmacy bag'}/></picture>}
   <div className="shell intro">
    <div className="copy">
     <a className="place" href={settings.maps} target="_blank" rel="noreferrer"><MapPin size={18}/>{s.location}</a>
     <h1>{lines[0]}{lines.length>1&&<span>{lines.slice(1).join(' ')}</span>}</h1>
     <p>{intro}</p>
     <div className="hero-actions"><WAButton lang={lang} settings={settings}/><Link href={route(lang,'products')} className="button button-outline browse-shop"><ShoppingBag size={19}/>{s.explore}</Link></div>
    </div>
   </div>
  </section>
  <Departments lang={lang} items={categories} home/>
  {!products.length&&<HomeGuide lang={lang} phone={settings.phone} categories={categories} products={products}/>}
  <section className="quick shell">
   <h2>{ar?'كيف نقدر نساعدك؟':'How can we help?'}</h2>
   <div className="shortcuts">{cards.map(({title,desc,icon:Icon,href})=><a key={title} href={href} target="_blank" rel="noreferrer">
    <i><Icon size={29} strokeWidth={1.65}/></i><div><h3>{title}</h3><p>{desc}</p></div><More size={20}/>
   </a>)}</div>
  </section>
  {featured.length>0&&<section className="section soft-section"><div className="shell"><div className="section-heading"><div><div className="section-kicker">{lang==='ar'?'الكتالوج':'CATALOG'}</div><h2>{featured.every(p=>p.featured)?s.featured:s.products}</h2></div><TextLink href={route(lang,'products')}>{s.allProducts}</TextLink></div>
   {featured.length ? <div className="product-grid">{featured.map(p=><ProductCard key={p.id} entry={p} lang={lang}/>)}</div> : <div className="inline-empty"><p>{s.emptyProducts}</p><WAButton lang={lang} settings={settings} className="button button-outline"/></div>}
  </div></section>}
  {offers.length>0&&<section className="section compact-section"><div className="shell"><div className="section-heading"><h2>{s.currentOffers}</h2><TextLink href={route(lang,'offers')}>{s.offer}</TextLink></div>
   {offers.length ? <div className="content-grid">{offers.slice(0,3).map(o=><EntryPanel key={o.id} entry={o} lang={lang}/>)}</div> : <p className="muted">{s.emptyOffers}</p>}</div></section>}
  <section className="section soft-section"><div className="shell about-split"><div><div className="section-kicker">{s.about}</div><h2>{s.aboutTitle}</h2></div><div><p className="body-large">{settings['about_'+lang]}</p><TextLink href={route(lang,'about')}>{s.readAbout}</TextLink></div></div></section>
  {services.length>0&&<section className="section"><div className="shell"><div className="section-heading"><h2>{s.serviceTitle}</h2><TextLink href={route(lang,'services')}>{s.services}</TextLink></div>
   {services.length ? <div className="content-grid">{services.slice(0,3).map(o=><EntryPanel key={o.id} entry={o} lang={lang}/>)}</div> : <p className="muted">{s.emptyServices}</p>}</div></section>}
  <section className="section why-section"><div className="shell"><div className="section-heading"><h2>{s.why}</h2></div><div className="why-grid">{why.map(w=><div key={w.title}><h3>{w.title}</h3><p>{w.desc}</p></div>)}</div></div></section>
  {testimonials.length>0&&<section className="section"><div className="shell"><h2>{s.testimonials}</h2><div className="content-grid">{testimonials.map(o=><EntryPanel key={o.id} entry={o} lang={lang}/>)}</div></div></section>}
  <LocationSection lang={lang} settings={settings}/>
 </>;
}
export function EntryPanel({entry,lang}:{entry:Entry;lang:Lang}) {
 return <article className="entry-panel">{entry.data.image&&<MediaImage id={entry.data.image} alt={localized(entry.data,'name',lang)}/>}
  <div><h3>{localized(entry.data,'name',lang)}</h3><p className="preserve-lines">{localized(entry.data,'description',lang)}</p></div></article>;
}
export function LocationSection({lang,settings}:{lang:Lang;settings:SiteSettings}) {
 const s=t(lang);
 return <section className="section location-section"><div className="shell location-grid">
  <div><div className="section-kicker">{s.contact}</div><h2>{s.locationTitle}</h2><p className="body-large">{settings['address_'+lang]}</p>
   <div className="location-actions"><ExternalLink href={settings.maps}><MapPin size={18}/>{s.map}</ExternalLink><WAButton lang={lang} settings={settings}/></div></div>
  <a className="map-art" href={settings.maps} aria-label={s.map} target="_blank" rel="noreferrer"><svg viewBox="0 0 500 230" preserveAspectRatio="xMidYMid slice">
   <rect width="500" height="230" fill="#dfede4"/>
   <g stroke="#f7faf5" strokeWidth="12" fill="none"><path d="M-10 55 510 145M-10 150 460 235M40-10 500 70M40 240 125-10M140 245 226-10M245 250 330-10M350 250 435-10M445 250 530 0"/></g>
   <path d="M-20 200 520 15" stroke="#c0d9c8" strokeWidth="18"/>
   <path d="M-20 200 520 15" stroke="#f5f8ee" strokeWidth="11"/>
  </svg><div className="map-pin"><Navigation size={23} fill="currentColor"/></div></a>
 </div></section>;
}

