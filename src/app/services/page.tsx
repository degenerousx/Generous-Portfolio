import type { Metadata } from "next";
import Link from "next/link";
import { NextStep, PageFooter } from "@/components/footers";
import { Header } from "@/components/header";
import { CornerTerminal, Icon, Label, Rule } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services",
  description: "Website, web application, mobile, UI/UX, e-commerce, marketplace, and custom software development by GENEROUS.",
};

const services = [
  {
    icon: "web",
    title: "Website Design & Development",
    text: "Designing and developing responsive, modern, professional websites for businesses, individuals, and organisations.",
    scope: "Business sites · Portfolios · Launch pages",
  },
  {
    icon: "app",
    title: "Web Application Development",
    text: "Building functional web applications with user authentication, dashboards, databases, administrative systems, and business-specific features.",
    scope: "Dashboards · Accounts · Workflows",
  },
  {
    icon: "mobile",
    title: "Mobile Application Development",
    text: "Creating modern mobile application experiences designed around users and business requirements.",
    scope: "Mobile user journeys · App interfaces",
  },
  {
    icon: "design",
    title: "UI/UX Design",
    text: "Creating clean, intuitive, and user-friendly interfaces for websites and applications.",
    scope: "Wireframes · Interfaces · Prototypes",
  },
  {
    icon: "store",
    title: "E-commerce Development",
    text: "Building online stores with product listings, shopping experiences, payment integration, and order management.",
    scope: "Product catalogs · Checkout · Orders",
  },
  {
    icon: "market",
    title: "Marketplace Development",
    text: "Developing multi-vendor platforms where different sellers can list products or services and customers can discover and engage with them.",
    scope: "Vendor accounts · Listings · Discovery",
  },
  {
    icon: "custom",
    title: "Custom Software Development",
    text: "Building tailored software solutions to address specific business challenges.",
    scope: "Internal systems · Integrations · Workflow tools",
  },
];

export default function Services() {
  return (
    <>
      <Header look="page" current="Services" />
      <main id="main">
        <section className="wrap relative flex flex-col gap-[16px] pt-[31px] pb-[26px] tab:pt-[48px] tab:pb-[32px]">
          <CornerTerminal
            route="/services"
            command="$ build --target=web"
            output="✓  responsive output"
            top="top-[29px] tab:top-[46px]"
          />
          <Label>{"SERVICES  /  WHAT I DO"}</Label>
          <h1 className="enter enter-heading display text-[45px]/[47px] tab:text-[61px]/[63px] desk:text-[76px]/[79px]">What I Can Build For You.</h1>
          <p className="text-[16px]/[24px] text-muted tab:text-[18px]/[27px]">
            I design and develop websites, applications, and custom software around what your business and customers actually need.
          </p>
          <Rule />
        </section>
        <section aria-label="Services" className="wrap grid gap-[12px] pb-[27px] tab:grid-cols-2 tab:pb-[37px] desk:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="flex flex-col gap-[12px] rounded-[12px] border border-line bg-surface px-[16px] py-[17px] tab:p-[20px] tab:last:w-[387px] desk:last:w-[452px]"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-[42px] items-center justify-center rounded-[9px] border border-line bg-raised">
                  <Icon name={`offer-${service.icon}`} w={21} />
                </span>
                <p className="code text-[10px]/[12px] tracking-[0.06em] text-signal">0{index + 1} / SERVICE</p>
              </div>
              <h2 className="display text-[23px]/[24px] tab:text-[26px]/[27px]">{service.title}</h2>
              <p className="flex-1 text-[14px]/[21px] text-muted tab:min-h-[67px]">{service.text}</p>
              <Rule />
              <p className="text-[12px]/[18px] text-muted">{service.scope}</p>
              <Link href="/contact" className="flex w-fit items-center gap-[7px] text-[14px]/[21px] font-semibold text-signal hover:text-signal-hover">
                Discuss a Project <Icon name="external-purple" w={15} />
              </Link>
            </article>
          ))}
        </section>
        <NextStep />
      </main>
      <PageFooter />
    </>
  );
}
