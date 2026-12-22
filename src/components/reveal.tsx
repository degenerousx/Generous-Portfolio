"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Fades content up once, when about 20% of it has entered the screen. */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || element.getBoundingClientRect().top < window.innerHeight) return;
    // Hidden from here rather than in the HTML, so the content still shows without JavaScript.
    element.classList.add("reveal-pending");
    const show = () => {
      element.classList.remove("reveal-pending");
      observer.disconnect();
    };
    // Threshold 0 as well, so jumping straight past the element (an anchor link) still reveals it.
    const observer = new IntersectionObserver(
      ([entry]) => {
        const seen = entry.intersectionRatio >= 0.2 || entry.intersectionRect.height >= window.innerHeight * 0.5;
        if (seen || entry.boundingClientRect.top < 0) show();
      },
      { threshold: [0, 0.1, 0.2] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
