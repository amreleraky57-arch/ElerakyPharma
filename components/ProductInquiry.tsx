'use client';
import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { WhatsIcon } from './Brand';
import { t } from '@/lib/i18n';
import { whatsapp, inquiry, type Lang } from '@/lib/model';
export function ProductInquiry({lang,phone,name}:{lang:Lang;phone:string;name:string}) {
 const [quantity,setQuantity]=useState(1); const s=t(lang);
 return <div className="product-inquiry"><label>{s.quantity}</label><div className="quantity-control" dir="ltr">
  <button aria-label="−" disabled={quantity<=1} onClick={()=>setQuantity(q=>Math.max(1,q-1))}><Minus size={16}/></button><span>{quantity}</span><button aria-label="+" disabled={quantity>=99} onClick={()=>setQuantity(q=>Math.min(99,q+1))}><Plus size={16}/></button>
 </div><a className="button button-primary" href={whatsapp(phone,inquiry(lang,'product',name,quantity))} target="_blank" rel="noreferrer"><WhatsIcon/>{s.inquire}</a><p className="muted">{s.confirm}</p></div>;
}

