export type Slot = { instant: number; time: string };
export type Day = { label: string; date: string; slots: Slot[] };

// The server owns availability. Only the visitor's calendar formatting belongs here.
export function visitorDays(instants: number[], timeZone: string): Day[] {
  const dayFormat = new Intl.DateTimeFormat("en-GB", {
    timeZone, weekday: "short", day: "numeric", month: "short",
  });
  const dateFormat = new Intl.DateTimeFormat("en-GB", { timeZone, dateStyle: "long" });
  const clock = new Intl.DateTimeFormat("en-GB", {
    timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  });
  const days: Day[] = [];
  for (const instant of instants) {
    const date = dateFormat.format(instant);
    if (days.at(-1)?.date !== date) {
      days.push({ label: dayFormat.format(instant), date, slots: [] });
    }
    days.at(-1)!.slots.push({ instant, time: clock.format(instant) });
  }
  return days;
}
