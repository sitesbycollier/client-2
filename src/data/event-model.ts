import { DateTime } from "luxon";
import { createEvent } from "ics";

export const eventTimeZone = "America/Chicago";

export type EventContent = {
  title: string;
  start: string;
  end?: string;
  allDay?: boolean;
  location: string;
  description?: string;
  admission?: string;
  flyer?: string;
  flyerAlt?: string;
  registrationUrl?: string;
  published?: boolean;
  cancelled?: boolean;
};

export type WebsiteEvent = EventContent & {
  id: string;
  startDate: DateTime;
  endDate: DateTime | null;
  expiresAt: number;
};

export function buildEvents(files: Record<string, unknown>): WebsiteEvent[] {
  return Object.entries(files)
    .map(([path, value]) => {
      const event = value as EventContent;
      const startDate = DateTime.fromISO(event.start, {
        zone: eventTimeZone,
        locale: "en-US",
      });
      const endDate = event.end
        ? DateTime.fromISO(event.end, { zone: eventTimeZone, locale: "en-US" })
        : null;
      const expiresAt =
        event.allDay || !endDate
          ? (endDate ?? startDate).endOf("day").toMillis()
          : endDate.toMillis();
      return {
        ...event,
        id: path
          .split("/")
          .pop()!
          .replace(/\.json$/, ""),
        startDate,
        endDate,
        expiresAt,
      };
    })
    .filter(
      (event) =>
        event.published !== false &&
        event.startDate.isValid &&
        event.title?.trim(),
    )
    .sort(
      (a, b) =>
        a.startDate.toMillis() - b.startDate.toMillis() ||
        a.id.localeCompare(b.id),
    );
}

export function splitEvents(events: WebsiteEvent[], now = Date.now()) {
  return {
    upcoming: events.filter((event) => event.expiresAt >= now),
    past: events.filter((event) => event.expiresAt < now).reverse(),
  };
}

export function eventDateLabel(event: WebsiteEvent) {
  const start = event.startDate.toFormat("cccc, LLLL d, yyyy");
  if (event.endDate && !event.endDate.hasSame(event.startDate, "day"))
    return `${start} - ${event.endDate.toFormat("cccc, LLLL d, yyyy")}`;
  return start;
}

export function eventTimeLabel(event: WebsiteEvent) {
  if (event.allDay) return "All day";
  const start = event.startDate.toFormat("h:mm a");
  const end = event.endDate ? ` - ${event.endDate.toFormat("h:mm a")}` : "";
  return `${start}${end} Central`;
}

export function eventCalendarFile(event: WebsiteEvent): string {
  const allDay = event.allDay === true;
  const start = allDay
    ? event.startDate.startOf("day")
    : event.startDate.toUTC();
  const end = allDay
    ? (event.endDate ?? event.startDate).plus({ days: 1 }).startOf("day")
    : event.endDate?.toUTC();
  const { error, value } = createEvent({
    uid: `${event.id}@aim-hotsprings.org`,
    title: event.title,
    location: event.location,
    description: [event.description, event.admission, event.registrationUrl]
      .filter(Boolean)
      .join("\n\n"),
    url: `https://aim-hotsprings.org/events?event=${encodeURIComponent(event.id)}`,
    start: allDay
      ? [start.year, start.month, start.day]
      : [start.year, start.month, start.day, start.hour, start.minute],
    startInputType: "utc",
    startOutputType: "utc",
    ...(end
      ? {
          end: allDay
            ? ([end.year, end.month, end.day] as [number, number, number])
            : ([end.year, end.month, end.day, end.hour, end.minute] as [
                number,
                number,
                number,
                number,
                number,
              ]),
          endInputType: "utc" as const,
          endOutputType: "utc" as const,
        }
      : { duration: { minutes: 0 } }),
    status: event.cancelled ? "CANCELLED" : "CONFIRMED",
    productId: "Art in Motion / AIM Events",
  });
  if (error || !value)
    throw error ?? new Error("Could not create calendar file");
  return value;
}
