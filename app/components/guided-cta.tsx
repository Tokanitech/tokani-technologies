"use client";
import Link from "next/link";
import { recordGuidedCta } from "./measurement";

export default function GuidedCta({
  placement,
  className,
  children,
}: {
  placement: "hero" | "demo" | "closing";
  className: string;
  children: React.ReactNode;
}) {
  return (
    <Link href="/contact" className={className} onClick={() => recordGuidedCta(placement)}>
      {children}
    </Link>
  );
}
