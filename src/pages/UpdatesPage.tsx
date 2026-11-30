import PageHero from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { brevoFormUrl } from "@/data/externalLinks";
import { updatesContent as content } from "@/data/.cms-content";
import {
  ArrowRight,
  CalendarBlank,
  EnvelopeSimple,
  Heart,
} from "@phosphor-icons/react";
import { Link } from "react-router-dom";

const topicIcons: Record<string, typeof Heart> = {
  CalendarBlank,
  EnvelopeSimple,
  Heart,
};

export default function UpdatesPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        description={content.hero.description}
        backgroundImage={content.hero.backgroundImage}
      />

      <section className="max-w-5xl mx-auto px-4 md:px-8 lg:px-16 py-16">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <p className="text-xs uppercase tracking-widest text-primary mb-3 font-sans">
            {content.signup.eyebrow}
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground leading-tight mb-5">
            {content.signup.title}
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed font-sans">
            {content.signup.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {content.topics.map(({ icon, title, body }) => {
            const Icon = topicIcons[icon] || Heart;
            return (
              <div key={title} className="border border-border bg-muted p-5">
                <Icon
                  size={20}
                  weight="duotone"
                  className="text-primary mb-3"
                />
                <h3 className="font-heading text-base text-foreground mb-2">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                  {body}
                </p>
              </div>
            );
          })}
        </div>

        <div className="border border-border bg-white shadow-sm p-4 md:p-6">
          <iframe
            title={content.signup.iframeTitle}
            width="540"
            height="760"
            src={brevoFormUrl}
            frameBorder="0"
            scrolling="auto"
            allowFullScreen
            style={{
              display: "block",
              marginLeft: "auto",
              marginRight: "auto",
              maxWidth: "100%",
            }}
            loading="lazy"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-10">
          <Link to={content.eventsButton.href}>
            <Button
              variant="outline"
              className="rounded-sm font-sans border-primary text-primary hover:bg-primary hover:text-white transition-colors flex items-center gap-2"
            >
              {content.eventsButton.label}{" "}
              <ArrowRight size={14} weight="bold" />
            </Button>
          </Link>
          <Link to={content.involvementButton.href}>
            <Button
              variant="ghost"
              className="rounded-sm font-sans text-muted-foreground hover:text-foreground hover:bg-muted flex items-center gap-2"
            >
              {content.involvementButton.label}{" "}
              <ArrowRight size={14} weight="bold" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
