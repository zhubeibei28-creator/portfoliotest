'use client';
import type {PreviewLanguage} from './preview-language';
const details=[
 {name:'xi',glyph:'喜',en:'Birds, fine lines & colour gradients',zh:'双鸟、细线与色彩渐变'},
 {name:'guang',glyph:'光',en:'Radiating lines & layered ribbons',zh:'放射细线与叠层彩带'},
 {name:'le',glyph:'樂',en:'Geometric ornament & circular gradients',zh:'几何装饰与圆形渐变'},
 {name:'sheng',glyph:'盛',en:'Miniature patterns & curved bands',zh:'微型纹样与弧形色带'},
];
export default function CelebrationDetails({language}:{language:PreviewLanguage}){
 return <div className="ce-detail-grid">{details.map(d=><figure key={d.name} data-reveal-photo="true"><img src={`/assets/celebration/closeup-${d.name}.webp`} alt={`${d.glyph} / ${language==='zh'?d.zh:d.en}`} width={1334} height={1000} loading="lazy" decoding="async"/><figcaption>{d.glyph} / {language==='zh'?d.zh:d.en}</figcaption></figure>)}</div>;
}
