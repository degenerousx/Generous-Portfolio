import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { HomeFooter } from "@/components/footers";
import { Header } from "@/components/header";
import { Reveal } from "@/components/reveal";
import { Testimonials } from "@/components/testimonials";
import { ButtonLink, CornerTerminal, Icon, MaybeLink, Phone, Rule } from "@/components/ui";
import { Workspace } from "@/components/workspace";
import { contact, GENEROUS9JA_URL, links } from "@/lib/site";

const services = [
  ["Website Design & Development", "Responsive, professional websites for businesses, individuals, and organisations."],
  ["Web Application Development", "Applications with authentication, dashboards, databases, admin systems, and business-specific features."],
  ["Mobile Application Development", "Mobile experiences designed around user and business requirements."],
  ["UI/UX Design", "Clean, intuitive interfaces for websites and applications."],
  ["E-commerce Development", "Online stores with product listings, shopping flows, payments, and order management."],
  ["Marketplace Development", "Multi-vendor platforms where sellers list products and services, and customers can discover them."],
  ["Custom Software Development", "Tailored software solutions designed for specific business challenges."],
];

type Tool = [name: string, icon: string, width: number, height: number];
const toolkit: { title: string; tools: Tool[] }[] = [
  {
    title: "Frontend Development",
    tools: [
      ["HTML", "tech-html", 10.5896, 11.6729],
      ["CSS", "tech-css", 10.5896, 11.6729],
      ["JavaScript", "tech-javascript", 11.6729, 11.6729],
      ["React", "tech-react", 12.7563, 12.4868],
    ],
  },
  {
    title: "Backend Development",
    tools: [
      ["Python", "tech-python", 11.6729, 10.5896],
      ["Flask", "tech-flask", 9.50625, 10.0479],
      ["Node.js", "tech-nodejs", 10.5896, 11.6729],
    ],
  },
  { title: "Databases", tools: [["SQL", "tech-sql", 8.42292, 11.1312]] },
  {
    title: "Development Tools",
    tools: [
      ["Visual Studio Code", "tech-vscode", 10.5896, 11.6729],
      ["GitHub", "tech-github", 13, 12.6781],
      ["Git", "tech-git", 11.6729, 11.6729],
    ],
  },
  { title: "Deployment & Hosting", tools: [["Vercel", "tech-vercel", 11.9167, 9.75]] },
  {
    title: "Design",
    tools: [
      ["Figma", "tech-figma", 8.85625, 11.8606],
      ["UI/UX design tools", "tech-uiux", 11.6729, 10.5896],
    ],
  },
];

const process = [
  ["Discovery", "Understand your business, goals, and requirements."],
  ["Planning", "Define the structure, features, and technical direction."],
  ["Design", "Shape the interface and user experience."],
  ["Development", "Build the website or application."],
  ["Testing", "Test functionality, fix bugs, and improve performance."],
  ["Deployment", "Launch the finished product."],
];

const reasons = [
  ["Practical solutions", "Start with the real business problem."],
  ["Responsive by design", "Make the experience work across screens."],
  ["Function and usability", "Make the important tasks easy."],
  ["Attention to detail", "Refine interactions and edge cases."],
  ["Clear communication", "Keep decisions and progress visible."],
  ["Scalable development", "Plan for the product to grow."],
  ["Quality delivery", "Make time to test before launch."],
  ["Continuous improvement", "Keep improving and supporting the product."],
];

const stack = "flex flex-col gap-[17px] tab:gap-[20px]";
const section = `wrap relative py-[29px] tab:py-[37px] desk:py-[42px]`;
const grid = "grid items-start gap-x-[12px] gap-y-[17px] tab:gap-y-[20px]";

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="code text-[12px]/[17px] tracking-[0.02em] text-signal">{children}</p>;
}
function Heading({ children }: { children: ReactNode }) {
  return <h2 className="display text-[37px]/[39px] tab:text-[55px]/[58px]">{children}</h2>;
}

