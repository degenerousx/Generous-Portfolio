import type { Metadata } from "next";
import Link from "next/link";
import { ProjectInvitation, ProjectsFooter } from "@/components/footers";
import { Header } from "@/components/header";
import { CapturePanel, LiveTag, Mono, projectCard, ProjectSection, projectStack } from "@/components/project-ui";
import { ButtonLink, CornerTerminal, Phone, Rule, type Shot } from "@/components/ui";
import { GENEROUS9JA_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Generous9ja case study",
  description: "How GENEROUS built Generous9ja, a Nigerian multi-vendor marketplace for skilled workers, product sellers, and customers.",
};

const facts = [
  ["CATEGORY", "Marketplace · Web application"],
  ["MY ROLE", "Product concept & development"],
  ["STACK", "Project technologies not published"],
];

const context = [
  [
    "The problem",
    "Skilled workers and small businesses struggle to find customers. Customers also face challenges discovering professionals, comparing services and finding sellers in one place.",
  ],
  [
    "The approach",
    "Bring workers, product sellers and customers together. Help professionals showcase their work and customers find and compare services or discover and purchase products.",
  ],
];

const audiences: [string, string[]][] = [
  [
    "Workers",
    [
      "Create a worker account",
      "Build a professional profile",
      "Add services, skills and experience",
      "Upload photos of previous jobs",
      "Make services discoverable",
      "Receive opportunities from customers",
    ],
  ],
  [
    "Sellers",
    [
      "Create a seller profile",
      "Upload products for sale",
      "Add descriptions and prices",
      "Display products by category",
      "Make products available to customers",
    ],
  ],
  [
    "Customers",
    [
      "Discover workers and search services",
      "Browse products and explore categories",
      "See worker profiles and previous work",
      "Find sellers and available products",
      "Connect with providers and sellers",
      "Use available payment and transaction features",
    ],
  ],
];

const gallery: [Shot, string][] = [
  ["worker-seller-entry", "Worker and seller entry"],
  ["account-sign-in", "Account sign-in"],
  ["service-discovery", "Service discovery"],
  ["product-discovery", "Product discovery"],
  ["public-seller-profile", "Public seller profile"],
  ["mobile-homepage", "Mobile homepage"],
];

const features = [
  "Separate worker and customer experiences",
  "Worker profiles and service listings",
  "Previous-work photo galleries",
  "Product listings and categories",
  "Search and discovery",
  "Seller profiles",
  "User authentication",
  "Payment integration",
  "Administrative management",
  "Responsive user interface",
];

const role = [
  "Product concept and development",
  "Frontend and interface implementation",
  "Application functionality",
  "Database and application integration",
  "Authentication and user management",
  "Marketplace functionality",
  "Payment integration",
  "Deployment and ongoing improvements",
];

const card = `flex flex-col gap-[10px] p-[18px] ${projectCard}`;
const cardTitle = "display text-[24px]/[26px] tracking-[-0.03em]";

