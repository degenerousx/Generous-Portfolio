import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { NextStep, PageFooter } from "@/components/footers";
import { Header } from "@/components/header";
import { Icon, Label, Rule } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description: "How GENEROUS turns ideas into functional digital products, from responsive websites to web and mobile applications.",
};

const code = [
  ["// GENEROUS · development approach", "text-muted"],
  ["const product = {", "text-signal"],
  ['  purpose: "Solve a real problem",', "text-paper"],
  ['  design: "Make it clear and usable",', "text-paper"],
  ['  build: "Test, ship, improve"', "text-mint"],
  ["};", "text-signal"],
];

const background = [
  ["Professional background", "I work across website design, software development, and digital product design."],
  [
    "Development experience",
    "My work includes Generous9ja, a Nigerian marketplace that connects customers with skilled workers and product sellers.",
  ],
  ["How I work", "I start with the problem, design for the people using the product, and test whether the result does what they need."],
];

const values = [
  ["Practical solutions", "Build around the real business problem, not the latest framework."],
  ["Responsive interfaces", "Design layouts that are readable and usable on every screen."],
  ["Function before friction", "Make the critical tasks clear, quick, and easy to complete."],
  ["Attention to detail", "Refine the smaller interactions and edge cases that affect the experience."],
  ["Clear communication", "Explain decisions and keep the next step clear throughout the project."],
  ["Room to grow", "Structure the product so features can evolve as needs change."],
  ["Quality at launch", "Test the important paths and fix issues before handover."],
  ["Continuous improvement", "Use feedback to decide what to refine, maintain, or build next."],
];

const technologies: [title: string, tools: [mark: string, name: string][]][] = [
  ["Frontend Development", [["H5", "HTML"], ["C3", "CSS"], ["JS", "JavaScript"], ["⚛", "React"]]],
  ["Backend Development", [["Py", "Python"], ["Fl", "Flask"], ["N", "Node.js"]]],
  ["Databases", [["DB", "SQL"]]],
  ["Development Tools", [["⌘", "Visual Studio Code"], ["GH", "GitHub"], ["◆", "Git"]]],
  ["Deployment & Hosting", [["▲", "Vercel"]]],
  ["Design", [["Fg", "Figma"], ["✦", "UI/UX design tools"]]],
];

const stages = [
  ["Discovery", "Understand the business, goals, users, and requirements."],
  ["Planning", "Define the project structure, features, and technical direction."],
  ["Design", "Create and refine the interface and the key user journeys."],
  ["Development", "Build the website or application and integrate its systems."],
  ["Testing", "Check functionality, fix bugs, and improve performance."],
  ["Deployment", "Launch the finished product and plan ongoing improvements."],
];

const section = "wrap flex flex-col gap-[18px] py-[26px] tab:py-[42px]";

function Intro({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-[12px]">
      <Label>{label}</Label>
      <h2 className="display text-[35px]/[36px] tab:text-[42px]/[44px] desk:text-[48px]/[50px]">{title}</h2>
      {children && <p className="text-[15px]/[23px] text-muted">{children}</p>}
    </div>
  );
}

