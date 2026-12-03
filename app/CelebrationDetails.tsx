'use client';
import {useEffect,useRef,useState} from 'react';
import type {PreviewLanguage} from './preview-language';
const details=[
 {name:'xi',glyph:'喜',en:'Birds, fine lines & colour gradients',zh:'双鸟、细线与色彩渐变'},
 {name:'guang',glyph:'光',en:'Radiating lines & layered ribbons',zh:'放射细线与叠层彩带'},
 {name:'le',glyph:'樂',en:'Geometric ornament & circular gradients',zh:'几何装饰与圆形渐变'},
 {name:'sheng',glyph:'盛',en:'Miniature patterns & curved bands',zh:'微型纹样与弧形色带'},
];
export default function CelebrationDetails({language}:{language:PreviewLanguage}){
 const root=useRef<HTMLDivElement>(null),[active,setActive]=useState(0);
 useEffect(()=>{const node=root.current;if(!node)return;const motion=window.matchMedia('(prefers-reduced-motion: reduce)');let timer:ReturnType<typeof setInterval>|undefined;let visible=false;const stop=()=>{if(timer!==undefined)clearInterval(timer);timer=undefined};const update=()=>{stop();if(visible&&!document.hidden&&!motion.matches)timer=setInterval(()=>setActive(i=>(i+1)%details.length),6000)};const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()},{threshold:.15});observer.observe(node);document.addEventListener('visibilitychange',update);motion.addEventListener('change',update);return()=>{stop();observer.disconnect();document.removeEventListener('visibilitychange',update);motion.removeEventListener('change',update)}},[]);
 return <div ref={root} className="ce-detail-sequence" data-no-reveal="true"><div className="ce-detail-stage">{details.map((d,i)=><img key={d.name} className={active===i?'is-active':''} src={`/assets/celebration/closeup-${d.name}.webp`} alt={active===i?`${d.glyph} / ${language==='zh'?d.zh:d.en}`:''} aria-hidden={active!==i} width={1334} height={1000} loading="lazy" decoding="async"/>)}</div><p className="ce-detail-caption">{language==='zh'?'插画细节 / 渐变、细线与纹样':'Illustration details / gradients, fine lines & ornament'}</p></div>;
}
