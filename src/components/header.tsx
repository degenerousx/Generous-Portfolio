"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/site";
import { Brand, ButtonLink, Icon, Rule } from "./ui";

/** The design has three header treatments: Home, the inner pages, and the project pages. */
const looks = {
  home: {
    bar: "bg-surface",
    row: "py-[12px] tab:py-[16px]",
    brand: "text-[25.23px] max-[359px]:text-[19px]",
    links: "gap-[25px] text-[14px]/[21px] font-semibold",
    actions: "gap-[10px]",
    button: "primary",
    menu: "py-[10px] text-[13px]/[20px] font-semibold",
  },
  page: {
    bar: "bg-ink",
    row: "py-[13px] tab:py-[17px]",
    brand: "text-[23.4px] tab:text-[27.825px]",
    links: "gap-[27px] text-[13px]/[20px] font-semibold",
    actions: "gap-[8px]",
    button: "solid",
    menu: "",
  },
  projects: {
    bar: "bg-ink",
    row: "py-[14px] tab:py-[17px]",
    brand: "text-[21.17px] tab:text-[26.21px]",
    links: "gap-[24px] text-[13px]/[19px]",
    actions: "gap-[7px]",
    button: "compact",
    menu: "py-[10px] text-[13px]/[19px]",
  },
} as const;

export function Header({ look, current }: { look: keyof typeof looks; current: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const style = looks[look];

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 1200px)");
    const onResize = () => desktop.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`sticky top-0 z-50 ${open ? "bg-ink" : style.bar}`}>
      <div className={`wrap flex items-center justify-between ${style.row}`}>
        <Link href="/" aria-label="GENEROUS, home">
          <Brand className={style.brand} />
        </Link>
        <nav aria-label="Main" className={`hidden items-center text-muted desk:flex ${style.links}`}>
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={item.label === current ? "page" : undefined}
              className="hover:text-paper aria-[current]:text-signal"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={`flex items-center ${style.actions}`}>
          <ButtonLink href="/contact" look={style.button} className={open ? "invisible" : ""}>
            {look === "page" ? (
              <>
                Hire Me <Icon name="external-dark" w={15} className="hidden desk:block" />
              </>
            ) : (
              <span>
                Hire Me<span className={look === "home" ? "hidden tab:inline" : ""}> ↗</span>
              </span>
            )}
          </ButtonLink>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className={`flex items-center justify-center rounded-[8px] border border-line whitespace-pre text-paper hover:border-signal desk:hidden ${
              open || look === "page" ? "size-[43px]" : `px-[12px] ${style.menu}`
            }`}
          >
            {open ? <Icon name="close" w={20} /> : look === "page" ? <Icon name="menu" w={20} /> : look === "home" ? "☰  Menu" : "☰ Menu"}
          </button>
        </div>
      </div>
      {(open || look === "page") && <Rule />}
      {look === "projects" && !open && (
        <div className="wrap">
          <Rule />
        </div>
      )}
      {open && (
        <div
          id="site-menu"
          className="absolute inset-x-0 top-full h-[100dvh] overflow-y-auto overscroll-contain bg-surface pb-[120px] desk:hidden"
        >
          <nav aria-label="Menu" className="flex flex-col gap-[5px] px-[16px] pt-[12px] pb-[16px] tab:px-[34px]">
            {nav.map((item, index) => (
              <div key={item.label} className="flex flex-col gap-[5px]">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={item.label === current ? "page" : undefined}
                  className="flex items-center px-[3px] py-[8px] text-paper hover:text-signal"
                >
                  <span className="code w-[13px] text-[10px]/[12px] tracking-[0.06em] text-signal">0{index + 1}</span>
                  <span className="display flex-1 text-[19px]/[20px]">{item.label}</span>
                  <Icon name="external-muted" w={15} />
                </Link>
                <Rule />
              </div>
            ))}
          </nav>
          <div className="px-[16px] tab:px-[34px]">
            <ButtonLink href="/contact" look="solid">
              Hire Me <Icon name="external-dark" w={15} />
            </ButtonLink>
          </div>
        </div>
      )}
    </header>
  );
}
