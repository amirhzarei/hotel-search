import { Range, Root, Thumb, Track } from "@radix-ui/react-slider";
import { useState } from "react";
import type { OfferOptions } from "../model/offer-options";
import { createPriceScale } from "../model/price-scale";
import { formatCount } from "./hotel-result-format";

const thumbClassName =
  "block size-6 cursor-grab rounded-full border-2 border-teal-700 bg-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 active:cursor-grabbing";

function priceParameter(price: number, boundary: number, applied?: number) {
  return price === boundary && applied !== price ? "" : price;
}

export function OfferPriceRange({ applied, offerPrices }: {
  applied: OfferOptions;
  offerPrices: readonly number[];
}) {
  const [scale] = useState(() => createPriceScale(offerPrices, applied));
  const last = scale.length - 1;
  const [range, setRange] = useState(() => [
    applied.minPrice === undefined ? 0 : scale.indexOf(applied.minPrice),
    applied.maxPrice === undefined ? last : scale.indexOf(applied.maxPrice),
  ]);
  const lower = scale[range[0]];
  const upper = scale[range[1]];

  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-bold text-slate-800">قیمت کل اقامت (تومان)</legend>
      <input type="hidden" name="minPrice" value={priceParameter(lower, scale[0], applied.minPrice)} />
      <input type="hidden" name="maxPrice" value={priceParameter(upper, scale[last], applied.maxPrice)} />
      <div aria-hidden="true" className="grid grid-cols-2 gap-2">
        <div className="field-control flex flex-col justify-center py-1">
          <span className="text-xs text-slate-600">حداقل</span>
          <span className="tabular-nums">{formatCount(lower)}</span>
        </div>
        <div className="field-control flex flex-col justify-center py-1">
          <span className="text-xs text-slate-600">حداکثر</span>
          <span className="tabular-nums">{formatCount(upper)}</span>
        </div>
      </div>
      <Root
        dir="rtl"
        min={0}
        max={last}
        value={range}
        onValueChange={setRange}
        className="relative flex min-h-11 w-full touch-none select-none items-center"
      >
        <Track className="relative h-1.5 grow overflow-hidden rounded-full bg-slate-200">
          <Range className="absolute h-full rounded-full bg-teal-700" />
        </Track>
        <Thumb
          aria-label="حداقل قیمت"
          aria-valuemin={scale[0]}
          aria-valuemax={upper}
          aria-valuenow={lower}
          aria-valuetext={`${formatCount(lower)} تومان`}
          className={thumbClassName}
        />
        <Thumb
          aria-label="حداکثر قیمت"
          aria-valuemin={lower}
          aria-valuemax={scale[last]}
          aria-valuenow={upper}
          aria-valuetext={`${formatCount(upper)} تومان`}
          className={thumbClassName}
        />
      </Root>
    </fieldset>
  );
}
