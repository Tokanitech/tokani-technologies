"use client";

import { useId, useState } from "react";
import Link from "next/link";
import ConnectedStory from "./connected-story";

const products = [
  {
    id: "logistics-fulfilment", name: "Logistics & Fulfilment", audience: "For delivery operators & businesses",
    status: "Controlled rollout", title: "Every order channel. One delivery operation.",
    description: "Manage last-mile deliveries for orders from online stores, calls, email, social media, messaging apps and in-store sales.",
    centre: "Delivery",
    steps: ["Structured intake from any sales channel", "Dispatch & driver fulfilment", "Proof of delivery & reporting"],
    href: "/products#logistics-fulfilment", action: "Explore logistics & fulfilment",
  },
  {
    id: "careers", name: "Tokani Careers", audience: "For students & families",
    status: "Public platform", title: "From school subjects to your next step.",
    description: "Explore how subjects connect to careers and study pathways in Fiji. Use the guidance to start a conversation with your school or institution.",
    centre: "Pathways",
    steps: ["Choose your subjects", "Explore career matches", "Check study pathways"],
    href: "/products#careers", action: "Explore Tokani Careers",
  },
  {
    id: "travelops", name: "TravelOps", audience: "For operators & organisations",
    status: "In development", title: "Bring the transport workflow together.",
    description: "Being developed around transport requests, bookings, scheduling and completion records. Talk to us about your workflow and the current product stage.",
    centre: "Transport",
    steps: ["Request & booking", "Schedule & dispatch", "Completion & reporting"],
    href: "/products#travelops", action: "Learn about TravelOps",
  },
];

export default function ProductExplorer() {
  const [selected, setSelected] = useState(0);
  const panelId = useId();
  const product = products[selected];
  return (
    <div className="product-explorer">
      <div className="product-switcher" role="group" aria-label="Explore a Tokani product">
        {products.map((item, index) => (
          <button key={item.id} type="button" aria-pressed={selected === index} aria-controls={panelId} onClick={() => setSelected(index)}>
            <strong>{item.name}</strong><span>{item.audience}</span>
          </button>
        ))}
      </div>
      <div id={panelId}>
        <article key={product.id} className="product-preview showcase-enter" id={product.id === "careers" ? "education-case" : undefined}>
          <span className={`status ${product.id === "careers" ? "status-public" : ""}`}>{product.status}</span>
          <h3>{product.title}</h3>
          <p>{product.description}</p>
          <div className="product-orbit"><ConnectedStory key={product.id} centre={product.centre} caption="Explore the workflow" items={product.steps.map((name,index)=>({name,detail:product.id==="logistics-fulfilment"?["Record orders in a consistent format.","Organise runs and capture delivery outcomes.","Review delivery evidence and recorded work."][index]:product.id==="careers"?["Start with your school subjects.","Explore possible career directions.","Check official study and admission requirements."][index]:["Planned intake of requests and bookings.","Planned coordination of scheduled transport.","Planned completion records and reporting."][index]}))} /></div>
          <ol className="product-steps" aria-label={product.id === "logistics-fulfilment" ? "Last-mile fulfilment workflow" : product.id === "travelops" ? "Planned TravelOps workflow" : "Career exploration steps"}>
            {product.steps.map((step, index) => <li key={step}><span aria-hidden="true">0{index + 1}</span>{step}</li>)}
          </ol>
          <small>{product.id === "logistics-fulfilment" ? "Controlled rollout · Discuss your delivery requirements with Tokani" : product.id === "travelops" ? "Product direction · Features are still being developed" : "Guidance only · Confirm official entry requirements"}</small>
          <Link className="text-link" href={product.href}>{product.action} ↗</Link>
        </article>
      </div>
      <noscript><p><Link href="/products">View logistics & fulfilment, Tokani Careers and TravelOps details →</Link></p></noscript>
    </div>
  );
}
