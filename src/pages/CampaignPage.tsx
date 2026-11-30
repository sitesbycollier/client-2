import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/PageHero";
import { donateUrl } from "@/data/externalLinks";
import { campaignContent as content } from "@/data/.cms-content";
import {
  ArrowRight,
  CheckCircle,
  Buildings,
  Wrench,
  Users,
  TrendUp,
  Handshake,
} from "@phosphor-icons/react";

const impactIcons: Record<string, typeof Users> = {
  access: Users,
  hub: Buildings,
  partnerships: Handshake,
  aging: TrendUp,
  economy: Wrench,
  asset: CheckCircle,
};

export default function CampaignPage() {
  const supportParagraphs = content.caseForSupport.paragraphs ?? [];

  return (
    <div className="bg-white">
      <PageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        description={content.hero.description}
        backgroundImage={content.hero.backgroundImage}
        overlayOpacityClassName="opacity-[0.08]"
        afterTitle={
          <div className="inline-block bg-white/8 border border-white/15 px-6 py-5 mb-8">
            <p className="text-xs uppercase tracking-widest text-white/50 mb-1 font-sans">
              {content.hero.goalLabel}
            </p>
            <p className="font-heading text-5xl md:text-6xl text-accent">
              {content.hero.goalAmount}
            </p>
          </div>
        }
      />

      {/* Case for Support */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-xs uppercase tracking-widest text-primary mb-3 font-sans">
              {content.caseForSupport.eyebrow}
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-6">
              {content.caseForSupport.title}
            </h2>
            {supportParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`text-base text-muted-foreground leading-relaxed font-sans${index < supportParagraphs.length - 1 ? " mb-5" : ""}`}
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="border border-border p-3 bg-white shadow-sm">
            <div className="bg-muted">
              <img
                src={content.caseForSupport.image.src}
                alt={content.caseForSupport.image.alt}
                width={1920}
                height={1088}
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center uppercase tracking-wide font-sans">
              {content.caseForSupport.image.caption}
            </p>
          </div>
        </div>
        <section
          aria-labelledby="power-mission-title"
          className="mt-12 border-t border-border pt-10"
        >
          <h2
            id="power-mission-title"
            className="font-heading text-2xl md:text-3xl text-foreground mb-6"
          >
            {content.missionSupport.title}
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-8 list-decimal pl-5 font-sans text-primary">
            <li className="pl-2">
              <h3 className="font-heading text-xl text-foreground mb-3">
                {content.missionSupport.donate.title}
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                {content.missionSupport.donate.beforeLink}{" "}
                <a
                  href={donateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-4 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  {content.missionSupport.donate.linkLabel}
                </a>{" "}
                {content.missionSupport.donate.afterLink}
              </p>
            </li>
            <li className="pl-2">
              <h3 className="font-heading text-xl text-foreground mb-3">
                {content.missionSupport.share.title}
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                {content.missionSupport.share.description}
              </p>
            </li>
          </ol>
        </section>
      </div>

      {/* Campaign Priorities */}
      <div className="bg-muted border-y border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-20">
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-widest text-primary mb-3 font-sans">
              {content.priorities.eyebrow}
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight">
              {content.priorities.title}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-4xl mx-auto">
            {(content.priorities.items ?? []).map((priority, i) => (
              <div
                key={priority}
                className="flex items-center gap-4 bg-white border border-border p-4 hover:border-primary transition-colors duration-200"
              >
                <span className="text-xs text-muted-foreground font-sans tracking-widest w-6 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <CheckCircle
                  size={16}
                  weight="duotone"
                  className="text-primary shrink-0"
                />
                <p className="text-sm font-sans text-foreground">{priority}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Community Impact */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-20">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-widest text-primary mb-3 font-sans">
            {content.impact.eyebrow}
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight">
            {content.impact.title}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(content.impact.items ?? []).map(({ icon, title, body }) => {
            const Icon = impactIcons[icon] ?? Users;
            return (
              <div
                key={title}
                className="border border-border p-6 bg-white hover:border-primary transition-colors duration-200"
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
      </div>

      {/* Campaign Vision */}
      <div className="bg-muted border-t border-border">
        <div className="max-w-4xl mx-auto px-4 md:px-8 lg:px-16 py-16 text-center">
          <p className="text-xs uppercase tracking-widest text-primary mb-4 font-sans">
            {content.vision.eyebrow}
          </p>
          <blockquote className="font-heading text-xl md:text-2xl text-foreground leading-relaxed">
            {content.vision.quote}
          </blockquote>
        </div>
      </div>

      {/* Donate CTA */}
      <div className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-16 text-center">
          <p className="text-xs uppercase tracking-widest text-white/50 mb-3 font-sans">
            {content.donation.eyebrow}
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-white mb-5">
            {content.donation.title}
          </h2>
          <p className="text-base text-white/75 font-sans mb-8 max-w-xl mx-auto">
            {content.donation.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90 rounded-sm font-sans flex items-center gap-2"
            >
              <a href={donateUrl} target="_blank" rel="noopener noreferrer">
                {content.donation.buttonLabel}{" "}
                <ArrowRight size={16} weight="bold" />
              </a>
            </Button>
            <Link to={content.donation.projectLink.url}>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-white/35 text-white hover:bg-white/10 hover:text-white rounded-sm font-sans"
              >
                {content.donation.projectLink.label}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
