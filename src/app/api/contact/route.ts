import { fields, parseEnquiry, validateEnquiry } from "@/lib/enquiry";

const labels = {
  name: "Full name",
  email: "Email address",
  phone: "Phone number",
  projectType: "Project type",
  budget: "Budget range",
  description: "Project description",
};

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  // Hidden field that people never see; only bots fill it in.
  if ((body as { website?: unknown } | null)?.website) return Response.json({ ok: true });

  const enquiry = parseEnquiry(body);
  const errors = validateEnquiry(enquiry);
  if (Object.keys(errors).length) return Response.json({ error: "invalid", errors }, { status: 422 });

  const { PORTFOLIO_BREVO_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;
  if (!PORTFOLIO_BREVO_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    console.error("Contact form: PORTFOLIO_BREVO_API_KEY, CONTACT_FROM_EMAIL and CONTACT_TO_EMAIL must all be set.");
    return Response.json({ error: "unavailable" }, { status: 503 });
  }

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": PORTFOLIO_BREVO_API_KEY, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        sender: { name: "GENEROUS Portfolio", email: CONTACT_FROM_EMAIL },
        to: [{ email: CONTACT_TO_EMAIL }],
        replyTo: { email: enquiry.email, name: enquiry.name },
        subject: `New project enquiry: ${enquiry.projectType}`,
        textContent: fields.map((field) => `${labels[field]}: ${enquiry[field] || "Not given"}`).join("\n\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return Response.json({ ok: true });
    console.error("Contact form: Brevo responded with", response.status);
  } catch (error) {
    console.error("Contact form: could not reach Brevo", error);
  }
  return Response.json({ error: "failed" }, { status: 502 });
}
