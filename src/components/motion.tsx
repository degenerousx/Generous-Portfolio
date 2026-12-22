"use client";

import { usePathname } from "next/navigation";
import { useEffect, ViewTransition, type ReactNode } from "react";

/** Dissolves from one page to the next. Browsers without view transitions just swap the page. */
export function PageDissolve({ children }: { children: ReactNode }) {
  return (
    <ViewTransition key={usePathname()} default="none" enter="dissolve" exit="dissolve">
      {children}
    </ViewTransition>
  );
}

const SCROLL_MS = 420;
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t));

/** Gives links to a section of the current page the design's 420ms ease-in-out scroll. */
export function SectionScroll() {
  useEffect(() => {
    let frame = 0;
    const stop = () => cancelAnimationFrame(frame);

    const onClick = (event: MouseEvent) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.("a");
      if (!link?.hash || link.hash === "#main" || link.target || link.origin + link.pathname !== location.origin + location.pathname) return;
      const section = document.getElementById(link.hash.slice(1));
      if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // Next's Link leaves a prevented click alone, so only this scroll runs.
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      stop();
      const from = window.scrollY;
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min(Math.max((now - start) / SCROLL_MS, 0), 1);
        // Measured every frame, in case the page changes height on the way.
        const to = section.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: from + (to - from) * easeInOut(progress), behavior: "instant" });
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    return () => {
      stop();
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
    };
  }, []);
  return null;
}
