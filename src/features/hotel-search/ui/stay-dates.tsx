"use client";

import { useState } from "react";
import { checkoutBounds, lastCheckIn, type SearchErrors } from "../model/search";
import { parseIsoDate, type IsoDate } from "../model/stay-date";
import { DateField } from "./date-field";

export function StayDates({ initialCheckIn, initialCheckOut, today, errors, onChange }: {
  initialCheckIn: string;
  initialCheckOut: string;
  today: IsoDate;
  errors: SearchErrors;
  onChange: (name: "checkIn" | "checkOut") => void;
}) {
  const [checkIn, setCheckIn] = useState(() => parseIsoDate(initialCheckIn));
  const [checkOut, setCheckOut] = useState(() => parseIsoDate(initialCheckOut));
  const lastArrival = lastCheckIn(today);
  const validCheckIn = checkIn && checkIn >= today && checkIn <= lastArrival ? checkIn : undefined;
  const departure = checkoutBounds(today, validCheckIn);
  const validCheckOut = checkOut && checkOut >= departure.min && checkOut <= departure.max ? checkOut : undefined;

  function changeCheckIn(date: IsoDate) {
    setCheckIn(date);
    const nextDeparture = checkoutBounds(today, date);
    if (checkOut && (checkOut < nextDeparture.min || checkOut > nextDeparture.max)) {
      setCheckOut(undefined);
    }
    onChange("checkIn");
    onChange("checkOut");
  }

  return (
    <div className="col-span-full grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-2">
      <DateField name="checkIn" label="تاریخ ورود" value={validCheckIn} min={today} max={lastArrival} today={today} error={errors.checkIn} onChange={changeCheckIn} />
      <DateField name="checkOut" label="تاریخ خروج" value={validCheckIn ? validCheckOut : undefined} min={departure.min} max={departure.max} today={today} error={errors.checkOut} unavailable={!validCheckIn} onChange={(date) => {
        setCheckOut(date);
        onChange("checkOut");
      }} />
    </div>
  );
}
