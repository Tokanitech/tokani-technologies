import type { MetadataRoute } from "next";
import { services, caseStudies } from "./lib/content";
import { tourismPath } from "./lib/industries";
import { siteUrl, preview } from "./lib/seo";
import { simulatorEnquiryPath } from "./lib/simulator-enquiry";

export default function sitemap(): MetadataRoute.Sitemap {
  if (preview) return [];

  const corePaths = [
    "",
    "/services",
    ...services.map((service) => `/services/${service.slug}`),
    "/industries",
    tourismPath,
    "/products",
    "/products/logistics-fulfilment",
    simulatorEnquiryPath,
    "/our-work",
    "/case-studies",
    "/about",
    "/services/guided-enquiries",
    "/engineering-assurance",
    "/contact",
    "/privacy",
  ];

  const coreEntries: MetadataRoute.Sitemap = corePaths.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: path === "/privacy" ? "yearly" : "monthly",
    priority:
      path === ""
        ? 1
        : path === "/services" || path === "/case-studies"
          ? 0.9
          : path === "/privacy"
            ? 0.3
            : 0.8,
  }));

  const caseStudyEntries: MetadataRoute.Sitemap = Object.entries(
    caseStudies,
  ).map(([slug, study]) => ({
    url: `${siteUrl}/case-studies/${slug}`,
    lastModified: new Date(study.dateModified),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...coreEntries, ...caseStudyEntries];
}
