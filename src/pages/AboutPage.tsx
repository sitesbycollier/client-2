import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/PageHero";
import BoardMembers from "@/components/BoardMembers";
import {
  aboutContent as content,
  boardContent as board,
} from "@/data/.cms-content";
import {
  ArrowRight,
  Users,
  Heart,
  Lightbulb,
  BookOpen,
  Handshake,
  Plant,
} from "@phosphor-icons/react";

const valueIcons: Record<string, typeof Users> = {
  users: Users,
  heart: Heart,
  lightbulb: Lightbulb,
  "book-open": BookOpen,
  plant: Plant,
  handshake: Handshake,
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow={content.hero.eyebrow}
        title={
          <>
            {content.hero.title}
            <br />
            <em className="text-accent/90 not-italic">
              {content.hero.highlightedTitle}
            </em>
          </>
        }
        description={content.hero.description}
        backgroundImage={content.hero.backgroundImage}
      />

      {/* Mission + Vision */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <p className="text-xs uppercase tracking-widest text-primary mb-3 font-sans">
              {content.mission.eyebrow}
            </p>
            <h2 className="font-heading text-2xl md:text-3xl text-foreground leading-tight mb-5">
              {content.mission.heading}
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed font-sans">
              {content.mission.body}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-primary mb-3 font-sans">
              {content.vision.eyebrow}
            </p>
            <h2 className="font-heading text-2xl md:text-3xl text-foreground leading-tight mb-5">
              {content.vision.heading}
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed font-sans">
              {content.vision.body}
            </p>
          </div>
        </div>
      </div>

      {/* Core Purpose */}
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

      {/* Organizational Positioning */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs uppercase tracking-widest text-primary mb-3 font-sans">
              {content.positioning.eyebrow}
            </p>
            <h2 className="font-heading text-2xl md:text-3xl text-foreground leading-tight mb-6">
              {content.positioning.heading}
            </h2>
            {content.positioning.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`text-base text-muted-foreground leading-relaxed font-sans${index < content.positioning.paragraphs.length - 1 ? " mb-5" : ""}`}
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="border border-border p-3 bg-white shadow-sm">
            <div className="aspect-[4/3] overflow-hidden bg-muted">
              <img
                src={content.positioning.image.src}
                alt={content.positioning.image.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center uppercase tracking-wide font-sans">
              {content.positioning.image.caption}
            </p>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="bg-muted border-t border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-20">
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-widest text-primary mb-3 font-sans">
              {content.values.eyebrow}
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight">
              {content.values.heading}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.values.items.map(({ icon, title, body }) => {
              const Icon = valueIcons[icon] ?? Users;
              return (
                <div
                  key={title}
                  className="bg-white border border-border p-6 md:p-8 hover:border-primary transition-colors duration-200"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 flex items-center justify-center bg-primary/10 text-primary shrink-0">
                      <Icon size={20} weight="duotone" />
                    </div>
                    <h3 className="font-heading text-lg text-foreground">
                      {title}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                    {body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <BoardMembers {...board} />

      {/* CTA */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-20 text-center">
        <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-5">
          {content.bottomCTA.heading}
        </h2>
        <p className="text-base text-muted-foreground font-sans mb-8 max-w-xl mx-auto">
          {content.bottomCTA.description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to={content.bottomCTA.primary.to}>
            <Button
              size="lg"
              className="bg-primary text-white hover:bg-primary/90 rounded-sm font-sans flex items-center gap-2"
            >
              {content.bottomCTA.primary.label}{" "}
              <ArrowRight size={16} weight="bold" />
            </Button>
          </Link>
          <Link to={content.bottomCTA.secondary.to}>
            <Button
              size="lg"
              variant="outline"
              className="rounded-sm font-sans border-primary text-primary hover:bg-primary hover:text-white transition-colors"
            >
              {content.bottomCTA.secondary.label}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
