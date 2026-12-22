"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { budgetRanges, fields, parseEnquiry, projectTypes, sendEnquiry, validateEnquiry, type SendResult, type EnquiryErrors, type Field } from "@/lib/enquiry";
import { contact } from "@/lib/site";
import { Icon, Label } from "./ui";

const inbox = contact.emails[0];

type Status = "idle" | "sending" | SendResult;

const input =
  "w-full rounded-[7px] border bg-ink px-[12px] py-[11px] text-[13px]/[20px] text-paper placeholder:text-muted hover:border-signal focus:border-signal max-tab:text-[16px]";

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const read = () => parseEnquiry(Object.fromEntries(new FormData(form.current!)));

  function showErrors(next: EnquiryErrors) {
    setErrors(next);
    const first = fields.find((field) => next[field]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  /** Checks a field when the visitor leaves it, and clears its message once it is fixed. */
  function check(field: Field, leaving: boolean) {
    if (!leaving && !errors[field]) return;
    const enquiry = read();
    if (leaving && !enquiry[field] && !errors[field]) return;
    setErrors((previous) => ({ ...previous, [field]: validateEnquiry(enquiry)[field] }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const enquiry = read();
    const found = validateEnquiry(enquiry);
    showErrors(found);
    setStatus("idle");
    if (Object.keys(found).length) return;

    setStatus("sending");
    const trap = String(new FormData(form.current!).get("_honey") ?? "");
    const result = await sendEnquiry(inbox, enquiry, trap);
    if (result === "sent") form.current?.reset();
    setStatus(result);
  }

  const control = (field: Field) => ({
    id: field,
    name: field,
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    onBlur: () => check(field, true),
    onChange: () => check(field, false),
  });
  const border = (field: Field) => (errors[field] ? "border-danger" : "border-line");

  const select = (field: Field, placeholder: string, options: string[]) => (
    <div className="relative">
      <select {...control(field)} defaultValue="" className={`h-[44px] appearance-none pr-[36px] ${input} ${border(field)} has-[option[value='']:checked]:text-muted`}>
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <Icon name="chevron" w={15} className="pointer-events-none absolute top-[14.5px] right-[13px]" />
    </div>
  );

  const field = (name: Field, label: string, children: ReactNode, wide = false) => (
    <div className={`flex min-w-0 flex-col gap-[6px] ${wide ? "tab:col-span-2" : ""}`}>
      <label htmlFor={name} className="text-[13px]/[20px] font-semibold">
        {label}
      </label>
      {children}
      {errors[name] && (
        <p id={`${name}-error`} className="text-[12px]/[18px] text-danger">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form
      ref={form}
      action={`https://formsubmit.co/${inbox}`}
      method="post"
      noValidate
      onSubmit={submit}
      className="flex min-w-0 flex-1 flex-col gap-[15px] rounded-[12px] border border-line bg-surface px-[16px] py-[17px] tab:px-[23px] tab:py-[22px]"
    >
      <Label>PROJECT ENQUIRY</Label>
      <h2 className="display text-[26px]/[27px] tab:text-[32px]/[33px]">Tell me about your project.</h2>
      <p className="text-[14px]/[21px] text-muted">Share a few details to start the conversation.</p>
      <div className="grid gap-x-[12px] gap-y-[15px] tab:grid-cols-2">
        {field("name", "Full Name", <input {...control("name")} required autoComplete="name" placeholder="e.g. Jane Smith" className={`h-[44px] ${input} ${border("name")}`} />)}
        {field("email", "Email Address", <input {...control("email")} required type="email" autoComplete="email" placeholder="e.g. jane@example.com" className={`h-[44px] ${input} ${border("email")}`} />)}
        {field("phone", "Phone Number", <input {...control("phone")} type="tel" autoComplete="tel" placeholder="e.g. +234 …" className={`h-[44px] ${input} ${border("phone")}`} />)}
        {field("projectType", "Project Type", select("projectType", "Select a project type", projectTypes))}
        {field("budget", "Budget Range", select("budget", "Select a budget range", budgetRanges), true)}
        {field(
          "description",
          "Project Description",
          <textarea
            {...control("description")}
            required
            placeholder="Tell me what you’re building, who it’s for, and any deadlines or requirements."
            className={`block h-[100px] resize-y ${input} ${border("description")}`}
          />,
          true,
        )}
      </div>
      {/* FormSubmit discards anything that fills in this hidden field, which only bots do. */}
      <input name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button
        type="submit"
        aria-disabled={status === "sending"}
        className="flex w-fit items-center gap-[9px] rounded-[8px] border border-signal bg-signal px-[15px] py-[11px] text-[13px]/[20px] font-semibold text-ink hover:bg-[#ddd2ff]"
      >
        {status === "sending" ? "Sending…" : "Send Message"}
        <Icon name="arrow-dark" w={15} />
      </button>
      <p role="status" className={`text-[13px]/[20px] empty:hidden ${{ idle: "", sending: "text-muted", sent: "text-mint", failed: "text-danger", unconfirmed: "text-danger" }[status]}`}>
        {status === "sending" && "Sending your message. This can take a minute or two, so please keep this page open."}
        {status === "sent" && "Thanks, your message has been sent."}
        {status === "failed" && `Your message didn’t send. Please try again, or email ${inbox}.`}
        {status === "unconfirmed" && `We couldn’t confirm that your message was sent. To be sure it arrives, email ${inbox}.`}
      </p>
    </form>
  );
}
