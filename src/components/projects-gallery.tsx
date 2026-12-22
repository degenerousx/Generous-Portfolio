"use client";

import { useState } from "react";
import { GENEROUS9JA_URL } from "@/lib/site";
import { CapturePanel, LiveTag, Mono, projectCard, ProjectSection, projectStack } from "./project-ui";
import { ButtonLink, CornerTerminal, Phone, Rule } from "./ui";

const filters = ["All projects", "Marketplaces", "Web apps"] as const;
type Filter = (typeof filters)[number];

// Generous9ja is both a marketplace and a web app, so it matches every filter.
const reserve: { title: string; glyph: string; group?: Filter }[] = [
  { title: "Business Websites", glyph: "▤" },
  { title: "E-commerce Websites", glyph: "◇", group: "Marketplaces" },
  { title: "Web Applications", glyph: "⌘", group: "Web apps" },
  { title: "Mobile Applications", glyph: "▯" },
  { title: "Admin Dashboards", glyph: "▦", group: "Web apps" },
  { title: "UI/UX Designs", glyph: "◈" },
];

export function ProjectsGallery() {
  const [filter, setFilter] = useState<Filter>("All projects");
  const future = reserve.map((item, index) => ({ ...item, number: index + 1 })).filter((item) => filter === "All projects" || item.group === filter);

  return (
    <>
      <section className={`wrap relative pt-[27px] pb-[19px] tab:pt-[46px] ${projectStack}`}>
        <CornerTerminal
          route="/projects"
          command="$ ls ./projects"
          output="↳  opening project index"
          top="top-[25px] tab:top-[44px]"
        />
        <Mono>03 / PROJECT INDEX</Mono>
        <h1 className="enter enter-heading display text-[44px]/[48px] tracking-[-0.03em] tab:text-[62px]/[67px] desk:text-[76px]/[82px]">
          Projects I&apos;ve Worked On.
        </h1>
        <p className="text-[15px]/[22px] text-muted tab:text-[18px]/[27px]">
          Explore the problem behind Generous9ja, how I built it, and what the live marketplace looks like today.
        </p>
        <Rule />
        <div role="group" aria-label="Filter projects" className="flex flex-wrap items-center gap-[8px]">
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
              className="rounded-[8px] border border-line px-[12px] py-[10px] text-[13px]/[19px] text-paper hover:border-signal hover:bg-raised aria-pressed:border-signal aria-pressed:bg-signal aria-pressed:text-ink"
            >
              {name}
            </button>
          ))}
        </div>
      </section>

      <section aria-label="Featured project" className="wrap pt-[12px] pb-[25px]">
        <article className="flex flex-col gap-[14px] rounded-[14px] border border-line bg-surface p-[11px] tab:p-[17px] desk:flex-row desk:items-center desk:gap-[28px]">
          <CapturePanel className="min-w-0 gap-[10px] px-[10px] py-[29.4px] tab:px-[17px] tab:py-[35.4px] desk:w-[628px] desk:shrink">
            <div className="flex justify-center gap-[12px]">
              <Phone shot="mobile-homepage" width="w-[119px] tab:w-[143px] desk:w-[130px]" />
              <Phone shot="service-discovery" width="w-[119px] tab:w-[143px] desk:w-[130px]" />
            </div>
          </CapturePanel>
          <div className="flex min-w-0 flex-col gap-[14px] desk:flex-1 desk:pr-[12px]">
            <div className="flex items-center justify-between">
              <Mono>01 / CASE STUDY</Mono>
              <LiveTag />
            </div>
            <h2 className="display text-[29px]/[31px] tracking-[-0.03em] tab:text-[37px]/[40px]">Generous9ja</h2>
            <p className="text-[12px]/[18px] text-muted">Multi-vendor marketplace · Web application</p>
            <p className="text-[15px]/[22px] text-muted">
              A Nigerian multi-vendor marketplace that connects customers with skilled workers and sellers of physical products in one
              convenient digital platform.
            </p>
            <Rule />
            <Mono className="text-[10px]/[15px] text-muted">{"MY ROLE  /  DEVELOPER"}</Mono>
            <p className="text-[13px]/[19px] text-muted">Search, worker profiles, product listings and payments.</p>
            <p className="text-[11px]/[16px] text-muted">Project stack not published.</p>
            <div className="flex flex-wrap items-center gap-[8px]">
              <ButtonLink href="/projects/generous9ja" look="compact">
                View Case Study ↗
              </ButtonLink>
              <ButtonLink href={GENEROUS9JA_URL} look="outline">
                Live Website ↗
              </ButtonLink>
            </div>
          </div>
        </article>
      </section>

      <ProjectSection
        label="02 / PROJECT RESERVE"
        title="More projects"
        text="Editable spaces for future project entries. No client work is claimed here."
        className="pt-[28px] pb-[27px] tab:pb-[28px]"
      >
        <div className="grid grid-cols-2 gap-x-[12px] gap-y-[15px] tab:gap-x-[14px] tab:gap-y-[19px] desk:grid-cols-3">
          {future.map((item) => (
            <article key={item.title} className={`flex flex-col gap-[8px] p-[12px] tab:gap-[10px] tab:p-[18px] ${projectCard}`}>
              <Mono className="text-[10px]/[15px] text-muted">0{item.number} / FUTURE WORK</Mono>
              <span aria-hidden className="code h-[33px] text-[22px]/[33px] text-signal">
                {item.glyph}
              </span>
              <h3 className="display text-[21px]/[23px] tracking-[-0.03em]">{item.title}</h3>
            </article>
          ))}
        </div>
      </ProjectSection>
    </>
  );
}
