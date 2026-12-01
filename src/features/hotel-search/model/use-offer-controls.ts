"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { parseOfferOptions, type OfferOptions, type PriceErrors } from "./offer-options";
import type { HotelSearch } from "./search";
import { searchHref } from "./search-query";

export function useOfferControls(search: HotelSearch, applied: OfferOptions) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [invalid, setInvalid] = useState<{ href: string; errors: PriceErrors }>();
  const appliedHref = searchHref(search, applied);
  const errors = invalid?.href === appliedHref ? invalid.errors : undefined;

  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const result = parseOfferOptions({
      minPrice: String(data.get("minPrice") ?? ""),
      maxPrice: String(data.get("maxPrice") ?? ""),
      sort: String(data.get("sort") ?? ""),
      stars: data.getAll("stars").map(String),
    });

    const firstInvalid = result.errors.minPrice ? "minPrice" : result.errors.maxPrice ? "maxPrice" : undefined;
    if (firstInvalid) {
      setInvalid({ href: appliedHref, errors: result.errors });
      form.querySelector<HTMLInputElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setInvalid(undefined);
    const href = searchHref(search, result.options);
    if (href !== `/${window.location.search}`) {
      startTransition(() => router.push(href, { scroll: false }));
    }
  }

  function clearPriceError() {
    if (errors) setInvalid(undefined);
  }

  return { appliedHref, errors, isPending, apply, clearPriceError };
}
