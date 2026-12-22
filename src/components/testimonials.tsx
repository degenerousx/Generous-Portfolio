"use client";

import { useState } from "react";
import { Icon } from "./ui";

/** Replace the placeholder with approved client quotes; the arrows move between them. */
const testimonials = [
  {
    label: "CLIENT TESTIMONIAL / PLACEHOLDER",
    quote: "Client feedback will appear here once approved.",
    name: "[Client name]",
    role: "[Role or business]",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];
  const move = (step: number) => setIndex((index + step + testimonials.length) % testimonials.length);
  const arrow =
    "rounded-[8px] border border-line bg-raised px-[16px] py-[12px] text-[14px]/[21px] font-semibold text-paper hover:border-signal";
  return (
    <section
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      className="flex flex-col gap-[17px] rounded-[13px] border border-line bg-surface px-[17px] py-[20px] tab:flex-row tab:gap-[28px] tab:px-[25px] tab:py-[24px]"
    >
      <figure aria-live="polite" className="flex min-w-0 flex-1 flex-col gap-[12px]">
        <p className="code text-[10px]/[14px] tracking-[0.02em] text-signal">{current.label}</p>
        <blockquote className="display text-[22px]/[23px] tab:text-[29px]/[30px]">{current.quote}</blockquote>
        <figcaption className="flex items-center gap-[10px]">
          <span className="rounded-[20px] bg-raised px-[10px] py-[6px]">
            <span className="flex size-[20px] items-center justify-center">
              <Icon name="avatar" w={12.8333} h={13.6667} />
            </span>
          </span>
          <span className="flex flex-col gap-px">
            <span className="text-[14px]/[22px] font-semibold">{current.name}</span>
            <span className="text-[12px]/[19px] text-muted">{current.role}</span>
          </span>
        </figcaption>
      </figure>
      <div className="flex items-start gap-[8px]">
        <button type="button" aria-label="Previous testimonial" className={arrow} onClick={() => move(-1)}>
          ←
        </button>
        <button type="button" aria-label="Next testimonial" className={arrow} onClick={() => move(1)}>
          →
        </button>
      </div>
    </section>
  );
}
