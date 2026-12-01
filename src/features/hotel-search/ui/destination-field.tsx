import { Combobox } from "@base-ui/react/combobox";
import { destinationIds, destinations, isDestination, matchesDestination, type DestinationId } from "../model/destinations";
import { DropdownChevron } from "./dropdown-chevron";
import { SearchField, searchFieldAttributes } from "./search-field";

function destinationLabel(id: DestinationId) {
  return destinations[id];
}

export function DestinationField({ initialValue, error, onChange }: {
  initialValue: string;
  error?: string;
  onChange: () => void;
}) {
  return (
    <SearchField name="destination" label="شهر مقصد" error={error}>
      <Combobox.Root
        name="destination"
        items={destinationIds}
        defaultValue={isDestination(initialValue) ? initialValue : null}
        itemToStringLabel={destinationLabel}
        filter={matchesDestination}
        onValueChange={onChange}
      >
        <Combobox.InputGroup className="relative">
          <Combobox.Input
            {...searchFieldAttributes("destination", error)}
            placeholder="جست‌وجوی شهر"
            className="field-control pe-12 placeholder:text-slate-600"
          />
          <Combobox.Trigger
            aria-label="فهرست شهرها"
            className="group absolute inset-y-0 end-0 grid w-11 cursor-pointer place-items-center rounded-e-xl"
          >
            <DropdownChevron />
          </Combobox.Trigger>
        </Combobox.InputGroup>
        <Combobox.Portal>
          <Combobox.Positioner sideOffset={6} collisionPadding={8} className="z-30 w-[var(--anchor-width)]">
            <Combobox.Popup className="field-menu">
              <Combobox.Empty>
                <p className="px-3 py-2 text-sm text-slate-600">شهری با این نام پیدا نشد.</p>
              </Combobox.Empty>
              <Combobox.List>
                {(id: DestinationId) => (
                  <Combobox.Item key={id} value={id} className="field-menu-item">
                    {destinationLabel(id)}
                    <Combobox.ItemIndicator aria-hidden="true">✓</Combobox.ItemIndicator>
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    </SearchField>
  );
}
