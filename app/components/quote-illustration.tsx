"use client";
import { useState } from "react";

export default function QuoteIllustration() {
  const [labour,setLabour] = useState(200);
  const [materials,setMaterials] = useState(300);
  const total = labour + materials;
  return <figure className="quote-illustration">
    <figcaption>Illustrative job costs · FJD</figcaption>
    <div className="quote-cost-total"><span>Example direct costs</span><strong>FJD {total.toLocaleString("en-FJ")}</strong></div>
    <div className="quote-cost-bar" aria-hidden="true"><span style={{flex:materials}}/><span style={{flex:labour}}/></div>
    <label>Materials <strong>FJD {materials}</strong><input type="range" min="50" max="1000" step="50" value={materials} onChange={e=>setMaterials(Number(e.target.value))}/></label>
    <label>Labour <strong>FJD {labour}</strong><input type="range" min="50" max="1000" step="50" value={labour} onChange={e=>setLabour(Number(e.target.value))}/></label>
    <p>Example only. A real quote may also require overheads, profit, tax and other costs.</p>
  </figure>;
}
