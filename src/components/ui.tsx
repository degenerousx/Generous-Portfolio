import Link from "next/link";
import type { ReactNode } from "react";
import { contact } from "@/lib/site";

/** An exported Figma icon, always drawn at the size it was exported at. */
export function Icon({ name, w, h = w, className = "" }: { name: string; w: number; h?: number; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/icons/${name}.svg`} alt="" width={w} height={h} className={`block shrink-0 ${className}`} />;
}

/** The GENEROUS wordmark. It scales with the font size set by `className`. */
export function Brand({ className }: { className: string }) {
  return (
    <span className={`flex items-center gap-[0.0345em] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icons/terminal-g.svg" alt="G" className="block h-[0.728em] w-[0.7412em]" />
      <span className="font-display font-bold tracking-[-0.03em] leading-[normal]">ENEROUS</span>
    </span>
  );
}

/** Links to `href`, or shows plain text while that detail is still a placeholder. */
export function MaybeLink({ href, className = "", children }: { href: string; className?: string; children: ReactNode }) {
  if (!href) return <span className={className}>{children}</span>;
  const external = href.startsWith("http");
  return (
    <a href={href} className={className || "hover:text-signal"} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      {children}
    </a>
  );
}

/** Every contact address on its own line, or the design's placeholder while there are none. */
export function EmailLinks({ prefix = "", placeholder, className }: { prefix?: string; placeholder: string; className?: string }) {
  if (!contact.emails.length) return <>{placeholder}</>;
  return contact.emails.map((email, index) => (
    <span key={email} className="block whitespace-pre">
      {index ? " ".repeat(prefix.length) : prefix}
      <MaybeLink href={`mailto:${email}`} className={className}>
        {email}
      </MaybeLink>
    </span>
  ));
}

const buttonStyles = {
  // Home
  primary: "bg-signal text-ink hover:bg-signal-hover px-[16px] py-[12px] text-[14px]/[21px] font-semibold",
  secondary: "bg-raised text-paper border border-line hover:border-signal px-[16px] py-[12px] text-[14px]/[21px] font-semibold",
  // About, Services and Contact
  solid: "bg-signal text-ink border border-signal hover:bg-[#ddd2ff] gap-[9px] px-[15px] py-[11px] text-[13px]/[20px] font-semibold",
  // Projects
  compact: "bg-signal text-ink hover:bg-signal-hover px-[12px] py-[10px] text-[13px]/[19px]",
  outline: "text-paper border border-line hover:border-signal px-[12px] py-[10px] text-[13px]/[19px]",
};

export function ButtonLink({
  href,
  look,
  className = "",
  children,
}: {
  href: string;
  look: keyof typeof buttonStyles;
  className?: string;
  children: ReactNode;
}) {
  const classes = `inline-flex w-fit shrink-0 items-center rounded-[8px] whitespace-nowrap ${buttonStyles[look]} ${className}`;
  return href.startsWith("http") ? (
    <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

export function Rule({ className = "" }: { className?: string }) {
  return <hr className={`h-px w-full shrink-0 border-0 bg-line ${className}`} />;
}

/** Mono label with a status dot, used on About, Services and Contact. */
export function Label({ children }: { children: ReactNode }) {
  return (
    <p className="code flex items-center gap-[9px] text-[11px]/[13px] tracking-[0.06em] whitespace-pre text-signal">
      <span className="size-[5px] rounded-full bg-signal" />
      {children}
    </p>
  );
}

/** Decorative terminal on desktop that becomes a small route marker on smaller screens. */
export function CornerTerminal({
  route,
  command,
  output,
  top,
}: {
  route: string;
  command?: string;
  output?: string;
  top: string;
}) {
  return (
    <div aria-hidden className={`pointer-events-none absolute right-[20px] tab:right-[38px] desk:right-[72px] ${top}`}>
      {command && (
        <div className="code hidden flex-col gap-[4px] rounded-[7px] border border-[#3d3059] bg-[#181424] px-[10px] py-[9px] text-[10px]/[14px] whitespace-pre text-[#e1d9fa] desk:flex">
          <p className="text-signal">{`● ● ●   ${route}`}</p>
          <p>{command}</p>
          <p className="text-[9px] text-mint">{output}</p>
        </div>
      )}
      <p
        className={`code rounded-[7px] border border-[#382f50] bg-[#151122] px-[7px] py-[4px] text-[8px]/[11px] whitespace-nowrap text-[#b5a1dc] tab:px-[10px] tab:text-[10px]/[14px] ${command ? "desk:hidden" : ""}`}
      >
        › {route}
      </p>
    </div>
  );
}

const shots = {
  "mobile-homepage": "Generous9ja mobile homepage with search and service categories",
  "service-discovery": "Generous9ja service discovery page listing hair styling and braiding workers",
  "public-seller-profile": "Generous9ja public seller profile",
  "worker-seller-entry": "Generous9ja entry page for workers and sellers",
  "account-sign-in": "Generous9ja account sign-in page",
  "product-discovery": "Generous9ja product discovery page",
};
export type Shot = keyof typeof shots;

/** A live Generous9ja capture in the phone frame. `width` sets the frame's outer width. */
export function Phone({ shot, width, caption, className = "" }: { shot: Shot; width: string; caption?: string; className?: string }) {
  return (
    <figure className={`flex flex-col items-center gap-[8px] ${className}`}>
      <div className={`rounded-[13px] border border-[#4f7a6b] bg-[#0b1512] p-[4px] ${width}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/images/${shot}.webp`} alt={shots[shot]} width={780} height={1688} loading="lazy" className="block h-auto w-full rounded-[9px]" />
      </div>
      {caption && <figcaption className="code text-[10px]/[normal] whitespace-nowrap text-[#c7e5d4]">{caption}</figcaption>}
    </figure>
  );
}
