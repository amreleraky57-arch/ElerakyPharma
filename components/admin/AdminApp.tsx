'use client';
import { useEffect, useState, type FormEvent } from 'react';
import { LayoutDashboard, Package, Tags, BadgePercent, Image as ImageIcon, FileText, Stethoscope, MessageSquareQuote, Settings, Phone, Search, KeyRound, LogOut, Plus, Pencil, Trash2, Eye, Menu, X, Upload, ArrowUpRight } from 'lucide-react';
import { Brand } from '../Brand';
import { defaults, kinds, seoPages, type Entry, type Kind, type SiteSettings } from '@/lib/model';
type Admin={id:string;email:string};
type Media={id:string;alt_ar:string;alt_en:string};
type Section='overview'|Kind|'media'|'content'|'contact'|'seo'|'account';
const nav=[
 {id:'overview',label:'نظرة عامة',icon:LayoutDashboard},{id:'products',label:'المنتجات',icon:Package},{id:'categories',label:'الفئات',icon:Tags},
 {id:'offers',label:'العروض',icon:BadgePercent},{id:'services',label:'الخدمات',icon:Stethoscope},{id:'banners',label:'لافتات الرئيسية',icon:ImageIcon},
 {id:'testimonials',label:'آراء العملاء',icon:MessageSquareQuote},{id:'gallery',label:'معرض الصيدلية',icon:ImageIcon},{id:'media',label:'مكتبة الصور',icon:ImageIcon},
 {id:'content',label:'محتوى الموقع',icon:FileText},{id:'contact',label:'معلومات التواصل',icon:Phone},{id:'seo',label:'إعدادات SEO',icon:Search},{id:'account',label:'الحساب',icon:KeyRound}
] as const;
const label=(s:Section)=>nav.find(n=>n.id===s)?.label || '';
async function api(path:string,method='GET',payload?:unknown) {
 const isForm=payload instanceof FormData;
 const res=await fetch('/api/admin/'+path,{method,headers:payload&&!isForm?{'Content-Type':'application/json'}:undefined,body:payload?(isForm?payload:JSON.stringify(payload)):undefined});
 const data=await res.json();
 const messages:Record<string,string>={
  'Invalid email or password.':'اسم الدخول أو كلمة المرور غير صحيحة.',
  'Too many attempts. Try again later.':'محاولات كثيرة. حاول لاحقاً.',
  'Check the required fields and formats.':'راجع الحقول المطلوبة وتنسيقها.',
  'Sign in required':'يرجى تسجيل الدخول.',
  'Confirm publication review and required approvals first.':'يرجى تأكيد مراجعة المحتوى والموافقات المطلوبة.',
  'This URL already exists.':'هذا الرابط مستخدم بالفعل.',
  'Move products before deleting this category.':'انقل المنتجات قبل حذف هذه الفئة.',
  'Current password is incorrect.':'كلمة المرور الحالية غير صحيحة.',
  'Move products before changing this category URL.':'انقل المنتجات قبل تعديل رابط الفئة.',
  'Use a JPEG, PNG or WebP image up to 5 MB.':'اختر صورة JPEG أو PNG أو WebP لا تتجاوز ٥ ميجابايت.',
  'Image not found.':'لم نجد الصورة المحددة.',
  'Image is used by an entry.':'الصورة مستخدمة في أحد العناصر.'
 };
 if (!res.ok) throw new Error(messages[data.error] || 'حدث خطأ أثناء العملية.');
 return data;
}
function Login({configured}:{configured:boolean}) {
 const [show,setShow]=useState(false);
 const [error,setError]=useState('');const [busy,setBusy]=useState(false);
 async function submit(e:FormEvent<HTMLFormElement>) {
  e.preventDefault();setError('');setBusy(true);
  const f=new FormData(e.currentTarget);
  try {await api('login','POST',{email:f.get('email'),password:f.get('password')});window.location.reload();}
  catch(err){setError((err as Error).message);} finally{setBusy(false);}
 }
 return <div className="admin-login"><div className="login-card"><Brand lang="ar"/><div className="login-heading"><h1>تسجيل الدخول</h1><p>لوحة إدارة صيدلية العراقي</p></div>
  {!configured&&<p className="admin-notice">يلزم إعداد قاعدة البيانات وإنشاء حساب مدير أولاً. راجع دليل التثبيت.</p>}
  <form onSubmit={submit} className="admin-form"><label className="form-field">اسم المستخدم أو البريد الإلكتروني<input name="email" type="text" maxLength={254} autoCapitalize="none" spellCheck={false} autoComplete="username" required dir="ltr"/></label>
   <div className="form-field"><label htmlFor="login-password">كلمة المرور</label><div className="password-entry"><input id="login-password" name="password" type={show?'text':'password'} autoComplete="current-password" required dir="ltr"/><button type="button" aria-pressed={show} onClick={()=>setShow(!show)}>{show?'إخفاء':'إظهار'}</button></div></div>
   {error&&<p role="alert" className="admin-error">{error}</p>}<button className="admin-primary" disabled={busy||!configured}>{busy?'جارٍ الدخول…':'دخول لوحة الإدارة'}</button></form>
  <a className="admin-back" href="/ar">العودة إلى الموقع</a></div></div>;
}
export function AdminApp({admin,configured}:{admin:Admin|null;configured:boolean}) {
 const [section,setSection]=useState<Section>('overview');const [menu,setMenu]=useState(false);const [error,setError]=useState('');
 if (!admin) return <Login configured={configured}/>;
 async function signout(){try{await api('logout','POST');window.location.reload();}catch(e){setError((e as Error).message);}}
 return <div className="admin-shell">
  <aside className={'admin-sidebar '+(menu?'shown':'')}><div className="admin-brand"><Brand lang="ar"/><small>لوحة الإدارة</small></div>
   <nav>{nav.map(n=><button key={n.id} className={section===n.id?'selected':''} onClick={()=>{setSection(n.id);setMenu(false);setError('');}}><n.icon size={19}/>{n.label}</button>)}</nav>
  </aside>
  {menu&&<button className="admin-overlay" aria-label="إغلاق القائمة" onClick={()=>setMenu(false)}/>}
  <div className="admin-main"><header className="admin-top"><button className="admin-menu" onClick={()=>setMenu(!menu)} aria-label="القائمة">{menu?<X size={20}/>:<Menu size={20}/>}</button>
   <span>صيدلية الدكتور محمد العراقي</span><div><a href="/ar" target="_blank" rel="noreferrer">عرض الموقع <ArrowUpRight size={16}/></a><button onClick={signout}><LogOut size={16}/> خروج</button></div></header>
   <main className="admin-content"><div className="admin-title"><div><small>إدارة الموقع</small><h1>{label(section)}</h1></div><span className="admin-email" dir="ltr">{admin.email}</span></div>
    {error&&<p className="admin-error">{error}</p>}
    {section==='overview'?<Overview onNavigate={setSection}/>:
     (kinds as readonly string[]).includes(section)?<Entries key={section} kind={section as Kind}/>:
     section==='media'?<MediaManager/>:section==='account'?<Account/>:<SettingsEditor key={section} section={section as 'content'|'contact'|'seo'}/>}
   </main>
  </div>
 </div>;
}
function Overview({onNavigate}:{onNavigate:(s:Section)=>void}) {
 const [counts,setCounts]=useState<Record<string,number>>({});const [error,setError]=useState('');
 useEffect(()=>{Promise.all(kinds.map(async k=>[k,(await api(k)).length] as const)).then(rows=>setCounts(Object.fromEntries(rows))).catch(e=>setError(e.message));},[]);
 return <><p className="admin-lead">تابع محتوى الموقع وأدر ما يظهر للزوار.</p>{error&&<p className="admin-error">{error}</p>}
  <div className="admin-stats">{nav.filter(n=>(kinds as readonly string[]).includes(n.id)).map(n=><button key={n.id} onClick={()=>onNavigate(n.id)}><n.icon size={23}/><span>{n.label}</span><strong>{counts[n.id]??'—'}</strong></button>)}</div>
  <div className="admin-box"><h2>إدارة المحتوى</h2><p>أضف المحتوى باللغتين واحفظه كمسودة حتى يصبح جاهزاً للنشر.</p><button className="admin-primary" onClick={()=>onNavigate('products')}><Plus size={17}/> إدارة المنتجات</button></div></>;
}
const emptyData={name_ar:'',name_en:'',description_ar:'',description_en:'',image:'',image2:'',image3:'',price:'',category:'',link:''};
type Draft={slug:string;visible:boolean;featured:boolean;sort_order:number;data:typeof emptyData};
const blank=():Draft=>({slug:'',visible:false,featured:false,sort_order:0,data:{...emptyData}});
function Entries({kind}:{kind:Kind}) {
 const [rows,setRows]=useState<Entry[]>([]);const [editing,setEditing]=useState<string|null>(null);
 const [draft,setDraft]=useState<Draft>(blank);const [media,setMedia]=useState<Media[]>([]);const [categories,setCategories]=useState<Entry[]>([]);
 const [error,setError]=useState('');const [busy,setBusy]=useState(false);const [loading,setLoading]=useState(true);
 const [slugTouched,setSlugTouched]=useState(false);
 const [reviewed,setReviewed]=useState(false);
 async function load() {try{setRows(await api(kind));}catch(e){setError((e as Error).message);}finally{setLoading(false);}}
 useEffect(()=>{load();api('media').then(setMedia).catch(()=>{});if(kind==='products')api('categories').then(setCategories).catch(()=>{});},[kind]);
 function edit(row?:Entry) {setError('');setReviewed(false);setSlugTouched(Boolean(row));setEditing(row?.id || 'new');setDraft(row?{slug:row.slug,visible:row.visible,featured:row.featured,sort_order:row.sort_order,data:{...emptyData,...row.data}}:blank());}
 function field(key:keyof typeof emptyData,value:string) {setDraft(d=>({...d,data:{...d.data,[key]:value}}));}
 async function save(e:FormEvent) {
  e.preventDefault();setBusy(true);setError('');
  try{await api(kind+(editing==='new'?'':'/'+editing),editing==='new'?'POST':'PUT',{...draft,reviewed});setEditing(null);await load();}
  catch(err){setError((err as Error).message);}finally{setBusy(false);}
 }
 async function remove(row:Entry) {
  if(!window.confirm('هل تريد حذف هذا العنصر نهائياً؟'))return;
  try{await api(kind+'/'+row.id,'DELETE');await load();}catch(e){setError((e as Error).message);}
 }
 async function upload(file:File) {
  setBusy(true);setError('');const f=new FormData();f.set('file',file);f.set('alt_ar',draft.data.name_ar);f.set('alt_en',draft.data.name_en);f.set('authentic','true');
  try{const r=await api('media','POST',f);setMedia(await api('media'));field('image',r.id);}
  catch(e){setError((e as Error).message);}finally{setBusy(false);}
 }
 if(editing) return <form className="admin-box admin-form" onSubmit={save}>
  <div className="admin-box-head"><h2>{editing==='new'?'إضافة عنصر':'تعديل العنصر'}</h2><button type="button" className="admin-secondary" onClick={()=>setEditing(null)}>إلغاء</button></div>
  {error&&<p className="admin-error" role="alert">{error}</p>}
  <div className="admin-fields"><label className="form-field">الاسم بالعربية<input required value={draft.data.name_ar} onChange={e=>field('name_ar',e.target.value)}/></label>
   <label className="form-field">الاسم بالإنجليزية<input required dir="ltr" value={draft.data.name_en} onChange={e=>{const v=e.target.value;setDraft(d=>({...d,data:{...d.data,name_en:v},slug:slugTouched?d.slug:v.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}));}}/></label>
   <label className="form-field">رابط العنصر (بالإنجليزية)<input required pattern="[a-z0-9]+(-[a-z0-9]+)*" dir="ltr" value={draft.slug} onChange={e=>{setSlugTouched(true);setDraft({...draft,slug:e.target.value});}}/></label>
   <label className="form-field">الترتيب<input type="number" min="0" max="9999" value={draft.sort_order} onChange={e=>setDraft({...draft,sort_order:Number(e.target.value)})}/></label>
   <label className="form-field">الوصف بالعربية<textarea rows={4} value={draft.data.description_ar} onChange={e=>field('description_ar',e.target.value)}/></label>
   <label className="form-field">الوصف بالإنجليزية<textarea rows={4} dir="ltr" value={draft.data.description_en} onChange={e=>field('description_en',e.target.value)}/></label>
   {kind==='products'&&<><label className="form-field">السعر بالجنيه المصري<input dir="ltr" inputMode="decimal" pattern="[0-9]{1,7}([.][0-9]{1,2})?" maxLength={10} title="أدخل السعر بالجنيه مع منزلتين عشريتين على الأكثر" value={draft.data.price} onChange={e=>field('price',e.target.value.replace(/[٠-٩۰-۹]/g,d=>String(d.charCodeAt(0)%16)).replace(/٫/g,'.').trim())}/><small>اختياري. اتركه فارغًا لعرض «اسأل عن السعر».</small></label>
    <label className="form-field">الفئة<select value={draft.data.category} onChange={e=>field('category',e.target.value)}><option value="">بدون فئة</option>{categories.map(c=><option key={c.id} value={c.slug}>{c.data.name_ar}</option>)}</select></label></>}
   <label className="form-field">الصورة<select value={draft.data.image} onChange={e=>field('image',e.target.value)}><option value="">بدون صورة</option>{media.map(m=><option key={m.id} value={m.id}>{m.alt_ar || m.alt_en || m.id}</option>)}</select></label>
   {kind==='products'&&(['image2','image3'] as const).map((key,i)=><label className="form-field" key={key}>صورة إضافية {i+1}<select value={draft.data[key]} onChange={e=>field(key,e.target.value)}><option value="">بدون صورة</option>{media.map(m=><option key={m.id} value={m.id}>{m.alt_ar || m.alt_en || m.id}</option>)}</select></label>)}
   <label className="form-field">رفع صورة معتمدة<input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={e=>{const f=e.target.files?.[0];if(f && window.confirm('هل هذه صورة أصلية للصيدلية ولديك إذن باستخدامها؟')) upload(f);}}/></label>
  </div>
  <div className="admin-checks"><label><input type="checkbox" checked={draft.visible} onChange={e=>setDraft({...draft,visible:e.target.checked})}/> ظاهر للزوار</label>
   {(kind==='products'||kind==='categories')&&<label><input type="checkbox" checked={draft.featured} onChange={e=>setDraft({...draft,featured:e.target.checked})}/> {kind==='products'?'منتج مميز':'فئة مميزة'}</label>}</div>
  {kind==='gallery'&&<p className="muted">أضف صوراً أصلية للواجهة أو المدخل أو الداخل أو الرفوف أو الكاونتر أو الموظفين بإذنهم.</p>}
  {draft.visible&&<div className="admin-checks"><label><input type="checkbox" required checked={reviewed} onChange={e=>setReviewed(e.target.checked)}/> راجعت المحتوى وحصلت على أذونات النشر والموافقات الإعلانية اللازمة. لا أُعلن عن دواء مقيد أو يتطلب وصفة.</label></div>}
  <details className="admin-preview"><summary><Eye size={17}/> معاينة المحتوى</summary><div className="preview-columns"><div><small>العربية</small><h3>{draft.data.name_ar||'—'}</h3><p>{draft.data.description_ar}</p>{kind==='products'&&<strong>{draft.data.price?draft.data.price+' ج.م':'اسأل عن السعر'}</strong>}</div><div dir="ltr"><small>English</small><h3>{draft.data.name_en||'—'}</h3><p>{draft.data.description_en}</p>{kind==='products'&&<strong>{draft.data.price?draft.data.price+' EGP':'Ask for price'}</strong>}</div></div>
   {draft.data.image&&<img src={'/media/'+draft.data.image} alt="معاينة"/>}</details>
  <button className="admin-primary" disabled={busy}>{busy?'جارٍ الحفظ…':'حفظ التغييرات'}</button>
 </form>;
 return <div className="admin-box"><div className="admin-box-head"><h2>{label(kind)}</h2><button className="admin-primary" onClick={()=>edit()}><Plus size={17}/> إضافة</button></div>
  {error&&<p className="admin-error" role="alert">{error}</p>}
  {loading?<p>جارٍ التحميل…</p>:rows.length?<div className="admin-table">{rows.map(row=><div className="admin-row" key={row.id}>
   <div><strong>{row.data.name_ar}</strong><small dir="ltr">{row.data.name_en}</small>{kind==='products'&&<small>{row.data.price?row.data.price+' ج.م':'اسأل عن السعر'}</small>}</div><span className={'status '+(row.visible?'published':'')}>{row.visible?'منشور':'مسودة'}</span>
   <div className="row-actions"><a href={'/admin/preview/'+kind+'/'+row.id} target="_blank" rel="noreferrer" aria-label="معاينة"><Eye size={17}/></a><button onClick={()=>edit(row)} aria-label="تعديل"><Pencil size={17}/></button><button onClick={()=>remove(row)} aria-label="حذف"><Trash2 size={17}/></button></div>
  </div>)}</div>:<p className="admin-empty">لا يوجد محتوى بعد. استخدم زر الإضافة للبدء.</p>}</div>;
}
function MediaManager() {
 const [rows,setRows]=useState<Media[]>([]);const [error,setError]=useState('');const [busy,setBusy]=useState(false);
 const [editing,setEditing]=useState<Media|null>(null);
 async function load(){setRows(await api('media'));}
 useEffect(()=>{load().catch(e=>setError(e.message));},[]);
 async function upload(e:FormEvent<HTMLFormElement>) {e.preventDefault();setBusy(true);setError('');const form=e.currentTarget;
  try{await api('media','POST',new FormData(form));form.reset();await load();}catch(err){setError((err as Error).message);}finally{setBusy(false);}}
 async function remove(id:string){if(!window.confirm('حذف الصورة نهائياً؟'))return;try{await api('media/'+id,'DELETE');await load();}catch(e){setError((e as Error).message);}}
 async function saveAlt(e:FormEvent) {e.preventDefault();if(!editing)return;try{await api('media/'+editing.id,'PUT',{alt_ar:editing.alt_ar,alt_en:editing.alt_en});setEditing(null);await load();}catch(err){setError((err as Error).message);}}
 return <div className="admin-box"><h2>مكتبة الصور</h2><form onSubmit={upload} className="admin-form"><div className="admin-fields">
  <label className="form-field">الصورة<input name="file" type="file" accept="image/jpeg,image/png,image/webp" required/></label>
  <label className="form-field">وصف عربي<input name="alt_ar" required maxLength={180}/></label><label className="form-field">وصف إنجليزي<input name="alt_en" required dir="ltr" maxLength={180}/></label>
  </div><label className="admin-checks"><input type="checkbox" name="authentic" value="true" required/> أؤكد أن الصورة للصيدلية الفعلية ولدي إذن باستخدامها</label><button className="admin-primary" disabled={busy}><Upload size={17}/> رفع الصورة</button></form>
  <p className="muted">تظل الصور خاصة حتى ربطها بعنصر منشور. انشر صور المعرض من قسم معرض الصيدلية.</p>
  {editing&&<form className="admin-form" onSubmit={saveAlt}><label className="form-field">وصف عربي<input required value={editing.alt_ar} onChange={e=>setEditing({...editing,alt_ar:e.target.value})}/></label><label className="form-field">وصف إنجليزي<input required dir="ltr" value={editing.alt_en} onChange={e=>setEditing({...editing,alt_en:e.target.value})}/></label><button className="admin-primary">حفظ الوصف</button><button type="button" onClick={()=>setEditing(null)}>إلغاء</button></form>}
  {error&&<p className="admin-error">{error}</p>}<div className="media-grid">{rows.map(m=><div key={m.id}><img src={'/media/'+m.id+'?w=480'} alt={m.alt_ar||m.alt_en||''}/><button onClick={()=>setEditing(m)}><Pencil size={16}/> الوصف</button><button onClick={()=>remove(m.id)}><Trash2 size={16}/> حذف</button></div>)}</div></div>;
}
const settingsFields={
 content:['announcement','heroTitle','heroText','about','privacy','terms'],contact:['phone','maps','address_en','address_ar'],seo:['seoTitle','seoDescription']
};
const fieldNames:Record<string,string>={announcement:'الشريط العلوي',heroTitle:'عنوان الرئيسية',heroText:'مقدمة الرئيسية',about:'عن الصيدلية',privacy:'سياسة الخصوصية',terms:'الشروط والأحكام',phone:'رقم الهاتف',maps:'رابط خرائط جوجل',address_en:'العنوان بالإنجليزية',address_ar:'العنوان بالعربية',seoTitle:'عنوان محركات البحث',seoDescription:'وصف محركات البحث'};
function SettingsEditor({section}:{section:'content'|'contact'|'seo'}) {
 const [data,setData]=useState<SiteSettings>({...defaults});const [ready,setReady]=useState(false);const [msg,setMsg]=useState('');const [error,setError]=useState('');
 useEffect(()=>{api('settings').then(d=>{setData(d);setReady(true);}).catch(e=>setError(e.message));},[]);
 const keys=section==='contact'?settingsFields.contact:section==='seo'?
  ['seoTitle','seoDescription',...seoPages.flatMap(p=>['seo'+p[0].toUpperCase()+p.slice(1)+'Title','seo'+p[0].toUpperCase()+p.slice(1)+'Description'])].flatMap(k=>[k+'_ar',k+'_en']):
  settingsFields.content.flatMap(k=>[k+'_ar',k+'_en']);
 async function save(e:FormEvent){e.preventDefault();setError('');setMsg('');try{await api('settings','PUT',data);setMsg('تم حفظ التغييرات.');}catch(err){setError((err as Error).message);}}
 return <form className="admin-box admin-form" onSubmit={save}><div className="admin-fields">{keys.map(k=>{
  const base=k.replace(/_(ar|en)$/,'');const page=seoPages.find(p=>base.startsWith('seo'+p[0].toUpperCase()+p.slice(1)));
  const name=fieldNames[k] || fieldNames[base] || (page?((base.endsWith('Title')?'عنوان ':'وصف ')+(nav.find(n=>n.id===page)?.label || (page==='about'?'من نحن':page==='privacy'?'الخصوصية':page==='terms'?'الشروط':'الصفحة'))):k);
  const suffix=fieldNames[k]?'':k.endsWith('_ar')?' بالعربية':k.endsWith('_en')?' بالإنجليزية':'';
  const long=/heroTitle|Text|about|privacy|terms|Description/.test(k);
  return <label className={'form-field '+(long?'wide':'')} key={k}>{name}{suffix}{long?
   <textarea rows={4} value={data[k]||''} dir={k.endsWith('_en')?'ltr':'rtl'} onChange={e=>setData({...data,[k]:e.target.value})}/>:
   <input value={data[k]||''} dir={k.endsWith('_en')||['phone','maps'].includes(k)?'ltr':'rtl'} onChange={e=>setData({...data,[k]:e.target.value})}/>}</label>;
 })}</div>{error&&<p className="admin-error">{error}</p>}{msg&&<p className="admin-success">{msg}</p>}<button className="admin-primary" disabled={!ready}>حفظ التغييرات</button></form>;
}
function Account() {
 const [msg,setMsg]=useState('');const [error,setError]=useState('');
 async function save(e:FormEvent<HTMLFormElement>) {e.preventDefault();const f=new FormData(e.currentTarget);setError('');
  try{await api('password','POST',{current:f.get('current'),next:f.get('next')});window.location.reload();}catch(err){setError((err as Error).message);}}
 return <form className="admin-box admin-form" onSubmit={save}><h2>تغيير كلمة المرور</h2><label className="form-field">كلمة المرور الحالية<input name="current" type="password" autoComplete="current-password" required/></label>
  <label className="form-field">كلمة المرور الجديدة (14 حرفاً على الأقل)<input name="next" type="password" minLength={14} maxLength={128} autoComplete="new-password" required/></label>
  {error&&<p className="admin-error">{error}</p>}{msg&&<p>{msg}</p>}<button className="admin-primary">تغيير كلمة المرور</button></form>;
}