export default function Home() {
  return (
    <>
      <Header look="home" current="Home" />
      <main id="main">
        <section className="wrap flex flex-col gap-[18px] py-[26px] tab:gap-[26px] tab:py-[37px] desk:py-[44px]">
          <div className="flex flex-col gap-[21px] tab:gap-[26px] desk:flex-row desk:items-center desk:gap-[33px]">
            <div
              className="enter flex min-w-0 flex-1 flex-col items-start gap-[15px] tab:gap-[19px]"
              style={{ "--enter-delay": "100ms", "--enter-duration": "520ms", "--enter-opacity": 0.12, "--enter-y": "24px" } as CSSProperties}
            >
              <p className="code flex items-center gap-[8px] rounded-[40px] border border-[#2b4e3a] bg-[#172922] px-[11px] py-[6px] text-[11px]/[15px] tracking-[0.03em] text-mint">
                <span aria-hidden className="text-[10px]/[14px]">
                  ●
                </span>
                Available for Projects
              </p>
              <h1 className="display text-[43px]/[43px] tab:text-[66px]/[65px] desk:text-[76px]/[75px]">
                I Build Websites, Applications &amp; <span className="text-signal">Digital Experiences.</span>
              </h1>
              <p className="text-[15px]/[23px] text-muted tab:text-[17px]/[26px]">
                I&apos;m GENEROUS, a Web Developer and Digital Product Builder. I design and develop modern websites, powerful web
                applications, and practical digital solutions that help businesses grow and solve real-world problems.
              </p>
              <div className="flex items-start gap-[10px]">
                <ButtonLink href="/projects" look="primary">
                  View My Work ↗
                </ButtonLink>
                <ButtonLink href="/contact" look="secondary">
                  Hire Me
                </ButtonLink>
              </div>
              <div className="code flex gap-[16px] text-[12px]/[16px] tracking-[0.03em] text-muted tab:gap-[22px]">
                <MaybeLink href={links.linkedin}>LinkedIn ↗</MaybeLink>
                <MaybeLink href={links.github}>GitHub ↗</MaybeLink>
                <MaybeLink href={links.email}>Email ↗</MaybeLink>
              </div>
            </div>
            <Workspace />
          </div>
          <div className="flex flex-col gap-[6px] pt-[6px] tab:flex-row tab:items-center tab:gap-[16px] tab:pt-[15px]">
            <p className="display text-[15px]/[16px] tab:text-[17px]/[18px]">GENEROUS</p>
            <p className="code text-[11px]/[15px] tracking-[0.03em] text-muted tab:text-[12px]/[16px]">
              Web Developer | Web Application Developer | Mobile App Developer
            </p>
          </div>
        </section>
        <Rule />

        <section id="about" className={`${section} ${stack}`}>
          <div className="flex flex-col gap-[14px] desk:flex-row desk:gap-[30px]">
            <div className="flex min-w-0 flex-1 flex-col gap-[11px]">
              <Eyebrow>01 / ABOUT ME</Eyebrow>
              <h2 className="display text-[37px]/[39px] tab:text-[52px]/[55px]">Building Digital Solutions That Make a Difference.</h2>
            </div>
            <div className="flex min-w-0 flex-1 flex-col items-start gap-[13px] desk:pt-[28px]">
              <p className="text-[15px]/[23px] text-muted tab:text-[17px]/[26px]">
                I turn ideas into functional digital products. I’m passionate about building software that solves everyday problems, with
                interfaces that feel intuitive and work across devices.
              </p>
              <ButtonLink href="/about" look="secondary">
                More About Me ↗
              </ButtonLink>
            </div>
          </div>
          <Rule />
        </section>

        <section id="work" className={section}>
          <CornerTerminal
            route="/work"
            command="$ ls ./projects"
            output="↳  opening project index"
            top="top-[27px] tab:top-[35px] desk:top-[40px]"
          />
          <Reveal className={`${stack} items-start`}>
            <Eyebrow>02 / SELECTED WORK</Eyebrow>
            <Heading>Projects I&apos;ve Worked On.</Heading>
            <p className="text-[15px]/[23px] text-muted tab:text-[17px]/[26px]">
              A live Nigerian marketplace built to help people find skilled workers and shop from local sellers.
            </p>
            <article className="flex w-full flex-col overflow-hidden rounded-[14px] border border-line bg-surface desk:flex-row">
              <div
                className="flex min-w-0 flex-col justify-center gap-[8px] px-[15px] py-[19px] tab:gap-[12px] tab:p-[27px] desk:flex-1"
                style={{ backgroundImage: "linear-gradient(115.7deg, #183c32 5.36%, #0d2524 94.64%)" }}
              >
                <p className="code text-[9px]/[12px] tracking-[0.02em] text-[#b0f0d0] tab:text-[11px]/[15px]">FIG. 01 / LIVE MOBILE CAPTURES</p>
                <div className="flex justify-center gap-[10px] tab:gap-[18px]">
                  <Phone shot="mobile-homepage" caption="Mobile homepage" width="w-[125px] tab:w-[165px] desk:w-[155px]" />
                  <Phone shot="service-discovery" caption="Service discovery" width="w-[125px] tab:w-[165px] desk:w-[155px]" />
                </div>
              </div>
              <div className="flex min-w-0 flex-col items-start gap-[11px] px-[17px] py-[20px] tab:gap-[15px] tab:px-[28px] tab:py-[26px] desk:flex-1">
                <p className="code rounded-[5px] bg-[#173128] px-[9px] py-[5px] text-[11px]/[15px] tracking-[0.02em] whitespace-pre text-mint">
                  {"●  LIVE PROJECT"}
                </p>
                <h3 className="display text-[35px]/[37px] tab:text-[49px]/[51px]">Generous9ja</h3>
                <p className="code text-[10px]/[14px] tracking-[0.02em] text-signal tab:text-[11px]/[15px]">
                  MULTI-VENDOR MARKETPLACE / WEB APPLICATION
                </p>
                <p className="display text-[19px]/[20px] tab:text-[24px]/[25px]">Building opportunities by connecting skills to customers.</p>
                <p className="text-[15px]/[23px] text-muted">
                  A Nigerian marketplace that brings skilled workers, product sellers, and customers together in one place.
                </p>
                <p className="code text-[10px]/[14px] tracking-[0.02em] text-muted tab:text-[11px]/[15px]">
                  MY ROLE / PRODUCT CONCEPT &amp; DEVELOPMENT
                </p>
                <div className="flex flex-col items-start gap-[9px] tab:flex-row">
                  <ButtonLink href="/projects/generous9ja" look="primary">
                    View Case Study ↗
                  </ButtonLink>
                  <MaybeLink href={GENEROUS9JA_URL} className="text-[12px]/[19px] font-semibold text-signal hover:text-signal-hover">
                    Explore Generous9ja ↗
                  </MaybeLink>
                </div>
              </div>
            </article>
            <ButtonLink href="/projects" look="secondary">
              Browse All Projects ↗
            </ButtonLink>
          </Reveal>
        </section>

        <section id="services" className={`${section} ${stack}`}>
          <Eyebrow>03 / SERVICES</Eyebrow>
          <Heading>What I Can Build For You.</Heading>
          <div className={`${grid} tab:grid-cols-2 desk:grid-cols-3`}>
            {services.map(([title, text], index) => (
              <article
                key={title}
                className="flex tab:min-h-[210px] flex-col items-start gap-[14px] rounded-[14px] border border-line bg-surface px-[16px] py-[17px] last:col-span-full tab:px-[20px]"
              >
                <div className="flex w-full items-start justify-between">
                  <Icon name={`service-${index + 1}`} w={24} />
                  <span className="code text-[11px]/[15px] tracking-[0.02em] text-muted">0{index + 1}</span>
                </div>
                <h3 className="display text-[23px]/[24px] tab:text-[26px]/[27px]">{title}</h3>
                <p className="text-[14px]/[22px] text-muted">{text}</p>
                <Link href="/contact" className="text-[13px]/[20px] font-semibold text-signal hover:text-signal-hover">
                  Discuss a Project ↗
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className={`${section} ${stack}`}>
          <Eyebrow>04 / TOOLKIT</Eyebrow>
          <Heading>Technologies &amp; Tools I Work With.</Heading>
          <div className={`${grid} tab:grid-cols-2 desk:grid-cols-3`}>
            {toolkit.map(({ title, tools }) => (
              <article key={title} className="flex min-h-[96px] flex-col gap-[14px] rounded-[14px] border border-line bg-surface px-[16px] py-[15px]">
                <h3 className="text-[16px]/[25px] font-semibold">{title}</h3>
                <ul className="flex flex-wrap gap-[7px]">
                  {tools.map(([name, icon, w, h]) => (
                    <li
                      key={name}
                      className="code flex items-center gap-[5px] rounded-[5px] bg-raised px-[9px] py-[5px] text-[11px]/[15px] tracking-[0.02em] text-signal"
                    >
                      <span className="flex size-[13px] items-center justify-center">
                        <Icon name={icon} w={w} h={h} />
                      </span>
                      {name}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className={section}>
          <Reveal className={stack}>
            <Eyebrow>05 / DEVELOPMENT PROCESS</Eyebrow>
            <Heading>From Idea to Reality.</Heading>
            <ol className="grid gap-x-[14px] gap-y-[17px] tab:grid-cols-3 tab:gap-y-[20px] desk:grid-cols-6">
              {process.map(([title, text], index) => (
                <li key={title} className="flex items-start gap-[12px] tab:flex-col tab:gap-[13px]">
                  <span className="code rounded-[6px] border border-[#544775] bg-raised px-[9px] py-[5px] text-[12px]/[17px] tracking-[0.02em] text-signal">
                    0{index + 1}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-[6px] tab:w-full">
                    <Rule className="hidden bg-[#55446d] tab:block" />
                    <h3 className="display text-[21px]/[22px] tab:text-[23px]/[24px]">{title}</h3>
                    <p className="text-[14px]/[22px] text-muted">{text}</p>
                    <Rule className="bg-[#55446d] tab:hidden" />
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        <div className="bg-[#13111f]">
          <section className={`${section} ${stack}`}>
            <Eyebrow>06 / WORKING TOGETHER</Eyebrow>
            <Heading>Why Choose GENEROUS?</Heading>
            <div className={`${grid} tab:grid-cols-2 desk:grid-cols-4`}>
              {reasons.map(([title, text]) => (
                <article key={title} className="flex flex-col gap-[5px] rounded-[8px] border border-line bg-surface px-[14px] py-[13px]">
                  <h3 className="text-[15px]/[23px] font-semibold whitespace-pre-wrap">
                    <span aria-hidden>{"✓  "}</span>
                    {title}
                  </h3>
                  <p className="text-[14px]/[22px] text-muted">{text}</p>
                </article>
              ))}
            </div>
          </section>
        </div>

        <section className={`${section} ${stack}`}>
          <Eyebrow>07 / TESTIMONIALS</Eyebrow>
          <Heading>What People Say About My Work.</Heading>
          <Testimonials />
        </section>

        <section id="contact" className={section}>
          <div className="flex flex-col gap-[18px] rounded-[17px] bg-signal px-[19px] py-[26px] text-ink tab:gap-[24px] tab:px-[28px] tab:py-[34px] desk:flex-row desk:gap-[45px] desk:px-[37px]">
            <div className="flex min-w-0 flex-1 flex-col gap-[13px]">
              <p className="code text-[12px]/[17px] tracking-[0.02em] text-[#38245e]">08 / START A PROJECT</p>
              <h2 className="display text-[38px]/[40px] tab:text-[51px]/[54px] desk:text-[57px]/[60px]">
                Have a Project in Mind? Let&apos;s Build It.
              </h2>
              <p className="text-[15px]/[23px] text-[#362a4d] tab:text-[17px]/[26px]">
                Whether you need a professional website, a web application, a marketplace, or a custom digital solution, let&apos;s discuss
                your ideas and bring them to life.
              </p>
            </div>
            <div className="flex flex-col items-start justify-center gap-[10px] [&_a]:focus-visible:outline-ink">
              <ButtonLink href="/contact" look="secondary">
                Start an Enquiry ↗
              </ButtonLink>
              <p className="code text-[12px]/[17px] tracking-[0.02em]">
                <MaybeLink href={links.email} className="hover:text-[#38245e]">
                  Email: {contact.email || "[Your email address]"}
                </MaybeLink>
              </p>
              <div className="flex gap-[13px] text-[11px]/[17px] font-semibold text-[#2f204a] tab:text-[12px]/[19px]">
                <MaybeLink href={links.whatsapp} className="hover:text-ink">
                  WhatsApp ↗
                </MaybeLink>
                <MaybeLink href={links.linkedin} className="hover:text-ink">
                  LinkedIn ↗
                </MaybeLink>
                <MaybeLink href={links.github} className="hover:text-ink">
                  GitHub ↗
                </MaybeLink>
              </div>
            </div>
          </div>
        </section>
      </main>
      <HomeFooter />
    </>
  );
}
