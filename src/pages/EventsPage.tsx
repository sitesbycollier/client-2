import PageHero from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { airtableEventsUrl, eventsSignupPath } from "@/data/externalLinks";
import { eventsContent as content } from "@/data/.cms-content";
import {
  BookOpen,
  CalendarBlank,
  EnvelopeSimple,
  Handshake,
  Heart,
  MusicNote,
  Users,
} from "@phosphor-icons/react";
import { Link } from "react-router-dom";

const pillarIcons: Record<string, typeof Heart> = {
  Heart,
  MusicNote,
  BookOpen,
  Users,
  Handshake,
};

export default function EventsPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        description={content.hero.description}
        backgroundImage={content.hero.backgroundImage}
      />

      <section className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-primary mb-3 font-sans">
              {content.calendar.eyebrow}
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight">
              {content.calendar.title}
            </h2>
          </div>
          <Link to={eventsSignupPath}>
            <Button
              variant="outline"
              className="rounded-sm font-sans border-primary text-primary hover:bg-primary hover:text-white transition-colors flex items-center gap-2"
            >
              <EnvelopeSimple size={16} weight="duotone" />
              {content.calendar.signupLabel}
            </Button>
          </Link>
        </div>

        {airtableEventsUrl ? (
          <div className="border border-border bg-white shadow-sm overflow-hidden">
            <iframe
              title={content.calendar.iframeTitle}
              src={airtableEventsUrl}
              className="w-full min-h-[760px]"
              frameBorder="0"
              loading="lazy"
            />
          </div>
        ) : (
          <div className="border border-border bg-muted p-8 text-center">
            <h3 className="font-heading text-2xl text-foreground mb-3">
              {content.calendar.fallbackTitle}
            </h3>
            <p className="text-sm text-muted-foreground font-sans max-w-xl mx-auto">
              {content.calendar.fallbackDescription}
            </p>
          </div>
        )}
      </section>

      <section className="bg-muted border-y border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
            <div>
              <p className="text-xs uppercase tracking-widest text-primary mb-3 font-sans">
                {content.dances.eyebrow}
              </p>
              <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-5">
                {content.dances.title}
              </h2>
              <p className="text-base text-muted-foreground font-sans mb-6 leading-relaxed">
                {content.dances.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {content.dances.schedule.map(({ day, time }) => (
                  <div
                    key={day}
                    className="bg-white border border-border p-4 flex flex-col gap-1"
                  >
                    <CalendarBlank
                      size={18}
                      weight="duotone"
                      className="text-primary mb-1"
                    />
                    <p className="text-xs uppercase tracking-widest text-muted-foreground font-sans">
                      {day}
                    </p>
                    <p className="font-heading text-base text-foreground">
                      {time}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground font-sans">
                {content.dances.admission}
              </p>
            </div>
            <div className="border border-border p-3 bg-white shadow-sm">
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={content.dances.image.src}
                  alt={content.dances.image.alt || ""}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">
          <div>
            <p className="text-xs uppercase tracking-widest text-primary mb-3 font-sans">
              {content.programs.eyebrow}
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight">
              {content.programs.title}
            </h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed font-sans max-w-xl">
            {content.programs.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
          {content.programs.pillars.map(({ icon, title, body }) => {
            const Icon = pillarIcons[icon] || Heart;
            return (
              <div
                key={title}
                className="border border-border bg-white p-5 hover:border-primary transition-colors duration-200"
              >
                <div className="w-10 h-10 flex items-center justify-center bg-primary/10 text-primary mb-4">
                  <Icon size={20} weight="duotone" />
                </div>
                <h3 className="font-heading text-lg text-foreground mb-2">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                  {body}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
