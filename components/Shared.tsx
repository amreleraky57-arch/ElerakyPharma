import Link from 'next/link';
import { ArrowUpRight, ArrowRight, MapPin, Phone } from 'lucide-react';
import { Brand, WhatsIcon } from './Brand';
import { t, route } from '@/lib/i18n';
import { inquiry, whatsapp, type Lang, type SiteSettings } from '@/lib/model';
export function WAButton({lang,settings,type='general',className='button button-primary',label}:{lang:Lang;settings:SiteSettings;type?:'general'|'prescription';className?:string;label?:string}) {
 return <a className={className} href={whatsapp(settings.phone,inquiry(lang,type))} target="_blank" rel="noreferrer"><WhatsIcon/>{label || t(lang).whatsapp}</a>;
}
export function FloatingWA({lang,settings}:{lang:Lang;settings:SiteSettings}) {
 return <a className="floating-wa" href={whatsapp(settings.phone,inquiry(lang,'general'))} target="_blank" rel="noreferrer" aria-label={t(lang).whatsapp}><WhatsIcon size={25}/></a>;
}
export function Footer({lang,settings}:{lang:Lang;settings:SiteSettings}) {
 const s=t(lang);
 return <footer className="site-footer"><div className="shell">
  <div className="footer-grid"><div><Link href={route(lang)} className="brand-link"><Brand lang={lang}/></Link><p>{s.footerText}</p></div>
   <div><h3>{s.homeLabel}</h3><div className="footer-links">{[['about',s.about],['products',s.products],['offers',s.offers],['services',s.services]].map(([p,l])=><Link key={p} href={route(lang,p)}>{l}</Link>)}</div></div>
   <div><h3>{s.contact}</h3><div className="footer-links"><a href={'tel:'+settings.phone}><Phone size={15}/><span dir="ltr">{settings.phone}</span></a><a href={settings.maps} target="_blank" rel="noreferrer"><MapPin size={15}/>{settings['address_'+lang]}</a><Link href={route(lang,'contact')}>{s.contactNav}</Link></div></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} ELERAKY PHARMACY</span><div><Link href={route(lang,'privacy')}>{s.privacy}</Link><Link href={route(lang,'terms')}>{s.terms}</Link><Link href="/admin">{s.admin}</Link></div></div>
 </div></footer>;
}
export function TextLink({href,children}:{href:string;children:React.ReactNode}) {
 return <Link href={href} className="text-link">{children}</Link>;
}
export function ExternalLink({href,children}:{href:string;children:React.ReactNode}) {
 return <a href={href} target="_blank" rel="noreferrer" className="button button-outline">{children}</a>;
}
export function PageIntro({eyebrow,title,description}:{eyebrow:string;title:string;description?:string}) {
 return <div className="page-intro"><div className="eyebrow"><span/>{eyebrow}</div><h1>{title}</h1>{description&&<p>{description}</p>}</div>;
}

