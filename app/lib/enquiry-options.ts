import { businessProducts } from "./product-catalogue.ts";

export const enquiryCategories = [
  {
    label: "Web Development",
    options: ["Yavu — Website foundation", "Tubu — Website and CRM"],
  },
  {
    label: "Software Services",
    options: businessProducts.map(product => product.enquiryLabel),
  },
  {
    label: "Custom Systems & Automation",
    options: ["Qaqa — Custom system", "Guided enquiry systems"],
  },
  {
    label: "General Enquiry",
    options: ["Not sure yet", "Existing project or support enquiry"],
  },
] as const;

export function getEnquiryOptions(category: string): readonly string[] {
  return enquiryCategories.find(item => item.label === category)?.options ?? [];
}

export function isGeneralEnquiryChoice(category: string, service: string) {
  return getEnquiryOptions(category).includes(service);
}
