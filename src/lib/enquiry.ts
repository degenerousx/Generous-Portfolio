export const projectTypes = [
  "Website Design & Development",
  "Web Application Development",
  "Mobile Application Development",
  "UI/UX Design",
  "E-commerce Development",
  "Marketplace Development",
  "Custom Software Development",
];

export const startingPrice = "₦350,000";
export const budgetRanges = [`Around ${startingPrice}`, `Above ${startingPrice}`, "Not sure yet"];

export const fields = ["name", "email", "phone", "projectType", "budget", "description"] as const;
export type Field = (typeof fields)[number];
export type Enquiry = Record<Field, string>;
export type EnquiryErrors = Partial<Record<Field, string>>;

const maxLength: Record<Field, number> = {
  name: 120,
  email: 254,
  phone: 40,
  projectType: 60,
  budget: 60,
  description: 5000,
};

export function parseEnquiry(input: unknown): Enquiry {
  const source = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  return Object.fromEntries(
    fields.map((field) => [field, typeof source[field] === "string" ? (source[field] as string).trim() : ""]),
  ) as Enquiry;
}

export function validateEnquiry(enquiry: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!enquiry.name) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) errors.email = "Enter a valid email address.";
  if (enquiry.phone && !/^\+?[\d\s().-]{7,}$/.test(enquiry.phone)) errors.phone = "Enter a valid phone number.";
  if (!projectTypes.includes(enquiry.projectType)) errors.projectType = "Select a project type.";
  if (enquiry.budget && !budgetRanges.includes(enquiry.budget)) errors.budget = "Select a budget range.";
  if (!enquiry.description) errors.description = "Tell me a little about your project.";
  for (const field of fields) {
    if (enquiry[field].length > maxLength[field]) errors[field] = "This is too long. Please shorten it.";
  }
  return errors;
}
