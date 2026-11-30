"use client";
import { useState, useId } from "react";
import styles from "./logistics.module.css";

const states = [
  { label: "01 · Connected", title: "Ready to leave", detail: "Assigned deliveries and available order lists are prepared while the driver has coverage.", status: "Assignments prepared", x: 76, y: 190 },
  { label: "02 · Offline", title: "The road keeps going", detail: "The driver records delivery outcomes, photographs and signatures on the device using prepared assignments.", status: "Evidence saved on device", x: 300, y: 105 },
  { label: "03 · Reconnected", title: "Back in sync", detail: "Saved updates are submitted after connectivity returns. Dispatch sees the records once confirmed.", status: "Records confirmed", x: 526, y: 180 },
] as const;

export default function DeliveryStory() {
  const [active, setActive] = useState(0);
  const id = useId();
  const stage = states[active];
  return (
    <figure className={styles.routeStory} aria-label="Illustrative offline delivery journey">
      <figcaption className={styles.routeCaption}>Interactive illustration · Not live tracking</figcaption>
      <svg viewBox="0 0 600 265" className={styles.routeMap} aria-hidden="true">
        <path d="M0 210 Q110 90 210 150 T420 120 T600 110 V265 H0Z" fill="#163b43"/>
        <path d="M0 230 Q120 160 240 210 T480 190 T600 200 V265 H0Z" fill="#254e50"/>
        <path d="M0 95 Q100 25 205 100 T400 68 T600 83" fill="none" stroke="#35535a" strokeWidth="1"/>
        <path d="M0 120 Q100 50 205 125 T400 93 T600 108" fill="none" stroke="#35535a" strokeWidth="1"/>
        <path d="M76 190 C150 190 180 105 300 105 S450 180 526 180" fill="none" stroke="#78989b" strokeWidth="3" strokeDasharray="5 8"/>
        <path d="M76 190 C150 190 180 105 300 105 S450 180 526 180" pathLength="100" fill="none" stroke="#4db6e2" strokeWidth="4" strokeLinecap="round" strokeDasharray={active === 0 ? "0 100" : active === 1 ? "50 100" : "100 100"} className={styles.routeProgress}/>
        {states.map((s,i)=><g key={s.label}><circle cx={s.x} cy={s.y} r="12" fill="#10282e" stroke={i===active?"#4db6e2":"#91a6a8"} strokeWidth="2"/><circle cx={s.x} cy={s.y} r="4" fill={i===active?"#4db6e2":"#91a6a8"}/></g>)}
        <g transform={`translate(${stage.x} ${stage.y})`} className={styles.routeVehicle}>
          <circle r="25" fill="#4db6e2" opacity=".14"/>
          <circle r="18" fill="#4db6e2"/>
          <path d="M-10 -6 H3 V6 H-10Z M3 -3 H7 L11 1 V6 H3Z" fill="#10282e"/>
          <circle cx="-5" cy="7" r="3" fill="#10282e" stroke="#4db6e2"/><circle cx="7" cy="7" r="3" fill="#10282e" stroke="#4db6e2"/>
        </g>
        <g fill="#e2eff0" fontSize="15" fontWeight="600" textAnchor="middle"><text x="76" y="238">Dispatch</text><text x="300" y="65">Rural route</text><text x="526" y="228">Reconnect</text></g>
      </svg>
      <div className={styles.routeControls} role="group" aria-label="Explore delivery stages">
        {states.map((s,i)=><button key={s.label} type="button" aria-pressed={active===i} aria-controls={id} onClick={()=>setActive(i)}>{s.label}</button>)}
      </div>
      <div id={id} className={styles.routeReadout} aria-live="polite">
        <span>{stage.status}</span><h3>{stage.title}</h3><p>{stage.detail}</p>
      </div>
    </figure>
  );
}
