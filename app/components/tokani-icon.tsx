import type { Icon } from "@phosphor-icons/react";
import { CalendarCheckIcon } from "@phosphor-icons/react/dist/ssr/CalendarCheck";
import { BusIcon } from "@phosphor-icons/react/dist/ssr/Bus";
import { PackageIcon } from "@phosphor-icons/react/dist/ssr/Package";
import { MapPinLineIcon } from "@phosphor-icons/react/dist/ssr/MapPinLine";
import { ReceiptIcon } from "@phosphor-icons/react/dist/ssr/Receipt";
import { StackIcon } from "@phosphor-icons/react/dist/ssr/Stack";
import { TrendUpIcon } from "@phosphor-icons/react/dist/ssr/TrendUp";
import { ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr/ShieldCheck";
import type { businessProducts } from "../lib/product-catalogue";

export const productIcons = {
  mairez: CalendarCheckIcon,
  mairun: BusIcon,
  maidelivery: PackageIcon,
  maifleet: MapPinLineIcon,
  maifinance: ReceiptIcon,
} satisfies Record<(typeof businessProducts)[number]["id"], Icon>;

export const serviceIcons = {
  "website-development": StackIcon,
  "crm-workflows": TrendUpIcon,
  "custom-systems": ShieldCheckIcon,
} as const;

export const serviceTones = {
  "website-development": "brown",
  "crm-workflows": "blue",
  "custom-systems": "black",
} as const;

// Context-free SVGs work in server and client components. All uses have a visible
// text equivalent; keep these icons out of the accessibility tree.
export function TokaniIcon({
  icon: Glyph,
  variant = "inline",
  tone = "inherit",
  size = 20,
}: {
  icon: Icon;
  variant?: "inline" | "tile" | "large";
  tone?: "inherit" | "blue" | "brown" | "black" | "light";
  size?: number;
}) {
  return (
    <Glyph
      aria-hidden="true"
      focusable={false}
      data-tokani-icon={variant}
      className={`tokani-icon tokani-icon--${variant} tokani-icon--${tone}`}
      size={variant === "large" ? 64 : variant === "tile" ? 52 : size}
      weight={variant === "inline" ? "regular" : "duotone"}
    />
  );
}
