import type {Entry} from './model';

// These are navigation topics only. They never imply that any item is in stock.
export const departments:Entry[] = [
 [
  "skin-care",
  "العناية بالبشرة",
  "Skin care"
 ],
 [
  "hair-care",
  "العناية بالشعر",
  "Hair care"
 ],
 [
  "mother-baby",
  "الأم والطفل",
  "Mother & baby"
 ],
 [
  "oral-care",
  "الفم والأسنان",
  "Oral care"
 ],
 [
  "sun-care",
  "الوقاية من الشمس",
  "Sun care"
 ],
 [
  "vitamins",
  "الفيتامينات",
  "Vitamins"
 ],
 [
  "personal-care",
  "العناية الشخصية",
  "Personal care"
 ],
 [
  "devices",
  "الأجهزة الطبية",
  "Health devices"
 ],
 [
  "first-aid",
  "الإسعافات الأولية",
  "First aid"
 ],
 [
  "makeup",
  "مستحضرات التجميل",
  "Makeup"
 ],
 [
  "mens-care",
  "العناية بالرجال",
  "Men’s care"
 ],
 [
  "fragrance",
  "العطور",
  "Fragrance"
 ]
].map(([slug,name_ar,name_en],index)=>({
 id:'0ed0e601-d70c-4c77-9f56-'+String(index+1).padStart(12,'0'),kind:'categories',slug,
 visible:true,featured:false,sort_order:(index+1)*10,
 data:{name_ar,name_en,description_ar:'',description_en:'',image:'',image2:'',image3:'',category:'',price:'',link:''}
}));

export const departmentOrder=(categories:Entry[])=>[...categories].sort((a,b)=>
 Number(b.featured)-Number(a.featured)||a.sort_order-b.sort_order
);
export const normalize=(term:string)=>term.toLowerCase().normalize('NFKD')
 .replace(/[\u0300-\u036f\u064b-\u065f\u0670ـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').trim();
