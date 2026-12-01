const weekDays = Array.from({ length: 7 }, (_, index) => index);
const monthDays = Array.from({ length: 35 }, (_, index) => index);

export function CalendarLoading() {
  return (
    <div role="status" className="mx-auto w-full max-w-[19.25rem]">
      <span className="sr-only">در حال بارگذاری تقویم</span>
      <div aria-hidden="true" className="motion-safe:animate-pulse">
        <div className="mb-1 flex h-11 items-center gap-2">
          <div className="loading-shape h-9 w-18" />
          <div className="loading-shape h-9 w-14" />
          <div className="loading-shape ms-auto h-8 w-16 bg-slate-100" />
        </div>
        <div className="grid h-7 grid-cols-7 place-items-center">
          {weekDays.map((day) => <div key={day} className="loading-shape h-2 w-3" />)}
        </div>
        <div className="grid grid-cols-7 auto-rows-[2.75rem] place-items-center">
          {monthDays.map((day) => <div key={day} className="loading-shape size-6 rounded-full bg-slate-100" />)}
        </div>
      </div>
    </div>
  );
}
