"use client";

import { DayPicker } from "@daypicker/persian";
import { MonthsDropdown, type DropdownProps } from "@daypicker/react";
import "@daypicker/react/style.css";
import { fromCalendarDate, toCalendarDate, type IsoDate } from "../model/stay-date";
import styles from "./stay-calendar.module.css";

function AvailableMonths({ options, ...props }: DropdownProps) {
  return <MonthsDropdown {...props} options={options?.filter(({ disabled }) => !disabled)} />;
}

export function StayCalendar({ value, min, max, today, onSelect }: {
  value?: IsoDate;
  min: IsoDate;
  max: IsoDate;
  today: IsoDate;
  onSelect: (date: IsoDate) => void;
}) {
  const firstDay = toCalendarDate(min);
  const lastDay = toCalendarDate(max);
  const selected = value ? toCalendarDate(value) : undefined;

  return (
    <DayPicker
      className={styles.calendar}
      dir="rtl"
      timeZone="UTC"
      mode="single"
      required
      autoFocus
      captionLayout="dropdown"
      navLayout="after"
      components={{ MonthsDropdown: AvailableMonths }}
      labels={{
        labelMonthDropdown: () => "انتخاب ماه",
        labelYearDropdown: () => "انتخاب سال",
      }}
      selected={selected}
      defaultMonth={selected ?? firstDay}
      today={toCalendarDate(today)}
      startMonth={firstDay}
      endMonth={lastDay}
      disabled={{ before: firstDay, after: lastDay }}
      onSelect={(date) => onSelect(fromCalendarDate(date))}
    />
  );
}
