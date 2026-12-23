import Link from "next/link";
import Image from "next/image";
import { siteUrl } from "../lib/seo";
import { FooterLink } from "./footer-link";
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function Breadcrumbs({
  items,
}: {
  items: { label: string; href: string }[];
}) {
  const all = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        {all.map((item, i) => (
          <span key={item.href}>
            {i > 0 ? <span aria-hidden="true"> / </span> : null}
            {i === all.length - 1 ? (
              <span aria-current="page">{item.label}</span>
            ) : (
              <Link href={item.href}>{item.label}</Link>
            )}
          </span>
        ))}
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.label,
            item: `${siteUrl}${item.href}`,
          })),
        }}
      />
    </>
  );
}
export function PageIntro({
  eyebrow,
  title,
  description,
  children,
  className = "",
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`page-intro wrap ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="lead">{description}</p>
      {children}
    </section>
  );
}
export function Cta({
  title = "What are you trying to make easier?",
}: {
  title?: string;
}) {
  return (
    <section className="cta">
      <div className="wrap cta-inner">
        <div>
          <p className="eyebrow">A conversation is a good place to start</p>
          <h2>{title}</h2>
          <p>
            Tell us how your business works. We’ll help you find the most useful
            next step.
          </p>
        </div>
        <Link className="button button-white" href="/contact">
          Talk to Tokani <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
export function ProjectImage({
  src,
  alt,
  priority = false,
  className = "",
  sizes = "(max-width: 640px) calc(100vw - 40px), (max-width: 1100px) 50vw, 600px",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={`project-image ${className}`}>
      <div className="project-image-viewport">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
        />
      </div>
    </div>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Image
            src="/brand/tokani-logo-approved.webp"
            alt="Tokani Technologies"
            width={772}
            height={318}
            sizes="180px"
            className="footer-logo"
          />
          <p>Your friend in technology.</p>
          <p className="muted">
            Built in Fiji. Built for the way we do business.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <FooterLink href="/services">Services</FooterLink>
          <FooterLink href="/industries">Industries</FooterLink>
          <FooterLink href="/industries/tourism-travel">Tourism and travel</FooterLink>
          <FooterLink href="/products">Products</FooterLink>
          <FooterLink href="/our-work">Our work</FooterLink>
          <FooterLink href="/case-studies">Case studies</FooterLink>
          <FooterLink href="/about">Our story</FooterLink>
          <FooterLink href="/about#approach">Our approach</FooterLink>
          <FooterLink href="/services/guided-enquiries">Guided enquiries</FooterLink>
          <FooterLink href="/engineering-assurance">Engineering &amp; assurance</FooterLink>
        </nav>
        <div>
          <a href="mailto:askme@tokani.com.fj">askme@tokani.com.fj</a>
          <a href="tel:+6799021622">+679 902 1622</a>
          <p>Suva, Fiji</p>
          <FooterLink href="/privacy">Privacy</FooterLink>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <small>
          © {new Date().getFullYear()} Tokani Technologies Pte Limited.
        </small>
        <span>Understand. Simplify. Build.</span>
      </div>
    </footer>
  );
}
