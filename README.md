# Generous Portfolio

Portfolio site for GENEROUS, built with Next.js, TypeScript, and Tailwind CSS from the approved Figma design.

## Run it locally

```bash
npm install
npm run dev
```

## Add your details

**Contact links.** Set your email, WhatsApp number, LinkedIn, and GitHub in `src/lib/site.ts`. Until a value is set, the site shows the design's placeholder text and no link.

**Testimonials.** Replace the placeholder in `src/components/testimonials.tsx`. Add more entries and the arrows move between them.

**Contact form.** Messages are sent through [Brevo](https://www.brevo.com). Add these environment variables in Vercel, then redeploy:

| Variable | Value |
| --- | --- |
| `BREVO_API_KEY` | Your Brevo API key |
| `CONTACT_FROM_EMAIL` | A sender address verified in Brevo |
| `CONTACT_TO_EMAIL` | The inbox that receives enquiries |

Until all three are set, the form checks the visitor's input and tells them that messages can't be sent yet.

## Deployment

Vercel deploys every push to `main`.
