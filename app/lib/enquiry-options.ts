import { businessProducts } from "./product-catalogue.ts";

const helpMeChoose = "Not sure — help me choose";

export const enquiryCategories = [
  {
    label: "Website Development",
    options: [
      "Yavu — Website foundation",
      "Tubu — Website and CRM",
      "Qaqa — Custom system",
      helpMeChoose,
    ],
  },
  {
    label: "Software Services",
    options: [
      ...businessProducts.map(product => product.enquiryLabel),
      "Multiple services",
      "Custom software",
      helpMeChoose,
    ],
  },
  {
    label: "Integrations and Automation",
    options: [
      "Connect systems we already use",
      "Automate a repeated task",
      "Guided enquiry systems",
      helpMeChoose,
    ],
  },
  {
    label: "Business Technology Consultation",
    options: [
      "Review how our business works today",
      "Plan a technology project",
      helpMeChoose,
    ],
  },
  {
    label: "Other Requirements",
    options: ["Existing project or support enquiry", "Something else"],
  },
] as const;

/** Optional context. It helps the team reply with relevant examples. */
export const businessTypes = [
  "Tourism and travel",
  "Transport and logistics",
  "Retail",
  "Professional or trade services",
  "Education or community organisation",
  "Another type of business",
] as const;

export function getEnquiryOptions(category: string): readonly string[] {
  return enquiryCategories.find(item => item.label === category)?.options ?? [];
}

export function isGeneralEnquiryChoice(category: string, service: string) {
  return getEnquiryOptions(category).includes(service);
}

export function isBusinessType(value: string) {
  return (businessTypes as readonly string[]).includes(value);
}

/** Mai products are discussed before anything is agreed, so say so on the form and in the reply. */
export const softwareEnquiryNote =
  "This is an expression of interest, not an order. We will confirm what is available, the fit and the cost before you decide.";