export default function About() {
  return (
    <>
      <Header look="page" current="About" />
      <main id="main">
        <section className="wrap flex flex-col gap-[18px] py-[30px] tab:pt-[48px] tab:pb-[44px]">
          <div className="flex flex-col gap-[23px] desk:flex-row desk:items-start desk:gap-[45px]">
            <div className="flex min-w-0 flex-1 flex-col gap-[17px]">
              <Label>{"ABOUT ME  /  01"}</Label>
              <h1
                className="enter display text-[44px]/[46px] tab:text-[60px]/[62px] desk:text-[70px]/[73px]"
                style={{ "--enter-delay": "80ms", "--enter-duration": "480ms", "--enter-opacity": 0.2, "--enter-y": "14px" } as CSSProperties}
              >
                Building Digital Solutions That Make a Difference.
              </h1>
              <p className="text-[16px]/[24px] text-muted tab:text-[18px]/[27px]">
                I’m GENEROUS, a developer and digital product builder. I turn ideas into functional digital products for people and
                businesses, from responsive websites to web and mobile applications.
              </p>
            </div>
            <div className="code shrink-0 overflow-hidden rounded-[12px] border border-line bg-surface tracking-[0.04em] desk:w-[458px]">
              <div className="flex items-center justify-between px-[15px] py-[14px]">
                <Icon name="window-controls" w={28} h={6} />
                <p className="text-[11px]/[13px] text-muted">approach.js</p>
                <Icon name="code" w={17} />
              </div>
              <Rule />
              <div className="flex flex-col gap-[8px] px-[12px] pt-[20px] pb-[23px] tab:px-[20px]">
                {code.map(([line, color], index) => (
                  <p key={line} className="flex gap-[9px]">
                    <span className="text-[10px]/[12px] tracking-[0.06em] text-[#918ba8]">0{index + 1}</span>
                    <span className={`text-[10px]/[12px] tracking-[0.02em] whitespace-pre-wrap tab:text-[12px]/[15px] tab:tracking-[0.04em] ${color}`}>{line}</span>
                  </p>
                ))}
              </div>
              <Rule />
              <div className="flex items-center gap-[8px] px-[15px] py-[12px]">
                <span className="size-[7px] rounded-full bg-mint" />
                <p className="text-[10px]/[12px] tracking-[0.026em] text-mint">AVAILABLE FOR PROJECTS</p>
                <p className="-my-[2px] ml-auto text-[9px]/[14px] tracking-normal whitespace-pre text-signal tab:text-[11px]/[14px]">{"◇  main"}</p>
              </div>
            </div>
          </div>
          <Rule />
          <div className="grid gap-[18px] tab:grid-cols-3 tab:gap-[27px]">
            {background.map(([title, text]) => (
              <div key={title} className="flex flex-col gap-[7px]">
                <h2 className="text-[15px]/[23px] font-semibold">{title}</h2>
                <p className="text-[14px]/[21px] text-muted">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="bg-surface">
          <section className={section}>
            <Intro label={"MY VALUES  /  02"} title="Why Choose GENEROUS?" />
            <div className="grid gap-x-[12px] gap-y-[18px] tab:grid-cols-2 desk:grid-cols-4">
              {values.map(([title, text]) => (
                <article key={title} className="flex flex-col gap-[8px] rounded-[12px] border border-line bg-ink px-[16px] py-[15px]">
                  <h3 className="flex items-center gap-[8px] text-[14px]/[21px] font-semibold">
                    <Icon name="check" w={17} />
                    {title}
                  </h3>
                  <p className="text-[13px]/[20px] text-muted">{text}</p>
                </article>
              ))}
            </div>
          </section>
        </div>

        <section className={section}>
          <Intro label={"STACK  /  03"} title="Technologies & Tools I Work With.">
            The languages, frameworks, and tools I use to design, build, and ship digital products.
          </Intro>
          <div className="grid gap-x-[12px] gap-y-[18px] tab:grid-cols-2 desk:grid-cols-3">
            {technologies.map(([title, tools]) => (
              <article key={title} className="flex flex-col gap-[11px] rounded-[12px] border border-line bg-surface p-[15px]">
                <h3 className="text-[15px]/[23px] font-semibold">{title}</h3>
                <ul className="flex flex-wrap gap-[7px]">
                  {tools.map(([mark, name]) => (
                    <li key={name} className="flex items-center gap-[6px] rounded-[5px] bg-raised px-[9px] py-[5px] text-[12px]/[18px]">
                      <span aria-hidden className="code text-[10px]/[12px] tracking-[0.06em] text-signal">
                        {mark}
                      </span>
                      {name}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <div className="bg-surface">
          <section className={section}>
            <Intro label={"PROCESS  /  04"} title="From Idea to Reality.">
              Six stages, from the first conversation to launch.
            </Intro>
            <ol className="grid gap-x-[12px] gap-y-[18px] tab:grid-cols-2 desk:grid-cols-3">
              {stages.map(([title, text], index) => (
                <li key={title} className="flex flex-col gap-[8px] rounded-[12px] border border-line bg-ink px-[16px] py-[15px]">
                  <p className="code text-[10px]/[12px] tracking-[0.06em] whitespace-pre text-signal uppercase">{`0${index + 1}  /  ${title}`}</p>
                  <Rule />
                  <h3 className="display text-[21px]/[22px]">{title}</h3>
                  <p className="text-[13px]/[20px] text-muted">{text}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <NextStep />
      </main>
      <PageFooter />
    </>
  );
}
