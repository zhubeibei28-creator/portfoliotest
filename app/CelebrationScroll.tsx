'use client';
import {useEffect,useRef,useState} from 'react';
import type {PreviewLanguage} from './preview-language';
export default function CelebrationScroll({language}:{language:PreviewLanguage}){
 const root=useRef<HTMLElement>(null),[visible,setVisible]=useState(false),[paused,setPaused]=useState(false);
 useEffect(()=>{const node=root.current;if(!node)return;const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.05});observer.observe(node);const change=()=>{if(document.hidden)setVisible(false);else setVisible(node.getBoundingClientRect().bottom>0&&node.getBoundingClientRect().top<innerHeight)};document.addEventListener('visibilitychange',change);return()=>{observer.disconnect();document.removeEventListener('visibilitychange',change)}},[]);
 const zh=language==='zh';
 return <figure className="ce-envelope-scroll" ref={root} data-no-reveal="true"><div className="ce-envelope-viewport" aria-label={zh?'循环展示红包正反面':'Looping front and back envelope collection'}><div className="ce-envelope-track" style={{animationPlayState:visible&&!paused?'running':'paused'}}>{[0,1].map(i=><img key={i} src="/assets/celebration/envelope-panorama-v2.webp" alt={i===0?(zh?'喜、光、盛、樂四款红包的正反面':'Front and back of the four red envelope designs'):''} aria-hidden={i===1} width={9351} height={2250} loading="lazy" decoding="async"/>)}</div></div><figcaption><span>{zh?'红包系列 / 正反面':'Red envelope collection / front & back'}</span><button type="button" onClick={()=>setPaused(p=>!p)} aria-pressed={paused}>{paused?(zh?'播放':'Play'):(zh?'暂停':'Pause')}</button></figcaption></figure>;
}
