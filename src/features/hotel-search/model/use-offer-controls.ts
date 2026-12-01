"use client";

import { useRouter } from "next/navigation";
import { useTransition, type FormEvent } from "react";
import { parseOfferOptions } from "./offer-options";
import type { HotelSearch } from "./search";
import { searchHref } from "./search-query";

export function useOfferControls(search: HotelSearch, onApply: () => void) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPending) return;

    const data = new FormData(event.currentTarget);
    const options = parseOfferOptions({
      minPrice: String(data.get("minPrice") ?? ""),
      maxPrice: String(data.get("maxPrice") ?? ""),
      sort: String(data.get("sort") ?? ""),
      stars: data.getAll("stars").map(String),
    });

    const href = searchHref(search, options);
    if (href === `/${window.location.search}`) {
      onApply();
      return;
    }

    startTransition(() => {
      router.push(href, { scroll: false });
      onApply();
    });
  }

  return { isPending, apply };
}
