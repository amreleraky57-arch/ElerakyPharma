import type { MetadataRoute } from 'next';
import { getEntries } from '@/lib/content';
import { siteUrl } from '@/lib/model';
export const dynamic='force-dynamic';
export default async function sitemap():Promise<MetadataRoute.Sitemap> {
 const products=await getEntries('products');
 const paths=['','about','products','offers','services','contact','privacy','terms',...products.map(p=>'products/'+p.slug)];
 return paths.flatMap(p=>(['en','ar'] as const).map(lang=>({url:siteUrl()+'/'+lang+(p?'/'+p:''),alternates:{languages:{en:siteUrl()+'/en'+(p?'/'+p:''),ar:siteUrl()+'/ar'+(p?'/'+p:'')}}})));
}

