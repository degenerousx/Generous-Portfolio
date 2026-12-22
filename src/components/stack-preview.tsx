"use client";

import { useState } from "react";

/** The small dropdown in the hero workspace. */
export function StackPreview({ className }: { className: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`stack-menu code z-10 w-[128px] rounded-[7px] border border-[#66538d] bg-[#201831] ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex h-[24px] w-full items-center justify-between rounded-[6px] px-[8px] text-[9px]/[13px] whitespace-pre text-[#e1d9fa]"
      >
        {"⌘  Stack preview"}
        <span className="grid text-[10px] text-signal *:[grid-area:1/1] *:transition-opacity *:duration-160 *:ease-out">
          <span className={open ? "opacity-0" : ""}>⌄</span>
          <span className={open ? "" : "opacity-0"}>⌃</span>
        </span>
      </button>
      <div
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-160 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <ul className="mt-px flex flex-col gap-[2px] px-[9px] py-[4px] text-[9px]/[13px] whitespace-pre text-signal">
            <li>{"◈  React"}</li>
            <li>{"◇  Git"}</li>
            <li>{"▲  Vercel"}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
