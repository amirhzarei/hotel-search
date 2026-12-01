import type { SearchField as FieldName } from "../model/search";
import { ControlSelect, type ControlOption } from "./control-select";
import { SearchField, searchFieldAttributes } from "./search-field";

export function SearchSelect({ name, label, defaultValue, error, onChange, options }: {
  name: Extract<FieldName, "rooms" | "guests">;
  label: string;
  defaultValue: string;
  error?: string;
  onChange: () => void;
  options: readonly ControlOption[];
}) {
  return (
    <SearchField name={name} label={label} error={error}>
      <ControlSelect
        {...searchFieldAttributes(name, error)}
        name={name}
        defaultValue={defaultValue}
        onChange={onChange}
        options={options}
        placeholder="انتخاب تعداد"
      />
    </SearchField>
  );
}
