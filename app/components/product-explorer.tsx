"use client";

import { useId, useState } from "react";
import Link from "next/link";
import ConnectedStory from "./connected-story";

const products = [
  {
    id: "business-products", name: "Business products", audience: "For operators & organisations",
    status: "Product directions", title: "Choose the software your business needs.",
    description: "Explore MaiRez, MaiRun, MaiDelivery, MaiFleet and the proposed MaiFinance concept. Independent workflows are designed to connect where appropriate.",
    centre: "Operations",
    steps: ["Reservations & customer relationships", "Passenger transport & deliveries", "Fleet visibility & billing"],
    href: "/products#business-products", action: "Explore business products",
  },
  {
    id: "careers", name: "Tokani Careers", audience: "For students & families",
    status: "Public platform", title: "From school subjects to your next step.",
    description: "Explore how subjects connect to careers and study pathways in Fiji. Use the guidance to start a conversation with your school or institution.",
    centre: "Pathways",
    steps: ["Choose your subjects", "Explore career matches", "Check study pathways"],
    href: "/products#careers", action: "Explore Tokani Careers",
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
          <div className="product-orbit"><ConnectedStory key={product.id} centre={product.centre} caption="Explore the workflow" items={product.steps.map((name,index)=>({name,detail:product.id==="business-products"?["MaiRez is planned around bookings, quotes and customer follow-up.","MaiRun and MaiDelivery address distinct passenger and goods operations.","MaiFleet and proposed MaiFinance focus on fleet visibility and billing."][index]:["Start with your school subjects.","Explore possible career directions.","Check official study and admission requirements."][index]}))} /></div>
          <small>{product.id === "business-products" ? "Product directions · Availability and integration subject to verification" : "Guidance only · Confirm official entry requirements"}</small>
          <Link className="text-link" href={product.href}>{product.action} ↗</Link>
        </article>
      </div>
      <noscript><p><Link href="/products">View business products and public tools →</Link></p></noscript>
    </div>
  );
}
