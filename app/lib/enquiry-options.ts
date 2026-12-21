import { businessProducts } from "./product-catalogue.ts";

export const websiteEnquiryOptions = [
  "Yavu — Website foundation",
  "Tubu — Website and CRM",
  "Qaqa — Custom system",
  "Guided enquiry systems",
] as const;

export const productEnquiryOptions = businessProducts.map(product => product.enquiryLabel);
export const generalEnquiryOptions = [...websiteEnquiryOptions, ...productEnquiryOptions, "Not sure yet"];
