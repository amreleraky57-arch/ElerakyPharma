import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, MapPin, Phone } from 'lucide-react';
import { Home, EntryPanel, LocationSection } from '@/components/Home';
import { Catalog } from '@/components/Catalog';
import { ProductInquiry } from '@/components/ProductInquiry';
import { ProductGallery } from '@/components/ProductGallery';
import { PageIntro, WAButton, ExternalLink } from '@/components/Shared';
import { ConsentSettings } from '@/components/Consent';
import { getEntries, getSettings } from '@/lib/content';
import { localized, siteUrl, seoPages, type Lang } from '@/lib/model';
import { t, route } from '@/lib/i18n';
type Props={params:Promise<{lang:string;slug?:string[]}>;searchParams:Promise<Record<string,string|string[]|undefined>>};
const validLang=(v:string):v is Lang=>v==='en'||v==='ar';
const pages=['about','products','offers','services','contact','privacy','terms'];
export async function generateMetadata({params}:Props):Promise<Metadata> {
 const {lang,slug=[]}=await params; if (!validLang(lang)) return {};
 const s=t(lang); const settings=await getSettings(); const path=slug.join('/');
 let title=settings['seoTitle_'+lang];
 let description=settings['seoDescription_'+lang];
 if (slug[0] && (seoPages as readonly string[]).includes(slug[0])) {
  const prefix='seo'+slug[0][0].toUpperCase()+slug[0].slice(1);
  title=settings[prefix+'Title_'+lang]; description=settings[prefix+'Description_'+lang];
 }
 if (slug[0]==='products' && slug[1]) {
  const product=(await getEntries('products')).find(p=>p.slug===slug[1]);
  if (product) {title=localized(product.data,'name',lang);description=localized(product.data,'description',lang).slice(0,160) || description;}
 }
 const url=siteUrl()+route(lang,path);
 return {title:slug.length?title+' | ELERAKY PHARMACY':title,description,
  alternates:{canonical:url,languages:{en:siteUrl()+route('en',path),ar:siteUrl()+route('ar',path)}},
  openGraph:{title,description,url,siteName:'ELERAKY PHARMACY',locale:lang==='ar'?'ar_EG':'en_US',type:'website',images:[{url:siteUrl()+'/og.png',width:1200,height:630}]},
  verification:process.env.GOOGLE_SITE_VERIFICATION?{google:process.env.GOOGLE_SITE_VERIFICATION}:undefined
 };
}
export default async function PublicPage({params,searchParams}:Props) {
 const {lang,slug=[]}=await params; if (!validLang(lang)) notFound();
 const s=t(lang); const settings=await getSettings(); const page=slug[0] || '';
 if (slug.length>2 || (page && !pages.includes(page)) || (slug.length===2 && page!=='products')) notFound();
 if (!page) {
  const [products,categories,offers,services,banners,testimonials]=await Promise.all([getEntries('products'),getEntries('categories'),getEntries('offers'),getEntries('services'),getEntries('banners'),getEntries('testimonials')]);
  const schema={'@context':'https://schema.org','@type':'Pharmacy',name:lang==='ar'?'صيدلية الدكتور محمد العراقي':'Dr. Mohamed El-Eleraky Pharmacy',telephone:'+20'+settings.phone.slice(1),url:siteUrl()+route(lang),hasMap:settings.maps,logo:siteUrl()+'/brand-mark.svg',...(process.env.GOOGLE_BUSINESS_PROFILE_URL?.startsWith('https://')?{sameAs:[process.env.GOOGLE_BUSINESS_PROFILE_URL]}:{}),address:{'@type':'PostalAddress',addressLocality:'Tanta',addressCountry:'EG'}};
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/><Home {...{lang,settings,products,categories,offers,services,banners,testimonials}}/></>;
 }
 if (page==='products' && slug[1]) {
  const p=(await getEntries('products')).find(x=>x.slug===slug[1]); if (!p) notFound();
  const name=localized(p.data,'name',lang);
  const productSchema={'@context':'https://schema.org','@type':'Product',name,description:localized(p.data,'description',lang),url:siteUrl()+route(lang,slug.join('/')),image:[p.data.image,p.data.image2,p.data.image3].filter(Boolean).map(id=>siteUrl()+'/media/'+id)};
  return <div className="shell page-body"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(productSchema).replace(/</g,'\\u003c')}}/><Link className="back-link" href={route(lang,'products')}><ArrowLeft className="direction-arrow" size={17}/>{s.back}</Link>
   <div className="detail-grid"><ProductGallery data={p.data} lang={lang}/>
    <div><div className="section-kicker">{s.products}</div><h1>{name}</h1><p className="body-large preserve-lines">{localized(p.data,'description',lang)}</p>
     {p.data.price&&<p className="price-line">{s.price} · <bdi>{p.data.price} EGP</bdi></p>}
     <ProductInquiry lang={lang} phone={settings.phone} name={name}/></div></div></div>;
 }
 if (page==='products') {
  const [products,categories]=await Promise.all([getEntries('products'),getEntries('categories')]);
  const query=await searchParams; const initial=typeof query.category==='string'?query.category:'';
  return <div className="shell page-body"><PageIntro eyebrow={s.products} title={s.catalogTitle} description={s.catalogText}/><Catalog key={initial} phone={settings.phone} lang={lang} products={products} categories={categories} initialCategory={initial}/></div>;
 }
 if (page==='offers'||page==='services') {
  const entries=await getEntries(page);
  return <div className="shell page-body"><PageIntro eyebrow={s.home} title={page==='offers'?s.currentOffers:s.serviceTitle} description={page==='offers'?s.offersText:s.servicesText}/>
   {entries.length?<div className="content-grid">{entries.map(e=><EntryPanel key={e.id} entry={e} lang={lang}/>)}</div>:<div className="empty-state"><p>{page==='offers'?s.emptyOffers:s.emptyServices}</p><WAButton lang={lang} settings={settings}/></div>}</div>;
 }
 if (page==='about') {
  const gallery=await getEntries('gallery');
  return <><div className="shell page-body"><PageIntro eyebrow={s.about} title={s.aboutTitle} description={settings['about_'+lang]}/><WAButton lang={lang} settings={settings}/></div>
   <section className="section soft-section"><div className="shell"><div className="section-heading"><h2>{lang==='ar'?'معرض الصيدلية':'Pharmacy gallery'}</h2></div>
    {gallery.length?<div className="content-grid">{gallery.map(e=><EntryPanel key={e.id} entry={e} lang={lang}/>)}</div>:<div className="gallery-empty">{lang==='ar'?'ستظهر صور الصيدلية هنا بعد اعتمادها.':'Approved photographs of the pharmacy will appear here.'}</div>}</div></section>
   <LocationSection lang={lang} settings={settings}/></>;
 }
 if (page==='contact') return <><div className="shell page-body"><PageIntro eyebrow={s.contact} title={s.contactTitle} description={s.contactText}/>
  <div className="contact-actions"><WAButton lang={lang} settings={settings}/><WAButton lang={lang} settings={settings} type="prescription" className="button button-outline" label={s.prescription}/><a className="button button-outline" href={'tel:'+settings.phone}><Phone size={18}/><bdi>{settings.phone}</bdi></a></div></div><LocationSection lang={lang} settings={settings}/></>;
 if (page==='privacy'||page==='terms') return <div className="shell page-body legal"><PageIntro eyebrow={s.home} title={page==='privacy'?s.privacy:s.terms}/><p className="body-large preserve-lines">{settings[page+'_'+lang]}</p>{page==='privacy'&&<ConsentSettings lang={lang}/>}<a className="text-link" href={settings.maps}><MapPin size={17}/>{s.location}<ArrowRight size={17}/></a></div>;
 notFound();
}

