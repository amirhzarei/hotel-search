"use client";

import { createContext, useContext, useMemo, useRef, type ReactNode } from "react";

type SearchNavigationState = {
  requestFocus: (href: string) => void;
  consumeFocus: (href: string) => boolean;
};

const SearchNavigationContext = createContext<SearchNavigationState | null>(null);

export function SearchNavigation({ children }: { children: ReactNode }) {
  const pendingSearchRef = useRef<string | null>(null);
  const navigation = useMemo<SearchNavigationState>(() => ({
    requestFocus(href) {
      pendingSearchRef.current = href;
    },
    consumeFocus(href) {
      if (pendingSearchRef.current !== href) return false;
      pendingSearchRef.current = null;
      return true;
    },
  }), []);
  return <SearchNavigationContext value={navigation}>{children}</SearchNavigationContext>;
}

export function useSearchNavigation() {
  return useContext(SearchNavigationContext);
}
