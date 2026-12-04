import { productInquiries } from "@/data/productInquiries";

export const pulseOximeterCategory = "Pulse Oximeter";
export const privateLabelQuoteType = "private-label-quote";

export const productCategories: readonly string[] = [
  pulseOximeterCategory,
  ...Object.values(productInquiries).map(({ label }) => label),
  "Multiple Product Categories",
  "Other Device",
  "Not Sure Yet",
];

export const inquiryFields = {
  fullName: { label: "Full Name", maxLength: 120, required: true },
  email: { label: "Work Email", maxLength: 254, required: true },
  company: { label: "Company", maxLength: 180, required: true },
  market: { label: "Target Market", maxLength: 180, required: false },
  category: { label: "Product Category", maxLength: 80, required: true },
  models: { label: "Models of Interest", maxLength: 200, required: false },
  request: { label: "Inquiry Request", maxLength: 3000, required: true },
  quantity: { label: "Expected Quantity", maxLength: 100, required: false },
  shipDate: { label: "Target Ship Date", maxLength: 100, required: false },
  customization: { label: "Customization Needs", maxLength: 2000, required: false },
};

export function isInquiryFieldRequired(field: keyof typeof inquiryFields, isPrivateLabelQuote: boolean) {
  if (isPrivateLabelQuote) {
    if (field === "market" || field === "quantity") return true;
    if (field === "request") return false;
  }

  return inquiryFields[field].required;
}
