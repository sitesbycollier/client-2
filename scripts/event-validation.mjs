import { DateTime } from "luxon";

export function validateEventDates(event, label) {
  function parse(value, name) {
    if (
      typeof value !== "string" ||
      !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2})?$/.test(value)
    )
      throw new Error(`${label}.${name}: choose a valid date and time`);
    if (!event.allDay && !value.includes("T"))
      throw new Error(`${label}.${name}: choose a start or end time`);
    const date = DateTime.fromISO(value, { zone: "America/Chicago" });
    const format = value.includes("T") ? "yyyy-MM-dd'T'HH:mm" : "yyyy-MM-dd";
    if (!date.isValid || (!event.allDay && date.toFormat(format) !== value))
      throw new Error(
        `${label}.${name}: invalid Central time (check the date and daylight saving time)`,
      );
    return date;
  }
  const start = parse(event.start, "start");
  if (event.end) {
    const end = parse(event.end, "end");
    if (event.allDay ? end.startOf("day") < start.startOf("day") : end <= start)
      throw new Error(`${label}.end: the event must end after it starts`);
  }
}
