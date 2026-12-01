"use client";

import { destinations, isDestination } from "../model/destinations";
import { maxGuests, maxRooms, type SearchErrors, type SearchInput } from "../model/search";
import type { IsoDate } from "../model/stay-date";
import { useHotelSearchForm } from "../model/use-hotel-search-form";
import { SearchSelect } from "./search-select";
import { StayDates } from "./stay-dates";

const numberFormat = new Intl.NumberFormat("fa-IR");
const roomCounts = Array.from({ length: maxRooms }, (_, index) => String(index + 1));
const guestCounts = Array.from({ length: maxGuests }, (_, index) => String(index + 1));
const destinationOptions = Object.entries(destinations);

function countOptions(counts: string[]) {
  return counts.map((count) => (
    <option value={count} key={count}>{numberFormat.format(Number(count))}</option>
  ));
}

const roomOptions = countOptions(roomCounts);
const guestOptions = countOptions(guestCounts);

export function HotelSearchForm({ initial, initialErrors, today }: {
  initial: SearchInput;
  initialErrors: SearchErrors;
  today: IsoDate;
}) {
  const { errors, isPending, clearError, submit } = useHotelSearchForm(initialErrors);

  return (
    <form
      method="get"
      action="/"
      autoComplete="off"
      onSubmit={submit}
      aria-labelledby="hotel-search-heading"
      aria-busy={isPending}
      className="rounded-3xl border border-slate-200 bg-white p-4 shadow-lg shadow-slate-950/5 sm:p-6 lg:p-8"
    >
      <div className="grid items-start gap-4 grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_repeat(2,minmax(0,1.2fr))_repeat(2,minmax(0,0.7fr))]">
        <div className="col-span-full lg:col-span-1">
          <SearchSelect name="destination" label="شهر مقصد"
            defaultValue={isDestination(initial.destination) ? initial.destination : ""}
            error={errors.destination} onChange={() => clearError("destination")}>
            <option value="" disabled>انتخاب شهر</option>
            {destinationOptions.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </SearchSelect>
        </div>
        <StayDates initialCheckIn={initial.checkIn} initialCheckOut={initial.checkOut} today={today} errors={errors} onChange={clearError} />
        <SearchSelect name="rooms" label="تعداد اتاق"
          defaultValue={roomCounts.includes(initial.rooms) ? initial.rooms : ""}
          error={errors.rooms} onChange={() => { clearError("rooms"); clearError("guests"); }}>
          <option value="" disabled>انتخاب تعداد</option>
          {roomOptions}
        </SearchSelect>
        <SearchSelect name="guests" label="تعداد مسافران"
          defaultValue={guestCounts.includes(initial.guests) ? initial.guests : ""}
          error={errors.guests} onChange={() => clearError("guests")}>
          <option value="" disabled>انتخاب تعداد</option>
          {guestOptions}
        </SearchSelect>
      </div>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p id="hotel-search-status" aria-live="polite" className="text-sm leading-6 text-slate-600">
          {Object.keys(errors).length ? "برای ادامه، موارد مشخص‌شده را اصلاح کنید." : "قیمت و موجودی بر اساس تاریخ و تعداد مسافران محاسبه می‌شود."}
        </p>
        <button type="submit" disabled={isPending} aria-describedby="hotel-search-status"
          className="min-h-12 shrink-0 rounded-xl bg-teal-700 px-8 py-3 font-bold text-white transition-colors hover:bg-teal-800 disabled:cursor-wait disabled:bg-teal-800">
          {isPending ? "در حال جست‌وجو…" : "جست‌وجوی هتل"}
        </button>
      </div>
    </form>
  );
}
