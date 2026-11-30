import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  CalendarBlank,
  CalendarPlus,
  Clock,
  MapPin,
  Ticket,
  X,
} from "@phosphor-icons/react";
import { websiteEvents } from "@/data/events";
import {
  eventCalendarFile,
  eventDateLabel,
  eventTimeLabel,
  splitEvents,
} from "@/data/event-model";
import type { WebsiteEvent } from "@/data/event-model";
import { thumbnailFor } from "@/data/gallery-model";
import { Button } from "@/components/ui/button";

type ListingsCopy = {
  upcomingLabel: string;
  pastLabel: string;
  emptyTitle: string;
  emptyDescription: string;
  pastEmptyTitle: string;
  pastEmptyDescription: string;
  detailsLabel: string;
  flyerLabel: string;
  registerLabel: string;
  addCalendarLabel: string;
  cancelledLabel: string;
};

export default function EventListings({ copy }: { copy: ListingsCopy }) {
  const [view, setView] = useState<"upcoming" | "past">("upcoming");
  const [now, setNow] = useState(Date.now);
  const [searchParams, setSearchParams] = useSearchParams();
  const dialog = useRef<HTMLDialogElement>(null);
  const selected = websiteEvents.find(
    (event) => event.id === searchParams.get("event"),
  );
  const events = splitEvents(websiteEvents, now)[view];

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (!selected) {
      element.close();
      return;
    }
    if (!element.open) element.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [selected]);

  function openEvent(event: WebsiteEvent) {
    const next = new URLSearchParams(searchParams);
    next.set("event", event.id);
    setSearchParams(next, { preventScrollReset: true });
  }

  function closeEvent() {
    const next = new URLSearchParams(searchParams);
    next.delete("event");
    setSearchParams(next, { replace: true, preventScrollReset: true });
  }

  function downloadCalendar(event: WebsiteEvent) {
    const url = URL.createObjectURL(
      new Blob([eventCalendarFile(event)], {
        type: "text/calendar;charset=utf-8",
      }),
    );
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${event.id}.ics`;
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <>
      <div
        className="flex gap-6 border-b border-border mb-2"
        role="group"
        aria-label="Event dates"
      >
        {(["upcoming", "past"] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            aria-pressed={view === mode}
            onClick={() => setView(mode)}
            className={`min-h-12 border-b-2 px-1 py-3 text-sm font-sans transition-colors ${view === mode ? "border-primary text-primary font-medium" : "border-transparent text-muted-foreground hover:text-foreground"}`}
          >
            {mode === "upcoming" ? copy.upcomingLabel : copy.pastLabel}
          </button>
        ))}
      </div>

      {events.length === 0 ? (
        <div className="py-14 text-center" role="status">
          <CalendarBlank
            size={32}
            weight="duotone"
            className="text-primary/60 mx-auto mb-4"
            aria-hidden="true"
          />
          <h3 className="font-heading text-2xl text-foreground mb-3">
            {view === "upcoming" ? copy.emptyTitle : copy.pastEmptyTitle}
          </h3>
          <p className="text-sm text-muted-foreground font-sans max-w-xl mx-auto">
            {view === "upcoming"
              ? copy.emptyDescription
              : copy.pastEmptyDescription}
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {events.map((event) => (
            <li key={event.id}>
              <article className="grid grid-cols-[3.5rem_minmax(0,1fr)] sm:grid-cols-[5rem_minmax(0,1fr)] gap-4 sm:gap-6 py-7">
                <time
                  dateTime={event.start}
                  className="text-center font-sans border-t-2 border-primary pt-2 self-start"
                >
                  <span className="block text-xs uppercase text-primary">
                    {event.startDate.toFormat("LLL")}
                  </span>
                  <span className="block text-3xl leading-tight text-foreground">
                    {event.startDate.day}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {event.startDate.year}
                  </span>
                </time>
                <div className="min-w-0 flex flex-col sm:flex-row gap-5 sm:gap-6">
                  <div className="min-w-0 flex-1">
                    {event.cancelled && (
                      <p className="text-xs uppercase text-destructive font-sans mb-2">
                        {copy.cancelledLabel}
                      </p>
                    )}
                    <h3 className="font-heading text-2xl text-foreground leading-snug mb-3">
                      <button
                        type="button"
                        onClick={() => openEvent(event)}
                        className="text-left hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        {event.title}
                      </button>
                    </h3>
                    <p className="text-sm font-sans text-muted-foreground flex items-start gap-2 mb-2">
                      <Clock
                        size={17}
                        className="shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      {eventTimeLabel(event)}
                    </p>
                    <p className="text-sm font-sans text-muted-foreground flex items-start gap-2 mb-2">
                      <MapPin
                        size={17}
                        className="shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      {event.location}
                    </p>
                    {event.admission && (
                      <p className="text-sm font-sans text-muted-foreground flex items-start gap-2 mb-2">
                        <Ticket
                          size={17}
                          className="shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        {event.admission}
                      </p>
                    )}
                    {event.description && (
                      <p className="text-sm font-sans text-muted-foreground leading-relaxed mt-4 line-clamp-2">
                        {event.description}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => openEvent(event)}
                      className="inline-flex items-center gap-2 text-sm text-primary font-sans mt-4 py-1 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      aria-label={`${copy.detailsLabel}: ${event.title}`}
                    >
                      {copy.detailsLabel}
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                  {event.flyer && (
                    <button
                      type="button"
                      onClick={() => openEvent(event)}
                      className="self-start w-32 sm:w-36 aspect-[17/22] bg-muted border border-border shrink-0 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      aria-label={`${copy.flyerLabel}: ${event.title}`}
                    >
                      <img
                        src={thumbnailFor(event.flyer)}
                        alt={event.flyerAlt || `Flyer for ${event.title}`}
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    </button>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialog}
        aria-labelledby="event-details-title"
        onCancel={(event) => {
          event.preventDefault();
          closeEvent();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeEvent();
        }}
        className="event-details-dialog fixed inset-0 m-auto p-0 border border-border rounded-sm bg-white text-foreground shadow-xl w-[calc(100%_-_2rem)] max-w-3xl max-h-[calc(100dvh_-_2rem)] overflow-y-auto"
      >
        {selected && (
          <div className="p-5 sm:p-8 relative">
            <button
              type="button"
              onClick={closeEvent}
              aria-label="Close event details"
              className="absolute right-3 top-3 w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X size={22} />
            </button>
            {selected.cancelled && (
              <p className="text-xs uppercase text-destructive font-sans mb-3">
                {copy.cancelledLabel}
              </p>
            )}
            <h2
              id="event-details-title"
              className="font-heading text-2xl sm:text-3xl leading-tight mb-5 pr-12"
            >
              {selected.title}
            </h2>
            <div className="text-sm font-sans text-muted-foreground space-y-3 mb-6">
              <p className="flex items-start gap-2">
                <CalendarBlank
                  size={18}
                  className="shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                {eventDateLabel(selected)}
              </p>
              <p className="flex items-start gap-2">
                <Clock
                  size={18}
                  className="shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                {eventTimeLabel(selected)}
              </p>
              <p className="flex items-start gap-2">
                <MapPin
                  size={18}
                  className="shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                {selected.location}
              </p>
              {selected.admission && (
                <p className="flex items-start gap-2">
                  <Ticket
                    size={18}
                    className="shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  {selected.admission}
                </p>
              )}
            </div>
            {selected.description && (
              <p className="text-base text-muted-foreground font-sans leading-relaxed whitespace-pre-line mb-6">
                {selected.description}
              </p>
            )}
            {!selected.cancelled && (
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                {selected.registrationUrl && (
                  <Button
                    asChild
                    className="bg-primary text-white hover:bg-primary/90 rounded-sm font-sans"
                  >
                    <a
                      href={selected.registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {copy.registerLabel}
                      <ArrowRight size={16} />
                    </a>
                  </Button>
                )}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => downloadCalendar(selected)}
                  className="rounded-sm font-sans border-primary text-primary hover:bg-primary hover:text-white"
                >
                  <CalendarPlus size={17} />
                  {copy.addCalendarLabel}
                </Button>
              </div>
            )}
            {selected.flyer && (
              <a
                href={selected.flyer}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy.flyerLabel}: ${selected.title}`}
              >
                <img
                  src={selected.flyer}
                  alt={selected.flyerAlt || `Flyer for ${selected.title}`}
                  className="w-full h-auto object-contain bg-muted"
                />
              </a>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
