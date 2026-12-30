import type { Lang } from '@/lib/model';
export function Mark({className=''}:{className?:string}) {
 return <svg className={className} viewBox="0 0 64 64" aria-hidden="true" fill="none">
  <path fill="currentColor" d="M14 3h48L51 14H3zm-1 22h27L29 36H2zm-1 22h50L51 58H1z"/></svg>;
}
export function Brand({lang='en'}:{lang?:Lang}) {
 return <span className="brand"><Mark className="brand-mark"/><span className="brand-type" dir="ltr"><strong>ELERAKY</strong><small>PHARMACY</small></span><span className="sr-only">{lang==='ar'?'صيدلية العراقي':'Eleraky Pharmacy'}</span></span>;
}
export function WhatsIcon({size=20}:{size?:number}) {
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.4-4.6A8.5 8.5 0 1 1 20.5 11.7Z"/><path d="M8.5 8.2c.3-.4.7-.5 1-.1l1 1.8c.2.3.1.6-.2.9l-.5.5c.6 1.3 1.5 2.2 2.9 2.9l.7-.8c.3-.3.5-.3.9-.1l1.7.8c.4.2.4.6.2 1-.4 1-1.3 1.4-2.3 1.2-2.7-.5-6-3.4-6.7-6.1-.2-.8.3-1.5 1.3-2Z" strokeWidth="1.4"/></svg>;
}
export function TileArt({variant}:{variant:number}) {
 return <svg className="tile-art" viewBox="0 0 220 130" aria-hidden="true" fill="none">
  {variant===0 ? <g stroke="currentColor" strokeWidth="1.3">{Array.from({length:8},(_,i)=><path key={i} d={'M'+(35+i*10)+' 103 L'+(76+i*10)+' 25 L'+(163+i*5)+' 10 L'+(124+i*5)+' 90 Z'}/>)}</g>
   : variant===1 ? <g stroke="currentColor" strokeWidth="1.3">{Array.from({length:8},(_,i)=><ellipse key={i} cx="110" cy="65" rx={25+i*9} ry={12+i*5} transform="rotate(-24 110 65)"/>)}</g>
   : <g stroke="currentColor" strokeWidth="1.3">{Array.from({length:8},(_,i)=><path key={i} d={'M'+(31+i*11)+' 102 L'+(74+i*8)+' 21 L'+(122+i*8)+' 59 L'+(78+i*11)+' 118 Z'}/>)}</g>}
 </svg>;
}

