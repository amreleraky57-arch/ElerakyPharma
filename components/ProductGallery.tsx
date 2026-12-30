'use client';
import {useState} from 'react';
import {localized, type Lang} from '@/lib/model';
import {t} from '@/lib/i18n';
import {MediaImage} from './MediaImage';

export function ProductGallery({data,lang}:{data:Record<string,string>;lang:Lang}){
 const ids=[data.image,data.image2,data.image3].filter(Boolean);
 const [index,setIndex]=useState(0);
 const name=localized(data,'name',lang);
 return <div>
  <div className="detail-image">{ids.length?<MediaImage id={ids[index]||ids[0]} alt={name} sizes="(max-width:760px) 100vw, 50vw" priority/>:<span>{t(lang).noImage}</span>}</div>
  {ids.length>1&&<div className="thumbs">{ids.map((id,i)=><button key={id} type="button" aria-pressed={i===index} aria-label={(lang==='ar'?'صورة ':'Image ')+(i+1)} onClick={()=>setIndex(i)}><MediaImage id={id} alt="" sizes="75px"/></button>)}</div>}
 </div>
}
