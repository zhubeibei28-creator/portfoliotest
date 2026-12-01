'use client';
import {useRef} from 'react';
import Localized from './Localized';
import ProjectSectionNav from './ProjectSectionNav';
import ProjectOverview from './ProjectOverview';
import type {PreviewLanguage} from './preview-language';
import './celebration.css';
const base='/assets/celebration/';
const families=[
 {file:'01_Xi_Joy',glyph:'喜',en:'Joy',zh:'人间有喜',phrase:'A world of joy',count:4,pattern:'01_Joy_Ceremonial_Interlock_Corrected_Portfolio',color:'#E30B42'},
 {file:'02_Guang_Light',glyph:'光',en:'Light',zh:'满室天光',phrase:'A room full of light',count:7,pattern:'02_Light_Pavilion_Lattice_Portfolio',color:'#E30B42'},
 {file:'03_Le_Music',glyph:'樂',en:'Music & happiness',zh:'自有其樂',phrase:'Joy in its own way',count:8,pattern:'03_Music_Stereo_Weave_Portfolio',color:'#39221F'},
 {file:'04_Sheng_Prosperity',glyph:'盛',en:'Abundance',zh:'此间正盛',phrase:'Here in full bloom',count:7,pattern:'04_Prosperity_Architectural_Interlock_Portfolio',color:'#39221F'},
];
export default function CelebrationProject({language='en',onNext,nextTitle}:{language?:PreviewLanguage;onNext?:()=>void;nextTitle?:string;onBack:()=>void}){
 const root=useRef<HTMLElement>(null);const copy=(en:string,zh:string)=>language==='zh'?zh:en;
 const image=(path:string,alt:string,cls='')=><img key={path} className={cls} src={base+(path.includes('03_Le_Music')&&!path.includes('patterns/')?path.replace('development/','presentation/'):path)} alt={alt} loading="lazy" decoding="async"/>;
 return <Localized><article className="celebration-project" ref={root}>
  <header className="ce-opening"><p>{copy('A contemporary celebration, drawn from Shanghai.','从上海的视觉记忆，走向当代的庆祝。')}</p><h1>喜光樂盛</h1><p>{copy('Custom typography / Graphic system / Wedding stationery','定制字体 / 图形系统 / 婚礼纸品')}</p></header>
  <img className="ce-hero" src={base+'flat.webp'} width={2372} height={1334} alt={copy('The red envelope collection, showing expressive fronts and restrained backs','红包系列：丰富的正面图形与克制的背面设计')}/>
  <ProjectOverview id="ce-overview" labels={['OVERVIEW','YEAR','PROJECT','MY ROLE']} year="2026" project={copy('Independent / Wedding invitation system','独立项目 / 婚礼邀请系统')} roles={[copy('Visual research','视觉研究'),copy('Custom typography','定制字体'),copy('Pattern & illustration','纹样与插画'),copy('Print applications','印刷应用')]} description={<p>{copy('A wedding invitation system imagining how Shanghai’s historical visual culture might continue to evolve. Forms drawn from architecture, everyday objects and commercial graphics become expressive Chinese characters, modular patterns and celebratory printed objects.','这套婚礼邀请系统想象上海的历史视觉文化如何在今天继续生长。从建筑、日常物件与商业图形中提取形态，发展为表现性的汉字、模块纹样，以及承载庆祝与祝福的纸品。')}</p>}/>
  <ProjectSectionNav root={root} items={[["ce-origins",copy('Origins','视觉起点')],["ce-system",copy('Type & fragments','字与片段')],["ce-patterns",copy('Pattern library','纹样系统')],["ce-application",copy('In print','纸上应用')]]}/>
  <section id="ce-origins" className="ce-section"><div className="ce-heading"><h2>{copy('History as visual material.','让历史成为视觉材料。')}</h2><p>{copy('Silhouettes, curves and structural rhythms become building blocks. These supplied object studies introduce the four typographic families; they are abstractions of the research, rather than historical source photographs.','轮廓、曲线与结构节奏成为设计的积木。这里的物件图标是对研究对象的图形提炼，分别引出四组汉字；它们并非历史原始照片。')}</p></div>
  <div className="ce-origins">{families.map(f=><figure key={f.file} style={{background:f.color}}>{image('development/03_Icons/'+f.file+'.svg',copy(f.en+' — object study',f.glyph+' / 物件形态研究'))}<figcaption><span>{f.glyph}</span>{copy(f.en,f.zh)}</figcaption></figure>)}</div>
  <p className="ce-process-line">{copy('Object study → Character construction → Independent fragments → Modular pattern','物件形态 → 汉字构造 → 独立片段 → 模块纹样')}</p></section>
  <section id="ce-system" className="ce-section"><div className="ce-heading"><h2>{copy('A character becomes a vocabulary.','从一个字，延伸一套语言。')}</h2><p>{copy('Each character is a complete form and a collection of smaller parts. Read across each family to follow the same geometry from object to letterform, then into independent pieces and a repeating surface.','每个字既是完整的形态，也是一组更小的部件。沿每组横向阅读，观察同一套几何语言如何从物件进入字形，再拆为片段、重组成连续纹样。')}</p></div>
  {families.map(f=><section className="ce-family" key={f.file}><header><h3>{f.glyph} <span>{copy(f.en,f.zh)}</span></h3><p>{f.zh} / {f.phrase}</p></header><div className="ce-family-flow">
   <figure className="ce-object"><div className="ce-visual" style={{background:f.color}}>{image('development/03_Icons/'+f.file+'.svg',f.en+' object study')}</div><figcaption>{copy('Object study','物件形态')}</figcaption></figure>
   <figure className="ce-glyph"><div className="ce-visual" style={{background:f.color}}>{image('development/01_Glyphs/'+f.file+'.svg',f.glyph+' custom character')}</div><figcaption>{copy('Character','定制汉字')}</figcaption></figure>
   <figure className="ce-fragment-panel"><div className="ce-visual" style={{background:f.color}}><div className="ce-fragments">{Array.from({length:f.count},(_,i)=>image('development/02_Fragments/'+f.file+'_'+String(i+1).padStart(2,'0')+'.svg',f.glyph+' fragment '+(i+1)))}</div></div><figcaption>{copy('Independent fragments','独立字形片段')}</figcaption></figure>
   <figure className="ce-family-pattern"><div className="ce-visual" style={{background:f.color}}>{image('patterns/'+f.pattern+'.svg',f.glyph+' modular pattern')}</div><figcaption>{copy('Recombined surface','重组后的纹样')}</figcaption></figure>
  </div></section>)}
  </section>
  <section id="ce-patterns" className="ce-section"><div className="ce-heading"><h2>{copy('Shared parts. Different rhythms.','同源的片段，不同的节奏。')}</h2><p>{copy('Repetition, rotation, reflection and interlocking turn the character fragments into modular surfaces. Typography and ornament share their structural origins.','通过重复、旋转、镜像与嵌合，字形片段成为模块化的表面。字体与装饰由此共享结构来源。')}</p></div><div className="ce-pattern-library">{[...families.map(f=>({file:f.pattern,label:f.glyph+' / '+f.en})),{file:'D_Sound_Interlock_No_Lines_Portfolio',label:copy('Sound / interlock','声音 / 嵌合')},{file:'E_Geometric_Rhythm_Portfolio',label:copy('Geometric rhythm','几何节奏')}].map(p=><figure key={p.file}>{image('patterns/'+p.file+'.svg',p.label)}<figcaption>{p.label}</figcaption></figure>)}</div></section>
  <section className="ce-section ce-colour-section"><div className="ce-heading"><h2>{copy('A palette for celebration.','庆祝的色彩。')}</h2><p>{copy('Red and pink set the celebratory tone; jade, gold, cream, brown and orange give the system contrast and depth.','红与粉奠定庆祝的基调，翠绿、金色、奶油白、深棕与橙色带来对比和层次。')}</p></div><div className="ce-colours">{['#E30B42','#F58DB7','#D6B66C','#00B89A','#39221F','#F9E6C6','#E95A31'].map(hex=><figure key={hex}><div style={{background:hex}}/><figcaption>{hex}</figcaption></figure>)}</div></section>
  <section id="ce-application" className="ce-section"><div className="ce-heading"><h2>{copy('A system made for giving.','让图形成为一份祝福。')}</h2><p>{copy('Large characters and geometric illustrations fill the fronts. Curved closure flaps, short phrases and small object icons give the backs a quieter rhythm.','正面以大字和几何插画展开；背面通过弧形封口、短句与物件小图标，留出更安静的节奏。')}</p></div><div className="ce-lockups">{families.map(f=><figure key={f.file} style={{background:f.color}}>{image('development/05_Type_Lockups/'+f.file+'.svg',f.zh)}</figure>)}</div><figure className="ce-photo">{image('handheld.webp',copy('A red envelope held in the hands, showing the printed finish','手持红包，展示印刷与纸张质感'))}</figure><figure className="ce-photo ce-fan">{image('fan.webp',copy('The four red envelopes held together','四款红包的组合展示'))}</figure></section>
  {onNext&&<button className="ce-next" onClick={onNext}>{copy('Next project','下一个项目')} / {nextTitle}</button>}
 </article></Localized>;
}
