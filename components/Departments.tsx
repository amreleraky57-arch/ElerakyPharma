'use client';
import Link from 'next/link';
import {useState} from 'react';
import {PackageOpen} from 'lucide-react';
import {MediaImage} from './MediaImage';
import {departments,departmentOrder} from '@/lib/departments';
import {localized,type Lang,type Entry} from '@/lib/model';
import {route} from '@/lib/i18n';

export function CategoryPhoto({item}:{item:Entry}){
 const index=departments.findIndex(x=>x.slug===item.slug);
 return <span className="department-photo" aria-hidden="true">
  {item.data.image?<MediaImage id={item.data.image} sizes="200px" alt=""/>:
   index<0?<PackageOpen size={34} strokeWidth={1.3}/>:
   <span className="artwork" style={{backgroundPosition:(index%4)*100/3+'% '+Math.floor(index/4)*50+'%'}}/>}
 </span>;
}

type Props={lang:Lang;items:Entry[];home?:boolean};
export function Departments({lang,items,home=false}:Props){
 const ar=lang==='ar';
 const [full,setFull]=useState(!home);
 const list=departmentOrder(items);
 if(!list.length)return null;
 return <section className={'departments'+(home?' shell':'')} id="departments" aria-labelledby="shop-by">
  <div className="shop-heading">
   <h2 id="shop-by">{ar?'تسوّق حسب الفئة':'Shop by category'}</h2>
   {home&&list.length>6&&<button type="button" className="expand-shop" aria-controls="shop-grid" aria-expanded={full} onClick={()=>setFull(!full)}>
    {ar?(full?'عرض أقل':'عرض كل الفئات'):(full?'Show less':'View all categories')}
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">{[2,11].flatMap(x=>[2,11].map(y=><rect key={x+'-'+y} x={x} y={y} rx="1.5" width="6.4" height="6.4"/>))}</svg>
   </button>}
  </div>
  <div className="department-grid" id="shop-grid">{(full?list:list.slice(0,6)).map(item=>
   <Link className="department" key={item.id} href={route(lang,'products?category='+encodeURIComponent(item.slug))}>
    <CategoryPhoto item={item}/><span>{localized(item.data,'name',lang)}</span>
   </Link>)}</div>
 </section>;
}
