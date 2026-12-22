"use client";
import { Analytics, track } from "@vercel/analytics/react";
import { useEffect } from "react";
import type { DemoEvent } from "../lib/guided-enquiry-demo/tracking";
export function recordEnquiry(confirmationSent: boolean) {
  if (process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true")
    track("enquiry_delivered", { confirmationSent });
}
// The demonstration sends an industry name at most, never a visitor's answers.
export function recordDemo(event: DemoEvent, data?: { industry: string }) {
  if (process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true") track(event, data);
}
export function recordGuidedCta(placement: "hero" | "demo" | "closing") {
  if (process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true")
    track("guided_cta_clicked", { placement });
}
export default function Measurement() {
  const enabled = process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true";
  useEffect(() => {
    if (!enabled) return;
    function clicked(event: MouseEvent) {
      const link =
        event.target instanceof Element ? event.target.closest("a") : null;
      const href = link?.getAttribute("href") || "";
      const channel = href.startsWith("mailto:")
        ? "email"
        : href.startsWith("tel:")
          ? "phone"
          : href.startsWith("https://wa.me/")
            ? "whatsapp"
            : null;
      if (channel) track("contact_link_clicked", { channel });
    }
    document.addEventListener("click", clicked);
    return () => document.removeEventListener("click", clicked);
  }, [enabled]);
  return enabled ? (
    <Analytics
      beforeSend={(event) => ({
        ...event,
        url: event.url.split("?")[0].split("#")[0],
      })}
    />
  ) : null;
}
