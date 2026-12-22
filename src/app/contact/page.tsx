import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageFooter } from "@/components/footers";
import { Header } from "@/components/header";
import { CornerTerminal, Icon, Label, MaybeLink, Rule } from "@/components/ui";
import { contact, links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell GENEROUS about your website, web application, marketplace, or custom digital project.",
};

const channels = [
  ...(contact.emails.length ? contact.emails : [""]).map((email) => ({
    icon: "mail",
    title: "Email",
    detail: email || "Email address placeholder",
    href: email && `mailto:${email}`,
  })),
  { icon: "phone", title: "WhatsApp", detail: contact.whatsapp || "Contact number placeholder", href: links.whatsapp },
  { icon: "links", title: "LinkedIn", detail: contact.linkedin ? "View profile" : "Profile link placeholder", href: links.linkedin },
  { icon: "code-lg", title: "GitHub", detail: contact.github ? "View profile" : "Profile link placeholder", href: links.github },
];

export default function Contact() {
  return (
    <>
      <Header look="page" current="Contact" />
      <main id="main">
        <section className="wrap relative flex flex-col gap-[14px] pt-[31px] pb-[24px] tab:pt-[48px] tab:pb-[30px]">
          <CornerTerminal route="/contact" top="top-[29px] tab:top-[46px]" />
          <p className="code flex items-center gap-[8px] text-[11px]/[13px] tracking-[0.06em] text-mint">
            <span className="size-[7px] rounded-full bg-mint" />
            AVAILABLE FOR PROJECTS
          </p>
          <h1 className="enter enter-heading display text-[44px]/[46px] tab:text-[59px]/[61px] desk:text-[73px]/[76px]">
            Have a Project in Mind? Let&apos;s Build It.
          </h1>
          <p className="text-[16px]/[24px] text-muted tab:text-[18px]/[27px]">
            Whether you need a professional website, a web application, a marketplace, or a custom digital solution, let&apos;s discuss your
            ideas and bring them to life.
          </p>
          <Rule />
        </section>
        <div className="wrap flex flex-col gap-[14px] pb-[28px] tab:pb-[39px] desk:flex-row desk:items-start">
          <ContactForm />
          <aside className="flex shrink-0 flex-col gap-[14px] rounded-[12px] border border-line bg-surface px-[16px] py-[20px] tab:px-[22px] desk:w-[390px]">
            <Label>DIRECT CONTACT</Label>
            <h2 className="display text-[27px]/[28px]">Prefer a quick hello?</h2>
            <p className="text-[14px]/[21px] text-muted">Use your preferred channel to share a question or quick project outline.</p>
            <Rule />
            {channels.map((channel) => (
              <MaybeLink key={channel.title + channel.detail} href={channel.href} className="group flex items-center gap-[10px]">
                <Icon name={channel.icon} w={18} />
                <span className="flex min-w-0 flex-1 flex-col gap-px">
                  <span className="text-[13px]/[20px] font-semibold group-[a]:group-hover:text-signal">{channel.title}</span>
                  <span className="truncate text-[12px]/[18px] text-muted">{channel.detail}</span>
                </span>
                <Icon name="external-muted" w={15} />
              </MaybeLink>
            ))}
            <MaybeLink
              href={links.whatsapp}
              className="flex w-fit items-center gap-[9px] rounded-[8px] border border-line bg-surface px-[15px] py-[11px] text-[13px]/[20px] font-semibold hover:border-signal"
            >
              Chat on WhatsApp <Icon name="external-light" w={15} />
            </MaybeLink>
          </aside>
        </div>
      </main>
      <PageFooter />
    </>
  );
}
