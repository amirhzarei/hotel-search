"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { formatStayDate, type IsoDate } from "../model/stay-date";
import { loadCalendar, preloadCalendar } from "./calendar-loader";
import { SearchField, searchFieldAttributes } from "./search-field";

const StayCalendar = dynamic(loadCalendar, {
  ssr: false,
  loading: () => <p role="status" className="grid min-h-64 place-items-center text-slate-700">در حال باز کردن تقویم…</p>,
});

export function DateField({ name, label, value, min, max, today, error, unavailable, onChange }: {
  name: "checkIn" | "checkOut";
  label: string;
  value?: IsoDate;
  min: IsoDate;
  max: IsoDate;
  today: IsoDate;
  error?: string;
  unavailable?: boolean;
  onChange: (date: IsoDate) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const attributes = searchFieldAttributes(name, error);
  const valueId = `${attributes.id}-value`;
  const dialogId = `${attributes.id}-dialog`;

  function open() {
    dialog.current?.showModal();
    setIsOpen(true);
  }

  return (
    <SearchField name={name} label={label} error={error}>
      <input type="hidden" name={name} value={value ?? ""} />
      <button
        {...attributes}
        type="button"
        className="field-control flex items-center justify-between gap-2"
        aria-haspopup="dialog"
        aria-controls={dialogId}
        aria-expanded={isOpen}
        aria-labelledby={`${attributes.id}-label ${valueId}`}
        onClick={open}
        onPointerEnter={unavailable ? undefined : preloadCalendar}
        disabled={unavailable}
      >
        <span id={valueId} className={value ? "min-w-0" : "min-w-0 text-slate-600"}>
          {value ? formatStayDate(value) : unavailable ? "ابتدا تاریخ ورود" : "انتخاب تاریخ"}
        </span>
        <span aria-hidden="true" className="field-chevron -translate-y-0.5" />
      </button>
      <dialog
        id={dialogId}
        ref={dialog}
        aria-labelledby={`${dialogId}-title`}
        className="fixed inset-0 m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1rem)] max-w-sm overflow-y-auto rounded-2xl bg-white p-3 text-slate-950 shadow-2xl backdrop:bg-slate-950/60 sm:p-5"
        onClose={(event) => {
          if (!event.currentTarget.open) setIsOpen(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") event.stopPropagation();
        }}
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 id={`${dialogId}-title`} className="font-bold">{label}</h2>
          <button type="button" className="min-h-11 rounded-lg px-3 text-sm text-teal-800 hover:bg-teal-50" onClick={() => dialog.current?.close()}>
            بستن
          </button>
        </div>
        {isOpen ? (
          <StayCalendar value={value} min={min} max={max} today={today} onSelect={(date) => {
            onChange(date);
            dialog.current?.close();
          }} />
        ) : null}
      </dialog>
    </SearchField>
  );
}
