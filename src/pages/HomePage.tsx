import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { donateUrl } from "@/data/externalLinks";
import { homeContent as content } from "@/data/.cms-content";
import {
  ArrowRight,
  Users,
  Heart,
  BookOpen,
  Handshake,
  MusicNote,
  CalendarBlank,
  MapPin,
} from "@phosphor-icons/react";

const pillarIcons: Record<string, typeof Heart> = {
  wellness: Heart,
  arts: MusicNote,
  education: BookOpen,
  community: Users,
  partnerships: Handshake,
};

export default function HomePage() {
  return (
    <section className="bg-white">
      {/* ── MAIN HERO ── */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-[hsl(212,65%,22%)] text-white min-h-[85vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.07]"
          style={{
            backgroundImage: `url('${content.hero.backgroundImage}')`,
          }}
          aria-hidden="true"
        />
        {/* Subtle diagonal accent */}
        <div
          className="absolute bottom-0 right-0 w-1/2 h-full bg-gradient-to-tl from-primary/20 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-24 md:py-32 w-full">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-7">
              <MapPin size={13} weight="duotone" className="text-accent" />
              <p className="text-xs uppercase tracking-widest text-white/50 font-sans">
                {content.hero.location}
              </p>
            </div>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-7 text-white">
              {content.hero.heading.firstLine}
              <br />
              <em className="text-accent/90 not-italic">
                {content.hero.heading.highlight}
              </em>{" "}
              {content.hero.heading.ending}
            </h1>
            <p className="text-lg md:text-xl text-white/75 max-w-xl leading-relaxed mb-3 font-sans">
              {content.hero.description}
            </p>
            <p className="text-sm text-white/50 font-sans mb-10 uppercase tracking-widest">
              {content.hero.region}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to={content.hero.primaryLink.url}>
                <Button
                  size="lg"
                  className="bg-white text-foreground hover:bg-white/90 rounded-none font-sans font-medium tracking-wide flex items-center gap-2 px-8 py-6 text-base shadow-lg"
                >
                  {content.hero.primaryLink.label}{" "}
                  <ArrowRight size={16} weight="bold" />
                </Button>
              </Link>
              <Link to={content.hero.campaignLink.url}>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white rounded-none font-sans tracking-wide px-8 py-6 text-base"
                >
                  {content.hero.campaignLink.label}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── PILLARS STRIP ── */}
      <div className="bg-primary text-white overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
          <div className="flex items-stretch divide-x divide-white/20 min-w-max md:min-w-0 w-full">
            {(content.pillars ?? []).map(({ icon, label }) => {
              const Icon = pillarIcons[icon] ?? Heart;
              return (
                <div
                  key={label}
                  className="flex items-center gap-2.5 py-4 px-5 md:px-6 flex-1 justify-center"
                >
                  <Icon
                    size={15}
                    weight="duotone"
                    className="text-white/60 shrink-0"
                  />
                  <span className="text-xs font-sans text-white/75 tracking-wide whitespace-nowrap">
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── WHAT IS AIM ── */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-24 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs uppercase tracking-widest text-primary mb-4 font-sans">
              {content.about.eyebrow}
            </p>
            <h2 className="font-heading text-4xl md:text-5xl leading-tight text-foreground mb-6">
              {content.about.title}
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-5 font-sans">
              {content.about.introduction.beforeEmphasis}{" "}
              <em>{content.about.introduction.emphasis}</em>{" "}
              {content.about.introduction.afterEmphasis}
            </p>
            <p className="text-base text-muted-foreground leading-relaxed mb-8 font-sans">
              {content.about.belief}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to={content.about.missionLink.url}>
                <Button
                  variant="outline"
                  className="rounded-none font-sans tracking-wide border-primary text-primary hover:bg-primary hover:text-white transition-colors flex items-center gap-2"
                >
                  {content.about.missionLink.label}{" "}
                  <ArrowRight size={14} weight="bold" />
                </Button>
              </Link>
              <Link to={content.about.eventsLink.url}>
                <Button
                  variant="ghost"
                  className="rounded-none font-sans tracking-wide text-muted-foreground hover:text-foreground hover:bg-muted flex items-center gap-2"
                >
                  {content.about.eventsLink.label}{" "}
                  <ArrowRight size={14} weight="bold" />
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="border border-border p-3 bg-white shadow-md">
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={content.about.image.src}
                  alt={content.about.image.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2 text-center uppercase tracking-wide font-sans">
                {content.about.image.caption}
              </p>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-accent text-white px-4 py-2.5 shadow-md hidden md:block">
              <p className="text-xs font-sans font-medium tracking-wide uppercase">
                {content.about.location}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── MISSION BAND ── */}
      <div className="bg-muted border-y border-border">
        <div className="max-w-4xl mx-auto px-4 md:px-8 lg:px-16 py-16 text-center">
          <p className="text-xs uppercase tracking-widest text-primary mb-5 font-sans">
            {content.mission.eyebrow}
          </p>
          <blockquote className="font-heading text-2xl md:text-3xl text-foreground leading-relaxed italic">
            {content.mission.quote}
          </blockquote>
          <div className="flex justify-center mt-8">
            <Link to={content.mission.link.url}>
              <Button
                variant="outline"
                size="sm"
                className="rounded-none font-sans text-xs tracking-widest border-primary text-primary hover:bg-primary hover:text-white flex items-center gap-1.5"
              >
                {content.mission.link.label}{" "}
                <ArrowRight size={12} weight="bold" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* ── The Gathering Place FEATURE ── */}
      <div className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
            <div className="border border-white/15 p-3">
              <div>
                <img
                  src={content.gatheringPlace.image.src}
                  alt={content.gatheringPlace.image.alt}
                  width={2046}
                  height={961}
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
              <p className="text-xs text-white/70 mt-2 text-center uppercase tracking-wide font-sans">
                {content.gatheringPlace.image.caption}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-accent mb-4 font-sans">
                {content.gatheringPlace.eyebrow}
              </p>
              <h2 className="font-heading text-4xl md:text-5xl leading-tight text-white mb-6">
                {content.gatheringPlace.title}
              </h2>
              <p className="text-base text-white/70 leading-relaxed mb-5 font-sans">
                {content.gatheringPlace.description}
              </p>
              <p className="text-base text-white/70 leading-relaxed mb-8 font-sans">
                {content.gatheringPlace.programming}
              </p>
              <div className="bg-white/8 border border-white/15 px-6 py-5 mb-8 inline-block">
                <p className="text-xs uppercase tracking-widest text-accent mb-1 font-sans">
                  {content.gatheringPlace.goalLabel}
                </p>
                <p className="font-heading text-4xl text-accent">
                  {content.gatheringPlace.goalAmount}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to={content.gatheringPlace.projectLink.url}>
                  <Button
                    size="lg"
                    className="bg-accent hover:bg-accent/90 text-white rounded-none font-sans tracking-wide flex items-center gap-2"
                  >
                    {content.gatheringPlace.projectLink.label}{" "}
                    <ArrowRight size={16} weight="bold" />
                  </Button>
                </Link>
                <Link to={content.gatheringPlace.campaignLink.url}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-transparent border-white/25 text-white hover:bg-white/10 hover:text-white rounded-none font-sans tracking-wide"
                  >
                    {content.gatheringPlace.campaignLink.label}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── DANCE SCHEDULE ── */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-20 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border border-border p-8 md:p-12 bg-muted/30">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-widest text-primary mb-3 font-sans">
              {content.dances.eyebrow}
            </p>
            <h2 className="font-heading text-3xl md:text-4xl leading-tight text-foreground mb-4">
              {content.dances.title}
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed font-sans mb-6">
              {content.dances.description}
            </p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {(content.dances.schedule ?? []).map(({ day, time }) => (
                <div
                  key={day}
                  className="bg-white border border-border p-5 flex flex-col gap-1"
                >
                  <CalendarBlank
                    size={18}
                    weight="duotone"
                    className="text-primary mb-1"
                  />
                  <p className="text-xs uppercase tracking-widest text-muted-foreground font-sans">
                    {day}
                  </p>
                  <p className="font-heading text-xl text-foreground">{time}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground font-sans">
              {content.dances.admission}
            </p>
          </div>
          <div className="flex flex-col justify-center items-start gap-4">
            <h3 className="font-heading text-2xl text-foreground">
              {content.dances.calendar.title}
            </h3>
            <p className="text-base text-muted-foreground font-sans leading-relaxed">
              {content.dances.calendar.description}
            </p>
            <Link to={content.dances.calendar.link.url} className="w-full">
              <Button className="w-full bg-primary text-white hover:bg-primary/90 rounded-none font-sans tracking-wide py-5">
                {content.dances.calendar.link.label}
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* ── VALUES SNAPSHOT ── */}
      <div className="border-t border-border bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-20">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-widest text-primary mb-3 font-sans">
              {content.values.eyebrow}
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-foreground">
              {content.values.title}
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {(content.values.items ?? []).map(({ label, sub }) => (
              <div
                key={label}
                className="border border-border p-5 text-center hover:border-primary transition-colors duration-200 bg-muted/20"
              >
                <h3 className="font-heading text-base text-foreground mb-1">
                  {label}
                </h3>
                <p className="text-xs text-muted-foreground font-sans leading-snug">
                  {sub}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to={content.values.link.url}>
              <Button
                variant="outline"
                className="rounded-none font-sans text-xs tracking-widest border-primary text-primary hover:bg-primary hover:text-white flex items-center gap-1.5 mx-auto"
              >
                {content.values.link.label}{" "}
                <ArrowRight size={12} weight="bold" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* ── FINAL CTA BAND ── */}
      <div className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div className="border-r-0 md:border-r border-white/15 pr-0 md:pr-8">
              <p className="text-xs uppercase tracking-widest text-white/45 mb-2 font-sans">
                {content.callsToAction.attend.eyebrow}
              </p>
              <p className="font-heading text-xl text-white mb-2">
                {content.callsToAction.attend.title}
              </p>
              <p className="text-sm text-white/65 font-sans mb-4">
                {content.callsToAction.attend.description}
              </p>
              <Link to={content.callsToAction.attend.link.url}>
                <Button
                  size="sm"
                  variant="outline"
                  className="bg-transparent rounded-none font-sans text-xs tracking-wide border-white/25 text-white hover:bg-white/10 hover:text-white flex items-center gap-1.5 mx-auto md:mx-0"
                >
                  {content.callsToAction.attend.link.label}{" "}
                  <ArrowRight size={12} weight="bold" />
                </Button>
              </Link>
            </div>
            <div className="border-r-0 md:border-r border-white/15 px-0 md:px-8">
              <p className="text-xs uppercase tracking-widest text-white/45 mb-2 font-sans">
                {content.callsToAction.donate.eyebrow}
              </p>
              <p className="font-heading text-xl text-white mb-2">
                {content.callsToAction.donate.title}
              </p>
              <p className="text-sm text-white/65 font-sans mb-4">
                {content.callsToAction.donate.description}
              </p>
              <Button
                asChild
                size="sm"
                variant="outline"
                className="bg-transparent rounded-none font-sans text-xs tracking-wide border-white/25 text-white hover:bg-white/10 hover:text-white flex items-center gap-1.5 mx-auto md:mx-0"
              >
                <a href={donateUrl} target="_blank" rel="noopener noreferrer">
                  {content.callsToAction.donate.buttonLabel}{" "}
                  <ArrowRight size={12} weight="bold" />
                </a>
              </Button>
            </div>
            <div className="pl-0 md:pl-8">
              <p className="text-xs uppercase tracking-widest text-white/45 mb-2 font-sans">
                {content.callsToAction.connect.eyebrow}
              </p>
              <p className="font-heading text-xl text-white mb-2">
                {content.callsToAction.connect.title}
              </p>
              <p className="text-sm text-white/65 font-sans mb-4">
                {content.callsToAction.connect.description}
              </p>
              <Link to={content.callsToAction.connect.link.url}>
                <Button
                  size="sm"
                  variant="outline"
                  className="bg-transparent rounded-none font-sans text-xs tracking-wide border-white/25 text-white hover:bg-white/10 hover:text-white flex items-center gap-1.5 mx-auto md:mx-0"
                >
                  {content.callsToAction.connect.link.label}{" "}
                  <ArrowRight size={12} weight="bold" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
