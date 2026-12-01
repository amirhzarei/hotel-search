import type { ReactNode } from "react";
import type { SearchField as FieldName } from "../model/search";
import { ControlSelect } from "./control-select";
import { SearchField, searchFieldAttributes } from "./search-field";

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
      <ControlSelect
        {...searchFieldAttributes(name, error)}
        name={name}
        defaultValue={defaultValue}
        onChange={onChange}
      >
        {children}
      </ControlSelect>
    </SearchField>
  );
}
