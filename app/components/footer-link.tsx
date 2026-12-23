"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

/**
 * Next.js does not reliably scroll when a link points at the page already open,
 * so a footer link would appear to do nothing. Scroll to its destination here.
 */
export function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  const pathname = usePathname();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const opensElsewhere = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    const [path, sectionId] = href.split("#");
    if (path !== pathname || opensElsewhere) return;

    const section = sectionId ? document.getElementById(sectionId) : null;
    if (sectionId && !section) return;

    event.preventDefault();
    if (window.location.pathname + window.location.hash !== href) {
      window.history.pushState(null, "", href);
    }
    if (section) section.scrollIntoView();
    else window.scrollTo({ top: 0 });
  }

  return (
    <Link href={href} onClick={handleClick}>
      {children}
    </Link>
  );
}
