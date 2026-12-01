import type { ReactNode } from "react";
import type { SearchField as FieldName } from "../model/search";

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
