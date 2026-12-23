"use client";
import { useId, useState } from "react";

type Item = { name: string; detail: string };
export default function ConnectedStory({ centre, items, caption }: { centre: string; items: readonly Item[]; caption: string }) {
  const [active, setActive] = useState(0);
  const panel = useId();
  const points = items.map((_,i) => {
    const angle = -Math.PI / 2 + i * 2 * Math.PI / items.length;
    return { x: 200 + 145 * Math.cos(angle), y: 155 + 108 * Math.sin(angle) };
  });
  return (
    <figure className="connected-story">
      <figcaption>{caption}</figcaption>
      <svg viewBox="0 0 400 310" aria-hidden="true" className="connected-art">
        <ellipse cx="200" cy="155" rx="145" ry="108" fill="none" stroke="#d9b493" strokeDasharray="3 7"/>
        <circle cx="200" cy="155" r="76" fill="#f2f2f2"/>
        {points.map((point,i) => <path key={i} d={`M200 155 Q ${point.x} 155 ${point.x} ${point.y}`} fill="none" stroke={i===active?"#4db6e2":"#d9b493"} strokeWidth={i===active?3:1.5} strokeDasharray={i===active?"7 5":undefined} className={i===active?"connected-beam":undefined}/>)}
        <circle cx="200" cy="155" r="52" fill="#111"/>
        <text x="200" y="160" textAnchor="middle" fill="white" fontSize="15" fontWeight="600">{centre}</text>
        {points.map((point,i) => <g key={i}><circle cx={point.x} cy={point.y} r="24" fill={i===active?"#4db6e2":"#fff"} stroke={i===active?"#4db6e2":"#8b5e34"} strokeWidth="2"/><text x={point.x} y={point.y+5} textAnchor="middle" fill={i===active?"#111":"#8b5e34"} fontSize="15" fontWeight="700">0{i+1}</text></g>)}
      </svg>
      <div className="connected-options" role="group" aria-label={caption}>
        {items.map((item,i)=><button key={item.name} type="button" aria-pressed={i===active} aria-controls={panel} onClick={()=>setActive(i)}><span>0{i+1}</span> {item.name}</button>)}
      </div>
      <div className="connected-readout" id={panel} aria-live="polite"><strong>{items[active].name}</strong><p>{items[active].detail}</p></div>
    </figure>
  );
}
