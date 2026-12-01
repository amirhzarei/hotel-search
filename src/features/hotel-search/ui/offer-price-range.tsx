import { priceInputLength, type OfferOptions, type PriceErrors } from "../model/offer-options";
import { formatCount } from "./hotel-result-format";
import { searchControlClassName } from "./search-field";

const priceFields = [
  { name: "minPrice", label: "حداقل قیمت" },
  { name: "maxPrice", label: "حداکثر قیمت" },
] as const;

export function OfferPriceRange({ applied, errors, onChange }: {
  applied: OfferOptions;
  errors?: PriceErrors;
  onChange: () => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-bold text-slate-800">قیمت کل اقامت (تومان)</legend>
      <div className="grid grid-cols-2 items-start gap-2">
        {priceFields.map(({ name, label }) => {
          const error = errors?.[name];
          const id = `hotel-offer-${name}`;
          const value = applied[name];

          return (
            <div key={name} className="min-w-0">
              <label htmlFor={id} className="mb-1.5 block text-sm text-slate-700">{label}</label>
              <input
                id={id}
                name={name}
                type="text"
                inputMode="numeric"
                maxLength={priceInputLength}
                defaultValue={value === undefined ? "" : formatCount(value)}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${id}-error` : undefined}
                onChange={onChange}
                className={searchControlClassName}
              />
              {error ? <p id={`${id}-error`} role="alert" className="mt-1 text-sm leading-6 text-rose-800">{error}</p> : null}
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
