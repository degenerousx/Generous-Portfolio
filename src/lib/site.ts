/**
 * Contact details shown across the site. Fill these in to turn the design's
 * placeholders into working links; anything left empty stays as placeholder text.
 */
export const contact = {
  email: "",
  /** International format, for example "+234 800 000 0000" */
  whatsapp: "",
  /** Full profile URLs */
  linkedin: "",
  github: "",
};

export const links = {
  email: contact.email ? `mailto:${contact.email}` : "",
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
