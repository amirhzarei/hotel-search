import type { ReactNode } from "react";
import type { SearchField as FieldName } from "../model/search";

export const searchControlClassName =
  "min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-start text-sm text-slate-950 hover:border-teal-700 aria-invalid:border-rose-700 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-600 sm:text-base";

export function searchFieldAttributes(name: FieldName, error?: string) {
  const id = `hotel-${name}`;
  return {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
  };
}

export function SearchField({ name, label, error, children }: {
  name: FieldName;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  const { id } = searchFieldAttributes(name);

  return (
    <div className="min-w-0">
      <label id={`${id}-label`} htmlFor={id} className="mb-2 block text-sm font-bold text-slate-800">
        {label}
      </label>
      {children}
      {error ? <p id={`${id}-error`} className="mt-2 text-sm leading-6 text-rose-800">{error}</p> : null}
    </div>
  );
}
