"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { searchFields, validateSearch, type SearchErrors, type SearchField, type SearchInput } from "./search";
import { searchHref } from "./search-query";
import { todayInTehran } from "./stay-date";

function readForm(form: HTMLFormElement): SearchInput {
  const data = new FormData(form);
  return {
    destination: String(data.get("destination") ?? ""),
    checkIn: String(data.get("checkIn") ?? ""),
    checkOut: String(data.get("checkOut") ?? ""),
    rooms: String(data.get("rooms") ?? ""),
    guests: String(data.get("guests") ?? ""),
  };
}

export function useHotelSearchForm(initialErrors: SearchErrors) {
  const [errors, setErrors] = useState(initialErrors);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function clearError(field: SearchField) {
    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const result = validateSearch(readForm(form), todayInTehran());

    if (!result.ok) {
      setErrors(result.errors);
      const firstInvalid = searchFields.find((field) => result.errors[field]);
      requestAnimationFrame(() => {
        form.querySelector<HTMLElement>(`[id="hotel-${firstInvalid}"]`)?.focus();
      });
      return;
    }

    setErrors({});
    const href = searchHref(result.search);
    if (href !== `/${window.location.search}`) {
      startTransition(() => router.push(href, { scroll: false }));
    }
  }

  return { errors, isPending, clearError, submit };
}
