'use client';
import {useState} from 'react';
import {Minus, Plus} from 'lucide-react';
import {WhatsIcon} from './Brand';
import {t} from '@/lib/i18n';
import {whatsapp, inquiry, type Lang} from '@/lib/model';

export function Price({lang,price,quantity=1}:{lang:Lang;price?:string;quantity?:number}) {
 const ar=lang==='ar';
 if(!price)return <span className="ask-price">{ar?'اسأل عن السعر':'Ask for price'}</span>;
 const [pounds,decimal='']=price.split('.');
 const total=(Number(pounds)*100+Number(decimal.padEnd(2,'0')))*quantity;
 const amount=Math.floor(total/100).toLocaleString('en-US')+'.'+String(total%100).padStart(2,'0');
 return <bdi className="money" dir="ltr">{amount} {ar?'ج.م':'EGP'}</bdi>;
}

type Props={lang:Lang;phone:string;name:string;price?:string};
export function ProductInquiry({lang,phone,name,price}:Props) {
 const [quantity,setQuantity]=useState(1);
 const s=t(lang), ar=lang==='ar';
 return <div className="product-inquiry">
  <div className="unit-price"><span>{ar?'سعر الوحدة':'Unit price'}</span><Price lang={lang} price={price}/></div>
  <div className="quantity-row">
   <span>{s.quantity}</span>
   <div className="quantity-control" dir="ltr" role="group" aria-label={s.quantity}>
    <button type="button" aria-label={ar?'تقليل الكمية':'Decrease quantity'} disabled={quantity<=1} onClick={()=>setQuantity(q=>Math.max(1,q-1))}><Minus size={16}/></button>
    <span aria-live="polite">{quantity}</span>
    <button type="button" aria-label={ar?'زيادة الكمية':'Increase quantity'} disabled={quantity>=99} onClick={()=>setQuantity(q=>Math.min(99,q+1))}><Plus size={16}/></button>
   </div>
  </div>
  {price&&<div className="estimate" aria-live="polite"><span>{ar?'الإجمالي التقريبي':'Estimated total'}</span><Price lang={lang} price={price} quantity={quantity}/></div>}
  <a className="button button-primary" href={whatsapp(phone,inquiry(lang,'product',name,quantity))} target="_blank" rel="noreferrer"><WhatsIcon/>{s.inquire}</a>
  <p className="muted">{s.confirm}</p>
 </div>;
}
