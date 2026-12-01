"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useSearchNavigation } from "../model/search-navigation";

export function ResultsHeading({ searchHref, children }: { searchHref: string; children: ReactNode }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const navigation = useSearchNavigation();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (!navigation?.consumeFocus(searchHref)) return;
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "start" });
    });

    return () => cancelAnimationFrame(frame);
  }, [navigation, searchHref]);

  return (
    <h2 ref={heading} id="hotel-results-heading" tabIndex={-1} className="scroll-mt-24 text-2xl font-bold sm:text-3xl">
      {children}
    </h2>
  );
}
