import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/PageHero";
import { gatheringPlaceContent as content } from "@/data/.cms-content";
import {
  ArrowRight,
  Buildings,
  Users,
  BookOpen,
  Heart,
  Handshake,
  MapPin,
  ArrowsOut,
} from "@phosphor-icons/react";

function VisionRendering({
  src,
  title,
  alt,
  linkLabel,
  width,
  height,
}: {
  src: string;
  title: string;
  alt: string;
  linkLabel: string;
  width: number;
  height: number;
}) {
  return (
    <figure className="min-w-0">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={linkLabel}
        title={content.renderingLinkTitle}
        className="group relative block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="w-full h-auto"
          loading="lazy"
        />
        <span
          className="absolute bottom-3 right-3 bg-white/95 text-primary p-2 shadow-sm group-hover:bg-white"
          aria-hidden="true"
        >
          <ArrowsOut size={20} />
        </span>
      </a>
      <figcaption className="mt-3 font-sans">
        <h3 className="font-heading text-xl text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground mt-1">
          {content.renderingCaption}
        </p>
      </figcaption>
    </figure>
  );
}

const pillarIcons: Record<string, typeof Heart> = {
  Heart,
  Users,
  BookOpen,
  Buildings,
  Handshake,
};

export default function GatheringPlacePage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow={content.hero.eyebrow}
        eyebrowClassName="text-accent"
        title={content.hero.title}
        description={content.hero.description}
        backgroundImage={content.hero.backgroundImage}
      >
        <Link to={content.hero.button.href}>
          <Button
            size="lg"
            className="bg-white text-foreground hover:bg-white/90 rounded-none font-sans font-medium tracking-wide flex items-center gap-2 px-8 py-6"
          >
            {content.hero.button.label} <ArrowRight size={16} weight="bold" />
          </Button>
        </Link>
      </PageHero>

      {/* Facility Vision */}
      <div
        id="vision"
        className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-20 scroll-mt-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs uppercase tracking-widest text-primary mb-3 font-sans">
              {content.vision.eyebrow}
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-6">
              {content.vision.title}
            </h2>
            {content.vision.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`text-base text-muted-foreground leading-relaxed font-sans${index < content.vision.paragraphs.length - 1 ? " mb-6" : ""}`}
              >
                {paragraph}
              </p>
            ))}
          </div>
          <VisionRendering {...content.vision.exterior} />
        </div>
        <div className="mt-14 mb-8">
          <h2 className="font-heading text-3xl text-foreground">
            {content.vision.interiorTitle}
          </h2>
          <p className="text-base text-muted-foreground font-sans mt-3">
            {content.vision.interiorDescription}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {content.vision.interiors.map((rendering) => (
            <VisionRendering key={rendering.src} {...rendering} />
          ))}
        </div>
      </div>

      {/* Facility Purpose */}
      <div className="bg-muted border-y border-border">
        <div className="max-w-4xl mx-auto px-4 md:px-8 lg:px-16 py-16 text-center">
          <p className="text-xs uppercase tracking-widest text-primary mb-4 font-sans">
            {content.purpose.eyebrow}
          </p>
          <blockquote className="font-heading text-2xl md:text-3xl text-foreground leading-relaxed">
            {content.purpose.quote}
          </blockquote>
        </div>
      </div>

      {/* Program Pillars */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-20">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-widest text-primary mb-3 font-sans">
            {content.programs.eyebrow}
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight">
            {content.programs.title}
          </h2>
          <p className="text-base text-muted-foreground font-sans mt-4 max-w-2xl mx-auto">
            {content.programs.description}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.programs.pillars.map(({ icon, number, title, body }) => {
            const Icon = pillarIcons[icon] || Heart;
            return (
              <div
                key={title}
                className="border border-border p-6 md:p-8 bg-white hover:border-primary transition-colors duration-200"
              >
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-xs text-muted-foreground font-sans tracking-widest mt-1">
                    {number}
                  </span>
                  <div className="w-10 h-10 flex items-center justify-center bg-primary/10 text-primary shrink-0">
                    <Icon size={20} weight="duotone" />
                  </div>
                </div>
                <h3 className="font-heading text-lg text-foreground mb-3">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                  {body}
                </p>
              </div>
            );
          })}
          {/* Long-term outcome */}
          <div className="border-2 border-primary p-6 md:p-8 bg-primary/5 md:col-span-2 lg:col-span-1">
            <p className="text-xs uppercase tracking-widest text-primary mb-3 font-sans">
              {content.programs.outcome.eyebrow}
            </p>
            <p className="font-heading text-base text-foreground leading-relaxed">
              {content.programs.outcome.body}
            </p>
          </div>
        </div>
      </div>

      {/* Service area */}
      <div className="bg-muted border-t border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-16">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6">
            <MapPin
              size={22}
              weight="duotone"
              className="text-primary shrink-0"
            />
            <div>
              <p className="text-xs uppercase tracking-widest text-primary mb-1 font-sans">
                {content.serviceArea.eyebrow}
              </p>
              <h3 className="font-heading text-xl text-foreground">
                {content.serviceArea.title}
              </h3>
            </div>
          </div>
          <p className="text-base text-muted-foreground font-sans max-w-2xl leading-relaxed">
            {content.serviceArea.body}
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-16 text-center">
          <p className="text-xs uppercase tracking-widest text-white/50 mb-3 font-sans">
            {content.campaign.eyebrow}
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-white mb-5">
            {content.campaign.title}
          </h2>
          <p className="text-base text-white/75 font-sans mb-8 max-w-xl mx-auto">
            {content.campaign.body}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={content.campaign.primaryButton.href}>
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 rounded-sm font-sans flex items-center gap-2"
              >
                {content.campaign.primaryButton.label}{" "}
                <ArrowRight size={16} weight="bold" />
              </Button>
            </Link>
            <Link to={content.campaign.secondaryButton.href}>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-white/35 text-white hover:bg-white/10 hover:text-white rounded-sm font-sans"
              >
                {content.campaign.secondaryButton.label}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
