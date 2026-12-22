/**
 * Contact details shown across the site. Fill these in to turn the design's
 * placeholders into working links; anything left empty stays as placeholder text.
 */
export const contact = {
  /** The first address is the main one, used by the "Email" link on Home */
  emails: ["degengee@gmail.com", "generous9ja@gmail.com"] as string[],
  /** International format, for example "+234 800 000 0000" */
  whatsapp: "+234 706 664 0224",
  /** Full profile URLs */
  linkedin: "https://www.linkedin.com/in/semilore-victor-474855295",
  github: "https://github.com/degenerousx",
};

export const links = {
  email: contact.emails.length ? `mailto:${contact.emails[0]}` : "",
  whatsapp: contact.whatsapp ? `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}` : "",
  linkedin: contact.linkedin,
  github: contact.github,
};

export const GENEROUS9JA_URL = "https://www.generous9ja.com";

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/projects" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/contact" },
];

export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";
