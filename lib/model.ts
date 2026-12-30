import { z } from 'zod';
export type Lang = 'en' | 'ar';
export const kinds = ['products','categories','offers','services','banners','testimonials','gallery'] as const;
export type Kind = typeof kinds[number];
export type Entry = { id:string; kind:Kind; slug:string; data:Record<string,string>; visible:boolean; featured:boolean; sort_order:number };
export type SiteSettings = Record<string,string>;
export const seoPages = ['about','products','offers','services','contact','privacy','terms'] as const;
export const defaults: SiteSettings = {
 phone:'01226394885', maps:'https://maps.app.goo.gl/nB4exJ8kuosujDyDA',
 announcement_en:'Ask the pharmacist about prices and availability on WhatsApp', announcement_ar:'للاستفسار عن الأسعار والتوافر، تواصل مع الصيدلي عبر واتساب',
 heroTitle_en:'Dr. Mohamed\nEl-Eleraky Pharmacy', heroTitle_ar:'صيدلية الدكتور\nمحمد العراقي',
 heroText_en:'Looking for a product or have a prescription question? Browse the catalog or ask our pharmacist on WhatsApp.',
 heroText_ar:'تصفّح منتجات الصيدلية، واسأل الصيدلي مباشرةً عن الأسعار والتوافر أو عن وصفتك الطبية عبر واتساب.',
 about_en:'Dr. Mohamed El-Eleraky Pharmacy is based in Tanta, Egypt. This website helps our community find information and contact the pharmacy directly.',
 about_ar:'نحن صيدلية الدكتور محمد العراقي في طنطا، مصر. لو بتدور على منتج أو عندك سؤال عن وصفة، تقدر تتواصل مع الصيدلي قبل زيارتك.',
 address_en:'Tanta, Egypt', address_ar:'طنطا، مصر',
 privacy_en:'We collect no customer account information on this website. If optional analytics are enabled, they load only after you agree. You can reset your choice here. If you contact us through WhatsApp, your information is handled through that service. Please avoid sharing sensitive information unless necessary for your inquiry. Contact the pharmacy with privacy questions.',
 privacy_ar:'لا نجمع معلومات حسابات العملاء على هذا الموقع. إذا فُعّلت التحليلات الاختيارية، فلن تعمل إلا بعد موافقتك. يمكنك تغيير اختيارك هنا. عند التواصل عبر واتساب، تُعالج معلوماتك من خلال تلك الخدمة. يُرجى تجنب مشاركة معلومات حساسة إلا عند الضرورة. تواصل مع الصيدلية لأي استفسار عن الخصوصية.',
 terms_en:'Website information is for general reference. Product listings do not guarantee availability or price. The pharmacist must confirm pricing, availability, prescription requirements and delivery arrangements. Orders are not completed on this website.',
 terms_ar:'معلومات الموقع للرجوع العام. لا تضمن قوائم المنتجات التوفر أو السعر. يجب أن يؤكد الصيدلي الأسعار والتوفر ومتطلبات الوصفة وترتيبات التوصيل. لا تُستكمل الطلبات على هذا الموقع.',
 seoTitle_en:'Dr. Mohamed El-Eleraky Pharmacy | Tanta', seoTitle_ar:'صيدلية الدكتور محمد العراقي | طنطا',
 seoDescription_en:'Explore Eleraky Pharmacy in Tanta, Egypt. Browse the catalog and contact the pharmacy team on WhatsApp.',
 seoDescription_ar:'تعرّف على صيدلية الدكتور محمد العراقي في طنطا، وتصفّح الكتالوج وتواصل مع فريق الصيدلية عبر واتساب.'
};
const pageSeo:Record<(typeof seoPages)[number], [string,string,string,string]> = {
 about:['About the pharmacy','عن الصيدلية','Learn about Dr. Mohamed El-Eleraky Pharmacy in Tanta, Egypt.','تعرّف على صيدلية الدكتور محمد العراقي في طنطا بمصر.'],
 products:['Product catalog','كتالوج المنتجات','Browse published product listings and inquire directly with the pharmacy team.','تصفح المنتجات المنشورة واستفسر مباشرة من فريق الصيدلية.'],
 offers:['Pharmacy offers','عروض الصيدلية','See promotions published by the El-Eleraky Pharmacy team in Tanta.','اطّلع على العروض التي ينشرها فريق صيدلية العراقي في طنطا.'],
 services:['Pharmacy services','خدمات الصيدلية','Read service information shared by the pharmacy team in Tanta.','اقرأ معلومات الخدمات التي يشاركها فريق الصيدلية في طنطا.'],
 contact:['Contact the pharmacy','تواصل مع الصيدلية','Find contact options and directions for El-Eleraky Pharmacy in Tanta.','تعرّف على طرق التواصل واتجاهات الوصول لصيدلية العراقي في طنطا.'],
 privacy:['Privacy policy','سياسة الخصوصية','Read the privacy information for the El-Eleraky Pharmacy website.','اقرأ معلومات الخصوصية الخاصة بموقع صيدلية العراقي.'],
 terms:['Terms and conditions','الشروط والأحكام','Read the terms for using the El-Eleraky Pharmacy website and catalog.','اقرأ شروط استخدام موقع صيدلية العراقي والكتالوج.']
};
for (const page of seoPages) {
 const prefix='seo'+page[0].toUpperCase()+page.slice(1);
 const [te,ta,de,da]=pageSeo[page];
 Object.assign(defaults,{[prefix+'Title_en']:te,[prefix+'Title_ar']:ta,[prefix+'Description_en']:de,[prefix+'Description_ar']:da});
}
export const localized = (data:Record<string,string>, key:string, lang:Lang) => data[key+'_'+lang] || data[key+'_'+(lang==='ar'?'en':'ar')] || '';
const short = z.string().trim().max(180).default('');
const long = z.string().trim().max(5000).default('');
export const entrySchema = z.object({
 slug:z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(100),
 visible:z.boolean(), featured:z.boolean(), sort_order:z.number().int().min(0).max(9999), reviewed:z.boolean().default(false),
 data:z.object({
  name_en:short, name_ar:short, description_en:long, description_ar:long,
  image: z.string().regex(/^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?$/).default(''),
  image2:z.string().uuid().or(z.literal('')).default(''), image3:z.string().uuid().or(z.literal('')).default(''),
  price:z.string().regex(/^(?:\d{1,7}(?:\.\d{1,2})?)?$/).default(''),
  category:z.string().max(100).default(''), link:z.string().max(500).default('')
 }).strict()
}).superRefine((v,ctx) => {
 if (!v.data.name_en || !v.data.name_ar) ctx.addIssue({code:'custom',message:'Both Arabic and English names are required.'});
});
export function isMapUrl(value:string) {
 try {
  const url=new URL(value);
  if(url.protocol!=='https:'||url.username||url.password||url.port) return false;
  if(url.hostname==='maps.app.goo.gl')return /^\/[A-Za-z0-9_-]+\/?$/.test(url.pathname);
  return /^(www\.)?google\.(com|com\.eg)$/.test(url.hostname)&&/^\/maps(\/|$)/.test(url.pathname);
 } catch {return false;}
}
export const settingsSchema = z.record(z.string(),z.string().trim().max(5000)).refine(v => Object.keys(v).every(k=>Object.hasOwn(defaults,k)),'Unknown setting').refine(v=>!v.phone || /^01[0125]\d{8}$/.test(v.phone),'Invalid Egyptian phone number').refine(v=>!v.maps || isMapUrl(v.maps),'Use an HTTPS Google Maps link');
export function whatsapp(phone:string, message:string) {
 const digits=phone.replace(/\D/g,'').replace(/^0/,'20');
 return 'https://wa.me/'+digits+'?text='+encodeURIComponent(message);
}
export function inquiry(lang:Lang, type:'general'|'prescription'|'product', name='', quantity=1) {
 if (lang==='ar') return type==='product' ? 'مرحباً، أود الاستفسار عن '+name+'، الكمية: '+quantity+'. يرجى تأكيد السعر والتوفر.' : type==='prescription' ? 'مرحباً، أود الاستفسار عن وصفة طبية.' : 'مرحباً، لدي استفسار لصيدلية الدكتور محمد العراقي.';
 return type==='product' ? 'Hello, I would like to inquire about '+name+', quantity: '+quantity+'. Please confirm price and availability.' : type==='prescription' ? 'Hello, I have a prescription inquiry.' : 'Hello, I have an inquiry for El-Eleraky Pharmacy.';
}
export const siteUrl = () => (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/,'');

