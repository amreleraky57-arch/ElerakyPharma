import '../../globals.css';
import '../../identity.css';
import { notFound } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer, FloatingWA } from '@/components/Shared';
import { Consent } from '@/components/Consent';
import { getSettings, getEntries } from '@/lib/content';
import type { Lang } from '@/lib/model';
export const dynamic='force-dynamic';
export default async function PublicLayout({children,params}:{children:React.ReactNode;params:Promise<{lang:string}>}) {
 const {lang}=await params; if (lang!=='en'&&lang!=='ar') notFound();
 const [settings,categories,products]=await Promise.all([getSettings(),getEntries('categories'),getEntries('products')]);
 return <html lang={lang} dir={lang==='ar'?'rtl':'ltr'}><body>
  <a className="skip-link" href="#main">{lang==='ar'?'تجاوز إلى المحتوى':'Skip to content'}</a>
  <Header categories={categories} products={products} lang={lang as Lang} settings={settings}/><main id="main">{children}</main>
  <Footer lang={lang as Lang} settings={settings}/><FloatingWA lang={lang as Lang} settings={settings}/>
  <Consent lang={lang as Lang} ga={process.env.NEXT_PUBLIC_GA_ID || ''} pixel={process.env.NEXT_PUBLIC_META_PIXEL_ID || ''}/>
 </body></html>;
}