function Points({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-[10px]">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-[8px] text-[13px]/[19px] text-muted">
          <span aria-hidden className="code text-[11px]/[16px] text-signal">
            ↳
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function Generous9ja() {
  return (
    <>
      <Header look="projects" current="Projects" />
      <main id="main">
        <section className={`wrap relative pt-[22px] pb-[19px] tab:pt-[40px] ${projectStack}`}>
          <CornerTerminal route="/marketplace" top="top-[57px] tab:top-[82px]" />
          <div className="flex items-center justify-between">
            <Link href="/projects" className="code text-[11px]/[16px] tracking-[0.04em] whitespace-pre text-signal hover:text-signal-hover">
              {"←  ALL PROJECTS"}
            </Link>
            <LiveTag />
          </div>
          <Mono>01 / FEATURED CASE STUDY</Mono>
          <h1 className="enter enter-heading display text-[43px]/[46px] tracking-[-0.03em] tab:text-[61px]/[66px] desk:text-[79px]/[85px]">Generous9ja</h1>
          <p className="display text-[23px]/[25px] tracking-[-0.03em] tab:text-[34px]/[37px]">
            Building opportunities by connecting skills to customers.
          </p>
          <p className="text-[15px]/[22px] text-muted tab:text-[18px]/[27px]">
            A Nigerian multi-vendor marketplace that connects customers with skilled workers and sellers of physical products in one
            convenient digital platform.
          </p>
          <div className="flex flex-wrap items-center gap-[8px]">
            <ButtonLink href={GENEROUS9JA_URL} look="compact">
              Explore Generous9ja ↗
            </ButtonLink>
            <ButtonLink href={GENEROUS9JA_URL} look="outline">
              www.generous9ja.com ↗
            </ButtonLink>
          </div>
          <Rule />
          <dl className="grid gap-[15px] tab:grid-cols-3 tab:gap-[14px]">
            {facts.map(([term, detail]) => (
              <div key={term} className={card}>
                <dt className="code text-[9px]/[13px] tracking-[0.04em] text-signal">{term}</dt>
                <dd className="text-[13px]/[19px] text-muted">{detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-label="Product screens" className="wrap pt-[10px] pb-[26px]">
          <CapturePanel className="gap-[18px] px-[12px] py-[13px] tab:px-[31px] tab:py-[28px] desk:px-[55px]">
            <div className="flex justify-center gap-[12px] tab:gap-[20px] desk:gap-[32px]">
              <Phone shot="mobile-homepage" caption="Mobile homepage" width="w-[146px] tab:w-[180px] desk:w-[213px]" />
              <Phone shot="service-discovery" caption="Service discovery" width="w-[146px] tab:w-[180px] desk:w-[213px]" />
              <Phone
                shot="public-seller-profile"
                caption="Public seller profile"
                width="w-[146px] tab:w-[180px] desk:w-[213px]"
                className="max-tab:hidden"
              />
            </div>
          </CapturePanel>
        </section>

        <ProjectSection label="01 / THE CONTEXT" title="A local discovery gap." className="pt-[26px] pb-[27px] tab:pt-[27px] tab:pb-[28px]">
          <div className="grid gap-x-[14px] gap-y-[15px] tab:grid-cols-2">
            {context.map(([title, text]) => (
              <article key={title} className={card}>
                <h3 className={cardTitle}>{title}</h3>
                <p className="text-[15px]/[22px] text-muted">{text}</p>
              </article>
            ))}
          </div>
        </ProjectSection>

        <ProjectSection
          rule={false}
          label="02 / AUDIENCES"
          title="How Generous9ja works."
          text="Worker and seller tools support the supply side. A dedicated customer experience makes discovery easier."
          className="py-[27px]"
        >
          <div className="grid gap-x-[14px] gap-y-[15px] tab:grid-cols-3">
            {audiences.map(([title, items], index) => (
              <article key={title} className={card}>
                <Mono>0{index + 1} / EXPERIENCE</Mono>
                <h3 className={cardTitle}>{title}</h3>
                <Points items={items} />
              </article>
            ))}
          </div>
          <div className={card}>
            <Mono>EXAMPLE SERVICE CATEGORIES</Mono>
            <p className="text-[15px]/[22px] text-muted">
              Plumbers · Electricians · Cleaners · Carpenters · Mechanics · Photographers · Makeup Artists · Hairdressers · Fashion Designers ·
              Other skilled professionals
            </p>
          </div>
        </ProjectSection>

        <ProjectSection
          label="03 / INTERFACE GALLERY"
          title="A look at the product."
          text="Screenshots from the live mobile website. The signed-in dashboard is not shown."
          className="py-[25px] tab:py-[27px]"
        >
          <div className="grid grid-cols-2 gap-x-[12px] gap-y-[15px] tab:gap-x-[14px] tab:gap-y-[19px] desk:grid-cols-3">
            {gallery.map(([shot, title]) => (
              <article
                key={shot}
                className="flex flex-col gap-[7px] rounded-[9px] border border-line bg-surface px-[8px] py-[10px] tab:gap-[8px] tab:px-[10px]"
              >
                <Phone shot={shot} width="w-full max-w-[147px] tab:max-w-[183px] desk:max-w-[196px]" />
                <h3 className="display text-[18px]/[19px] tracking-[-0.03em]">{title}</h3>
                <Mono className="text-[9px]/[13px] text-muted">LIVE MOBILE CAPTURE</Mono>
              </article>
            ))}
          </div>
        </ProjectSection>

        <ProjectSection label="04 / CAPABILITIES & CONTRIBUTION" title="What I built." className="pt-[27px] pb-[25px] tab:pt-[29px]">
          <div className="grid gap-x-[14px] gap-y-[15px] tab:grid-cols-2">
            <article className={card}>
              <h3 className={cardTitle}>Platform features</h3>
              <Points items={features} />
            </article>
            <article className={card}>
              <h3 className={cardTitle}>My role</h3>
              <Points items={role} />
              <p className="text-[13px]/[19px] text-muted">The technologies used on this project have not been specified.</p>
            </article>
          </div>
        </ProjectSection>
        <ProjectInvitation />
      </main>
      <ProjectsFooter />
    </>
  );
}
