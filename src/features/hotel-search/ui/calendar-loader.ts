let calendarModule: ReturnType<typeof importCalendar> | undefined;

function importCalendar() {
  return import("./stay-calendar").then((module) => module.StayCalendar);
}

export function loadCalendar() {
  return calendarModule ??= importCalendar().catch((error: unknown) => {
    calendarModule = undefined;
    throw error;
  });
}

export function preloadCalendar() {
  void loadCalendar().catch(() => undefined);
}
