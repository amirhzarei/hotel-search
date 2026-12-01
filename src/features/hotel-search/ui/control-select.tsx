import { Select } from "@base-ui/react/select";
import { DropdownChevron } from "./dropdown-chevron";

export type ControlOption = { value: string; label: string };

export function ControlSelect({ name, defaultValue, options, placeholder, onChange, ...attributes }: {
  id: string;
  name: string;
  defaultValue: string;
  options: readonly ControlOption[];
  placeholder?: string;
  onChange?: () => void;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
}) {
  return (
    <Select.Root name={name} defaultValue={defaultValue || null} items={options} onValueChange={onChange}>
      <Select.Trigger {...attributes} className="field-control group flex cursor-pointer items-center justify-between gap-2">
        <Select.Value placeholder={placeholder} className="min-w-0 data-[placeholder]:text-slate-600" />
        <DropdownChevron />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner alignItemWithTrigger={false} sideOffset={6} collisionPadding={8} className="z-30 w-[var(--anchor-width)]">
          <Select.Popup className="field-menu">
            <Select.List>
              {options.map(({ value, label }) => (
                <Select.Item key={value} value={value} className="field-menu-item">
                  <Select.ItemText>{label}</Select.ItemText>
                  <Select.ItemIndicator aria-hidden="true">✓</Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}
