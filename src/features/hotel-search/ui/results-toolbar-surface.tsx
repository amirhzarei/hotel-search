"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function ResultsToolbarSurface({ children }: { children: ReactNode }) {
  const marker = useRef<HTMLDivElement>(null);
  const [docked, setDocked] = useState(false);

  useEffect(() => {
    if (!marker.current || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      setDocked(!entry.isIntersecting && entry.boundingClientRect.top < 12);
    }, { rootMargin: "-12px 0px 0px" });
    observer.observe(marker.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={marker} aria-hidden="true" className="pointer-events-none h-px" />
      <nav
        aria-label="کنترل‌های جست‌وجو"
        data-docked={docked || undefined}
        className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] motion-safe:transition-shadow data-[docked]:shadow-lg md:sticky md:top-3 md:bottom-auto md:mb-5 md:rounded-2xl md:border md:px-4 md:py-3"
      >
        {children}
      </nav>
    </>
  );
}
