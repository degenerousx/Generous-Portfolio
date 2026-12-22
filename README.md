# Generous Portfolio

Portfolio site for GENEROUS, built with Next.js, TypeScript, and Tailwind CSS from the approved Figma design.

## Run it locally

```bash
npm install
npm run dev
```

## Update your details

**Contact links.** Change the email addresses, WhatsApp number, LinkedIn, and GitHub in `src/lib/site.ts`. If a value is empty, the site shows the design's placeholder text and no link.

**Testimonials.** Replace the placeholder in `src/components/testimonials.tsx`. Add more entries and the arrows move between them.

**Contact form.** Enquiries are emailed to the first address in `src/lib/site.ts` through [FormSubmit](https://formsubmit.co). The first message sent from a new address or domain triggers an activation email; click the link in it once to start receiving enquiries.

## Deployment

Vercel deploys every push to `main`.
