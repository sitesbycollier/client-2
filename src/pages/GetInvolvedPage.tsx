import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/PageHero";
import { contact, donateUrl } from "@/data/externalLinks";
import { getInvolvedContent as content } from "@/data/.cms-content";
import {
  ArrowRight,
  Heart,
  Handshake,
  CalendarBlank,
  EnvelopeSimple,
  Buildings,
  Users,
  Phone,
} from "@phosphor-icons/react";

const wayIcons: Record<string, typeof Heart> = {
  heart: Heart,
  calendar: CalendarBlank,
  users: Users,
  handshake: Handshake,
  buildings: Buildings,
  envelope: EnvelopeSimple,
};

export default function GetInvolvedPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        description={content.hero.description}
        backgroundImage={content.hero.backgroundImage}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-20">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-widest text-primary mb-3 font-sans">
            {content.ways.eyebrow}
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight">
            {content.ways.heading}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.ways.items.map(
            ({
              icon,
              title,
              subtitle,
              body,
              cta,
              to: destination,
              useDonationLink,
            }) => {
              const Icon = wayIcons[icon] ?? Heart;
              const to = useDonationLink ? donateUrl : destination;
              return (
                <div
                  key={title}
                  className="border border-border p-6 md:p-8 bg-white hover:border-primary transition-colors duration-200 flex flex-col"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-primary/10 text-primary mb-4">
                    <Icon size={20} weight="duotone" />
                  </div>
                  <h3 className="font-heading text-lg text-foreground mb-1">
                    {title}
                  </h3>
                  <p className="text-xs uppercase tracking-wide text-primary mb-3 font-sans">
                    {subtitle}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed font-sans mb-5 flex-1">
                    {body}
                  </p>
                  {to.startsWith("/") ? (
                    <Link to={to}>
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-sm font-sans text-xs tracking-wide border-primary text-primary hover:bg-primary hover:text-white transition-colors flex items-center gap-1.5"
                      >
                        {cta} <ArrowRight size={12} weight="bold" />
                      </Button>
                    </Link>
                  ) : (
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="rounded-sm font-sans text-xs tracking-wide border-primary text-primary hover:bg-primary hover:text-white transition-colors flex items-center gap-1.5 self-start"
                    >
                      <a
                        href={to}
                        target={
                          to.startsWith("https://") ? "_blank" : undefined
                        }
                        rel={
                          to.startsWith("https://")
                            ? "noopener noreferrer"
                            : undefined
                        }
                      >
                        {cta} <ArrowRight size={12} weight="bold" />
                      </a>
                    </Button>
                  )}
                </div>
              );
            },
          )}
        </div>
      </div>

      <div id="contact" className="bg-muted border-y border-border">
        <div className="max-w-4xl mx-auto px-4 md:px-8 lg:px-16 py-20">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-widest text-primary mb-3 font-sans">
              {content.contact.eyebrow}
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight">
              {content.contact.heading}
            </h2>
            <p className="text-base text-muted-foreground font-sans mt-4 max-w-xl mx-auto">
              {content.contact.description}
            </p>
          </div>

          <div className="bg-white border border-border p-8 md:p-10 mb-8 text-center">
            <EnvelopeSimple
              size={32}
              weight="duotone"
              className="text-primary mx-auto mb-4"
            />
            <h3 className="font-heading text-2xl text-foreground mb-3">
              {content.contact.emailList.heading}
            </h3>
            <p className="text-base text-muted-foreground font-sans mb-6 max-w-xl mx-auto">
              {content.contact.emailList.description}
            </p>
            <Link to={content.contact.emailList.to}>
              <Button className="bg-primary text-white hover:bg-primary/90 rounded-sm font-sans tracking-wide flex items-center gap-2 mx-auto">
                {content.contact.emailList.buttonLabel}{" "}
                <ArrowRight size={16} weight="bold" />
              </Button>
            </Link>
          </div>

          <div className="border-t border-border pt-8 text-center">
            <h3 className="font-heading text-2xl text-foreground mb-3">
              {content.contact.direct.heading}
            </h3>
            <p className="text-base text-muted-foreground font-sans mb-6">
              {content.contact.direct.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-primary text-white hover:bg-primary/90 rounded-sm font-sans"
              >
                <a href={`mailto:${contact.email}`}>
                  <EnvelopeSimple size={18} weight="duotone" />{" "}
                  {content.contact.direct.emailLabel}
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-white rounded-sm font-sans"
              >
                <a href={contact.phoneHref}>
                  <Phone size={18} weight="duotone" />{" "}
                  {content.contact.direct.phoneLabel}
                </a>
              </Button>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 justify-center mt-5 text-sm text-muted-foreground font-sans">
              <a
                href={`mailto:${contact.email}`}
                className="break-all underline underline-offset-4 hover:text-primary"
              >
                {contact.email}
              </a>
              <a href={contact.phoneHref} className="hover:text-primary">
                {contact.phoneLabel}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-20 text-center">
        <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">
          {content.bottomCTA.heading}
        </h2>
        <p className="text-base text-muted-foreground font-sans mb-8 max-w-xl mx-auto">
          {content.bottomCTA.description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to={content.bottomCTA.primary.to}>
            <Button
              variant="outline"
              className="rounded-sm font-sans border-primary text-primary hover:bg-primary hover:text-white transition-colors flex items-center gap-2"
            >
              {content.bottomCTA.primary.label}{" "}
              <ArrowRight size={14} weight="bold" />
            </Button>
          </Link>
          <Link to={content.bottomCTA.secondary.to}>
            <Button className="bg-primary text-white hover:bg-primary/90 rounded-sm font-sans flex items-center gap-2">
              {content.bottomCTA.secondary.label}{" "}
              <ArrowRight size={14} weight="bold" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
