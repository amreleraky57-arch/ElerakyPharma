'use client';
import { useEffect, useState } from 'react';
import type { Lang } from '@/lib/model';
export function Consent({lang,ga,pixel}:{lang:Lang;ga:string;pixel:string}) {
 const [choice,setChoice]=useState<string|null>(null);
 useEffect(()=>{setChoice(localStorage.getItem('eleraky_analytics') || 'unset');},[]);
 useEffect(()=>{
  if (choice!=='yes') return;
  if (/^G-[A-Z0-9]+$/.test(ga) && !document.getElementById('eleraky-ga')) {
   const script=document.createElement('script'); script.id='eleraky-ga'; script.async=true; script.src='https://www.googletagmanager.com/gtag/js?id='+ga; document.head.appendChild(script);
   const w=window as unknown as {dataLayer:unknown[]}; w.dataLayer=w.dataLayer||[];
   function gtag(..._args:unknown[]) {w.dataLayer.push(arguments);}
   gtag('js',new Date()); gtag('config',ga);
  }
  if (/^\d+$/.test(pixel) && !document.getElementById('eleraky-pixel')) {
   const w=window as unknown as {fbq:((...args:unknown[])=>void)&{callMethod?: (...args:unknown[])=>void;queue?:unknown[][];loaded?:boolean;version?:string};_fbq?:unknown};
   const fb=((...args:unknown[])=>{if(fb.callMethod) fb.callMethod(...args); else fb.queue?.push(args);}) as typeof w.fbq;
   fb.queue=[]; fb.loaded=true; fb.version='2.0'; w.fbq=fb; w._fbq=fb;
   const script=document.createElement('script'); script.id='eleraky-pixel'; script.async=true; script.src='https://connect.facebook.net/en_US/fbevents.js'; document.head.appendChild(script);
   fb('init',pixel); fb('track','PageView');
  }
 },[choice,ga,pixel]);
 function select(v:string) {localStorage.setItem('eleraky_analytics',v);setChoice(v);}
 if ((!ga&&!pixel) || choice!=='unset') return null;
 return <aside className="consent" aria-label="Analytics"><p>{lang==='ar'?'هل تسمح بتحليلات الاستخدام الاختيارية؟':'Allow optional usage analytics?'}</p><button onClick={()=>select('no')}>{lang==='ar'?'رفض':'Decline'}</button><button onClick={()=>select('yes')}>{lang==='ar'?'السماح':'Allow'}</button></aside>;
}
export function ConsentSettings({lang}:{lang:Lang}) {
 if (!process.env.NEXT_PUBLIC_GA_ID && !process.env.NEXT_PUBLIC_META_PIXEL_ID) return null;
 return <button className="consent-settings" onClick={()=>{localStorage.removeItem('eleraky_analytics');window.location.reload();}}>
  {lang==='ar'?'تغيير تفضيلات التحليلات':'Change analytics preferences'}
 </button>;
}

