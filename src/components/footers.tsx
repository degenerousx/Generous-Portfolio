import Link from "next/link";
import type { ReactNode } from "react";
import { contact, links, nav } from "@/lib/site";
import { Brand, ButtonLink, Icon, Label, MaybeLink, Rule } from "./ui";

type Item = { label: string; href: string };

const social: Item[] = [
  { label: "LinkedIn ↗", href: links.linkedin },
  { label: "GitHub ↗", href: links.github },
];

function LinkItem({ label, href }: Item) {
  return href.startsWith("/") ? (
    <Link href={href} className="hover:text-signal">
      {label}
    </Link>
  ) : (
    <MaybeLink href={href}>{label}</MaybeLink>
  );
}

function Directory({ title, items, className, titleClass }: { title: string; items: Item[]; className: string; titleClass: string }) {
  return (
    <div className={`flex min-w-0 flex-1 flex-col text-muted ${className}`}>
      <h2 className={`font-semibold text-paper ${titleClass}`}>{title}</h2>
      <ul className="contents">
        {items.map((item) => (
          <li key={item.label}>
            <LinkItem {...item} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HomeFooter() {
  const directory = { className: "gap-[5px] text-[13px]/[20px]", titleClass: "text-[14px]/[22px]" };
  return (
    <footer className="bg-surface">
      <div className="wrap flex flex-col gap-[17px] py-[24px] tab:gap-[20px] tab:py-[32px]">
        <div className="flex flex-col gap-[18px] tab:flex-row tab:gap-[15px] desk:gap-[26px]">
          <div className="flex min-w-0 flex-1 flex-col gap-[12px]">
            <Brand className="text-[25.23px]" />
            <p className="display text-[18px]/[19px] tab:text-[21px]/[22px]">I Turn Ideas Into Functional Digital Products.</p>
            <p className="text-[13px]/[20px] text-muted">Web Developer | Web Application Developer | Mobile App Developer</p>
            <p className="code text-[11px]/[15px] tracking-[0.02em] text-muted tab:text-[12px]/[17px]">
              <MaybeLink href={links.email}>Email: {contact.email || "[Your email address]"}</MaybeLink>
            </p>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-[18px] tab:flex-row tab:gap-[16px]">
            <Directory title="Navigate" items={nav} {...directory} />
            <Directory
              title="Services"
              items={["Websites", "Web & mobile apps", "UI/UX design", "E-commerce", "Marketplaces", "Custom software"].map((label) => ({
                label,
                href: "/services",
              }))}
              {...directory}
            />
            <Directory
              title="Projects & socials"
              items={[{ label: "Generous9ja", href: "/projects/generous9ja" }, ...social]}
              {...directory}
            />
          </div>
        </div>
        <Rule />
        <div className="code flex flex-col gap-[8px] text-[11px]/[15px] tracking-[0.02em] text-muted tab:flex-row tab:justify-between">
          <p>© 2026 GENEROUS. All rights reserved.</p>
          <p>Designed and Developed by GENEROUS.</p>
        </div>
      </div>
    </footer>
  );
}

export function PageFooter() {
  const directory = { className: "gap-[8px]", titleClass: "" };
  return (
    <footer className="bg-surface">
      <div className="wrap flex flex-col gap-[16px] pt-[22px] pb-[24px] tab:pt-[27px]">
        <div className="flex flex-col gap-[18px] tab:flex-row tab:gap-[26px]">
          <div className="flex min-w-0 flex-1 flex-col gap-[12px]">
            <Brand className="text-[22.986px]" />
            <p className="text-[14px]/[21px] text-muted">I turn ideas into functional digital products.</p>
            <p className="text-[12px]/[18px] text-signal">
              <MaybeLink href={links.email}>{contact.email || "Email address placeholder"}</MaybeLink>
            </p>
          </div>
          <div className="flex min-w-0 flex-1 gap-[12px] text-[12px]/[18px] tab:gap-[20px]">
            <Directory title="Explore" items={nav.filter((item) => /About|Projects|Process|Contact/.test(item.label))} {...directory} />
            <Directory
              title="Services"
              items={["Web", "Mobile", "UI/UX", "Software"].map((label) => ({ label, href: "/services" }))}
              {...directory}
            />
            <Directory title="Social" items={[...social, { label: "WhatsApp ↗", href: links.whatsapp }]} {...directory} />
          </div>
        </div>
        <Rule />
        <div className="flex flex-col gap-[8px] text-[11px]/[17px] text-muted tab:flex-row tab:justify-between">
          <p>© GENEROUS. All rights reserved.</p>
          <p>Designed and Developed by GENEROUS.</p>
        </div>
      </div>
    </footer>
  );
}

export function ProjectsFooter() {
  return (
    <footer className="wrap flex flex-col gap-[15px] pt-[15px] pb-[22px] tab:gap-[19px]">
      <Rule />
      <div className="flex flex-col gap-[16px] text-[12px]/[18px] text-muted tab:flex-row tab:items-center tab:justify-between">
        <div className="flex flex-col gap-[8px]">
          <Brand className="text-[21.17px] text-paper" />
          <p>Developer &amp; digital product builder</p>
        </div>
        <nav aria-label="Footer" className="flex gap-[14px]">
          <LinkItem label="Projects" href="/projects" />
          <LinkItem label="Services" href="/services" />
          <LinkItem label="Contact" href="/contact" />
        </nav>
      </div>
      <p className="code text-[8px]/[12px] tracking-[0.04em] whitespace-pre text-muted tab:text-[10px]/[15px]">
        {"© 2026 GENEROUS  /  DESIGNED & DEVELOPED BY GENEROUS"}
      </p>
    </footer>
  );
}

/** "Next step" panel at the end of About and Services. */
export function NextStep() {
  return (
    <section className="wrap py-[27px] tab:py-[40px]">
      <div className="flex flex-col gap-[20px] rounded-[12px] border border-line bg-raised px-[20px] py-[25px] tab:flex-row tab:items-center tab:gap-[32px] tab:px-[32px] tab:py-[30px]">
        <div className="flex min-w-0 flex-1 flex-col gap-[9px]">
          <Label>NEXT STEP</Label>
          <h2 className="display text-[30px]/[31px] tab:text-[39px]/[41px]">Let’s build something useful.</h2>
          <p className="text-[14px]/[21px] text-muted">Tell me what you have in mind and what you’d like it to do.</p>
        </div>
        <ButtonLink href="/contact" look="solid">
          Discuss a Project <Icon name="external-dark" w={15} />
        </ButtonLink>
      </div>
    </section>
  );
}

/** Invitation panel at the end of the project pages. */
export function ProjectInvitation(): ReactNode {
  return (
    <section className="wrap pt-[27px] pb-[31px] tab:pb-[32px]">
      <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-raised px-[21px] py-[25px] tab:flex-row tab:items-center tab:justify-between tab:px-[30px]">
        <div className="flex flex-col gap-[5px]">
          <p className="code text-[11px]/[16px] tracking-[0.04em] text-mint">AVAILABLE FOR PROJECTS</p>
          <h2 className="display text-[25px]/[27px] tracking-[-0.03em] tab:text-[34px]/[37px]">Have a project in mind?</h2>
        </div>
        <ButtonLink href="/contact" look="compact">
          Let’s build it ↗
        </ButtonLink>
      </div>
    </section>
  );
}
