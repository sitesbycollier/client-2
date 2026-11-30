import { footerContent as content } from "@/data/.cms-content";
import { Link } from "react-router-dom";
import { Separator } from "@/components/ui/separator";
import { contact, socialLinks } from "@/data/externalLinks";
import {
  FacebookLogo,
  InstagramLogo,
  EnvelopeSimple,
  MapPin,
  Phone,
  Heart,
} from "@phosphor-icons/react";

const navLinks = [
  { label: content.aboutAIM, to: "/about" },
  { label: content.programsEvents, to: "/events" },
  { label: content.gallery, to: "/gallery" },
  { label: content.getEventUpdates, to: "/updates" },
  { label: content.theGatheringPlace, to: "/gathering-place" },
  { label: content.capitalCampaign, to: "/campaign" },
  { label: content.getInvolved, to: "/get-involved" },
];

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand block */}
          <div className="flex flex-col gap-5">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-background/40 mb-1.5 font-sans">
                {content.nonprofitOrganization}
              </p>
              <h2 className="font-heading text-2xl text-background leading-snug">
                {content.artInMotion}
              </h2>
              <p className="text-[10px] uppercase tracking-widest text-background/40 mt-1 font-sans">
                {content.hotSpringsGarlandCountyAR}
              </p>
            </div>
            <p className="text-sm text-background/65 leading-relaxed max-w-xs font-sans">
              {content.improvingQualityOfLifeForAdultsThrough}
            </p>
            <div className="border border-background/15 px-4 py-3">
              <p className="text-[10px] uppercase tracking-widest text-background/35 font-sans mb-1">
                {content.heroProject}
              </p>
              <p className="font-heading text-base text-background leading-tight">
                {content.theGatheringPlace2}
              </p>
              <p className="text-xs text-background/45 font-sans mt-0.5">
                {content.capitalCampaign1500000Goal}
              </p>
            </div>
            <div className="flex items-center gap-4">
              {socialLinks.facebook && (
                <a
                  href={socialLinks.facebook}
                  aria-label="Facebook"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-background/40 hover:text-background transition-colors duration-200"
                >
                  <FacebookLogo size={20} weight="duotone" />
                </a>
              )}
              {socialLinks.instagram && (
                <a
                  href={socialLinks.instagram}
                  aria-label="Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-background/40 hover:text-background transition-colors duration-200"
                >
                  <InstagramLogo size={20} weight="duotone" />
                </a>
              )}
              <a
                href={`mailto:${contact.email}`}
                aria-label="Email"
                className="text-background/40 hover:text-background transition-colors duration-200"
              >
                <EnvelopeSimple size={20} weight="duotone" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-5">
            <h3 className="font-sans text-[10px] uppercase tracking-widest text-background/40">
              {content.navigate}
            </h3>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-background/65 hover:text-background transition-colors duration-200 font-sans"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + dance quick-ref */}
          <div className="flex flex-col gap-5">
            <h3 className="font-sans text-[10px] uppercase tracking-widest text-background/40">
              {content.contact}
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <EnvelopeSimple
                  size={15}
                  weight="duotone"
                  className="text-background/40 mt-0.5 shrink-0"
                />
                <a
                  href={`mailto:${contact.email}`}
                  className="text-sm text-background/65 hover:text-background transition-colors duration-200 font-sans"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone
                  size={15}
                  weight="duotone"
                  className="text-background/40 mt-0.5 shrink-0"
                />
                <a
                  href={contact.phoneHref}
                  className="text-sm text-background/65 hover:text-background transition-colors duration-200 font-sans"
                >
                  {contact.phoneLabel}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  size={15}
                  weight="duotone"
                  className="text-background/40 mt-0.5 shrink-0"
                />
                <span className="text-sm text-background/65 font-sans">
                  {content.hotSpringsArkansas}
                </span>
              </li>
            </ul>

            <div className="border border-background/15 p-4 mt-1">
              <p className="text-[10px] uppercase tracking-widest text-background/40 mb-3 font-sans">
                {content.monthlyDances}
              </p>
              <p className="text-sm text-background/65 font-sans">
                {content.text2ndSunday300530Pm}
              </p>
              <p className="text-sm text-background/65 font-sans">
                {content.text4thThursday630900Pm}
              </p>
              <p className="text-sm text-background mt-2 font-sans font-medium">
                {content.text15AtTheDoorHorsDOeuvres}
              </p>
            </div>
          </div>
        </div>

        <Separator className="bg-background/15 mt-12 mb-6" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-background/35 tracking-wide font-sans">
            {content.image}
            {new Date().getFullYear()} {content.artInMotionAllRightsReserved501}
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-xs text-background/35 tracking-wide font-sans">
            <p className="flex items-center gap-1.5">
              <Heart size={11} weight="fill" className="text-accent" />
              {content.servingHotSpringsGarlandCounty}
            </p>
            <span className="hidden sm:inline text-background/20">
              {content.image2}
            </span>
            <a
              href="https://sitesbycollier.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-background transition-colors duration-200"
            >
              {content.builtBySitesByCollier}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
