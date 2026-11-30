import type { ReactNode } from "react";
import type { SearchField as FieldName } from "../model/search";
import { SearchField, searchControlClassName, searchFieldAttributes } from "./search-field";

export function SearchSelect({ name, label, defaultValue, error, onChange, children }: {
  name: Extract<FieldName, "destination" | "rooms" | "guests">;
  label: string;
  defaultValue: string;
  error?: string;
  onChange: () => void;
  children: ReactNode;
}) {
  return (
    <SearchField name={name} label={label} error={error}>
      <select
        {...searchFieldAttributes(name, error)}
        className={`${searchControlClassName} cursor-pointer`}
        name={name}
        defaultValue={defaultValue}
        onChange={onChange}
      >
        {children}
      </select>
    </SearchField>
  );
}
