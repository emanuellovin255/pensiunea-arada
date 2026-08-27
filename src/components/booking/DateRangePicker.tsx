"use client";

import { useEffect, useState } from "react";
import { DayPicker, type DateRange } from "react-day-picker";
import { ro as roLocale } from "react-day-picker/locale";
import "react-day-picker/style.css";

/**
 * Range picker styled to the site's palette. react-day-picker ships its own
 * stylesheet for layout; every colour is overridden through classNames so the
 * calendar matches the rest of the page instead of looking bolted on.
 */
export function DateRangePicker({
  value,
  onChange,
  numberOfMonths = 1,
}: {
  value: DateRange | undefined;
  onChange: (range: DateRange | undefined) => void;
  /** Upper bound — phones always get a single month regardless. */
  numberOfMonths?: number;
}) {
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 640px)");
    const sync = () => setWide(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <DayPicker
      mode="range"
      selected={value}
      onSelect={onChange}
      locale={roLocale}
      numberOfMonths={wide ? numberOfMonths : 1}
      disabled={{ before: today }}
      startMonth={today}
      showOutsideDays
      classNames={{
        root: "rdp-root text-bone [--rdp-accent-color:var(--color-amber)] [--rdp-day-height:2.5rem] [--rdp-day-width:2.5rem]",
        months: "flex flex-col gap-8 sm:flex-row",
        month: "w-full",
        month_caption: "flex h-10 items-center justify-center",
        caption_label: "text-sm font-semibold capitalize",
        nav: "absolute inset-x-0 top-0 flex h-10 items-center justify-between",
        button_previous:
          "grid size-9 place-items-center rounded-full text-bone/60 transition-colors hover:bg-bone/10 hover:text-bone disabled:opacity-25",
        button_next:
          "grid size-9 place-items-center rounded-full text-bone/60 transition-colors hover:bg-bone/10 hover:text-bone disabled:opacity-25",
        chevron: "size-4 fill-current",
        month_grid: "w-full border-collapse",
        weekdays: "",
        weekday:
          "pb-2 text-[0.6875rem] font-medium uppercase tracking-wide text-bone/35",
        week: "",
        day: "p-0 text-center",
        day_button:
          "mx-auto grid size-10 place-items-center rounded-full text-sm tabular-nums transition-colors hover:bg-bone/12 disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:bg-transparent",
        today: "font-bold text-amber",
        selected: "text-bone",
        range_start:
          "rounded-l-full bg-amber [&_button]:bg-amber [&_button]:text-ink",
        range_end:
          "rounded-r-full bg-amber [&_button]:bg-amber [&_button]:text-ink",
        range_middle:
          "bg-amber/18 [&_button]:rounded-none [&_button]:hover:bg-amber/25",
        outside: "text-bone/20",
        disabled: "text-bone/20",
        hidden: "invisible",
        footer: "pt-4 text-xs text-bone/45",
      }}
    />
  );
}
