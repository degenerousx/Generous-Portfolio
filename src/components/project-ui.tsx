import type { ReactNode } from "react";
import { Rule } from "./ui";

/** Type and layout shared by the project gallery and the case study. */
export const projectStack = "flex flex-col gap-[15px] tab:gap-[19px]";

export function Mono({ children, className = "text-[11px]/[16px] text-signal" }: { children: ReactNode; className?: string }) {
  return <p className={`code tracking-[0.04em] whitespace-pre-wrap ${className}`}>{children}</p>;
}

export function LiveTag() {
  return <Mono className="rounded-[5px] bg-[#253b32] px-[8px] py-[4px] text-[9px]/[13px] text-mint">LIVE PROJECT</Mono>;
}

export function ProjectSection({
  label,
  title,
  text,
  rule = true,
  className,
  children,
}: {
  label: string;
  title: string;
  text?: string;
  rule?: boolean;
  className: string;
  children: ReactNode;
}) {
  return (
    <section className={`wrap ${projectStack} ${className}`}>
      {rule && <Rule />}
      <Mono>{label}</Mono>
      <h2 className="display text-[30px]/[32px] tracking-[-0.03em] tab:text-[42px]/[45px]">{title}</h2>
      {text && <p className="text-[15px]/[22px] text-muted">{text}</p>}
      {children}
    </section>
  );
}

export function CapturePanel({ children, className }: { children: ReactNode; className: string }) {
  return (
    <div className={`flex flex-col rounded-[12px] border border-[#447760] bg-[#153e2e] ${className}`}>
      <div className="flex items-center justify-between">
        <Mono className="text-[8px]/[12px] text-mint">PRODUCT INTERFACE</Mono>
        <Mono className="text-[8px]/[12px] text-mint">LIVE MOBILE CAPTURES</Mono>
      </div>
      {children}
    </div>
  );
}

export const projectCard = "rounded-[12px] border border-line bg-surface";
