import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { currentAdmin } from '@/lib/auth';
import { allEntries } from '@/lib/content';
import { kinds, localized, type Kind, type Lang } from '@/lib/model';
import { ProductGallery } from '@/components/ProductGallery';
export const dynamic='force-dynamic';
export const metadata={robots:{index:false,follow:false},title:'معاينة المحتوى'};
export default async function Preview({params,searchParams}:{params:Promise<{kind:string;id:string}>;searchParams:Promise<{lang?:string}>}) {
 if (!await currentAdmin()) redirect('/admin');
 const {kind,id}=await params; if (!(kinds as readonly string[]).includes(kind)) notFound();
 const entry=(await allEntries(kind as Kind)).find(e=>e.id===id); if (!entry) notFound();
 const lang:Lang=(await searchParams).lang==='en'?'en':'ar';
 const name=localized(entry.data,'name',lang); const description=localized(entry.data,'description',lang);
 return <div className="preview-page"><div className="preview-toolbar"><a href="/admin">العودة للإدارة</a><strong>معاينة محفوظة</strong>
  <div><Link href={'?lang=ar'}>العربية</Link><Link href={'?lang=en'}>English</Link></div></div>
  <div className="preview-site shell" lang={lang} dir={lang==='ar'?'rtl':'ltr'}>
   {kind==='banners'?<div className="hero-grid"><div><div className="section-kicker">ELERAKY</div><h1>{name}</h1><p className="body-large">{description}</p></div>
    {entry.data.image?<div className="banner-image"><img src={'/media/'+entry.data.image} alt={name}/></div>:<img src="/hero768.webp" alt="ELERAKY"/>}</div>:
    <div className="detail-grid"><ProductGallery data={entry.data} lang={lang}/>
     <div><h1>{name}</h1><p className="body-large preserve-lines">{description}</p>{kind==='products'&&entry.data.price&&<p className="price-line">{entry.data.price} EGP</p>}</div>
    </div>}
  </div></div>;
}

