export const projectTypes = [
  "Website Design & Development",
  "Web Application Development",
  "Mobile Application Development",
  "UI/UX Design",
  "E-commerce Development",
  "Marketplace Development",
  "Custom Software Development",
];

export const budgetRanges = ["Small project", "Medium project", "Large project", "Not sure yet"];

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

const labels = {
  name: "Full name",
  email: "Email address",
  phone: "Phone number",
  projectType: "Project type",
  budget: "Budget range",
  description: "Project description",
};

export type SendResult = "sent" | "failed" | "unconfirmed";

/** Emails the enquiry to `to` through FormSubmit, and reports "sent" only when FormSubmit confirms it. */
export async function sendEnquiry(to: string, enquiry: Enquiry, trap: string): Promise<SendResult> {
  // Sent as form data, without custom headers, so the browser skips a second, equally slow CORS request.
  const body = new FormData();
  body.set("email", enquiry.email); // FormSubmit replies to this address
  for (const field of fields) {
    if (field !== "email") body.set(labels[field], enquiry[field] || "Not given");
  }
  body.set("_subject", `New project enquiry: ${enquiry.projectType}`);
  body.set("_template", "table");
  body.set("_honey", trap);

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${to}`, {
      method: "POST",
      headers: { accept: "application/json" },
      body,
      // FormSubmit can take well over a minute to answer.
      signal: AbortSignal.timeout(150_000),
    });
    const result = await response.json();
    return response.ok && String(result.success) === "true" ? "sent" : "failed";
  } catch (error) {
    // After a timeout the message may still have gone through.
    return error instanceof DOMException && error.name === "TimeoutError" ? "unconfirmed" : "failed";
  }
}
