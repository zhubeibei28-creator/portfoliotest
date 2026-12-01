'use client';
import {useState} from 'react';
import type {PreviewLanguage} from './preview-language';
const studies=[
 {name:'xi',glyph:'喜',regions:[['Birds / colour gradients','双鸟 / 色彩渐变',20],['Fine lines / interlocking patterns','细线 / 嵌合纹样',56],['Floral knot / layered ribbons','花结 / 叠层彩带',91]]},
 {name:'guang',glyph:'光',regions:[['Radiating lines / layered colour','放射细线 / 叠层色彩',9],['Letterform / gold texture','字形 / 金色肌理',50],['Curves / colour transitions','曲线 / 色彩过渡',94]]},
 {name:'le',glyph:'樂',regions:[['Bird / fine-line ornament','鸟形 / 细线装饰',14],['Letterform / geometric flowers','字形 / 几何花纹',49],['Bird / circular gradients','鸟形 / 圆形渐变',90]]},
 {name:'sheng',glyph:'盛',regions:[['Vessel / patterned bands','器皿 / 纹样色带',12],['Letterform / layered patterns','字形 / 叠层纹样',50],['Curved lines / miniature motifs','曲线 / 微型纹样',91]]},
] as const;
export default function CelebrationDetails({language}:{language:PreviewLanguage}){
 const [selected,setSelected]=useState(0),[region,setRegion]=useState(0),[zoom,setZoom]=useState(1);
 const study=studies[selected],detail=study.regions[region],zh=language==='zh';
 return <div className="ce-detail-explorer" data-no-reveal="true">
  <div className="ce-detail-tools"><div className="ce-detail-tabs" role="group" aria-label={zh?'选择红包原稿':'Choose an artwork'}>{studies.map((s,i)=><button type="button" key={s.name} aria-pressed={i===selected} onClick={()=>{setSelected(i);setRegion(0);setZoom(1)}}>{s.glyph}</button>)}</div><label className="ce-detail-zoom">{zh?'放大':'Zoom'} <input aria-label={zh?'特写放大倍率':'Detail magnification'} type="range" min="1" max="1.8" step="0.05" value={zoom} onChange={e=>setZoom(Number(e.target.value))}/><output>{Math.round(zoom*100)}%</output></label></div>
  <div className="ce-detail-window"><img src={`/assets/celebration/detail-${study.name}.webp`} alt={`${study.glyph} / ${zh?detail[1]:detail[0]}`} width={1334} height={2550} style={{objectPosition:`50% ${detail[2]}%`,transform:`scale(${zoom})`,transformOrigin:`50% ${detail[2]}%`}} loading="lazy" decoding="async"/></div>
  <div className="ce-detail-regions" role="group" aria-label={zh?'选择特写位置':'Choose a detail'}>{study.regions.map((r,i)=><button type="button" key={r[0]} aria-pressed={region===i} onClick={()=>{setRegion(i);setZoom(1)}}>{zh?r[1]:r[0]}</button>)}</div>
 </div>;
}
