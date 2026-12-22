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

**Contact form.** Send Message opens the visitor's email app with their enquiry written out, addressed to the first email in `src/lib/site.ts`. The visitor presses send there, so there is no server or API key to set up.

## Deployment

Vercel deploys every push to `main`.
