import { headerContent as content } from "@/data/.cms-content";
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { donateUrl } from "@/data/externalLinks";
import { List, X } from "@phosphor-icons/react";

const navLinks = [
  { label: content.about, to: "/about" },
  { label: content.programsEvents, to: "/events" },
  { label: content.gallery, to: "/gallery" },
  { label: content.theGatheringPlace, to: "/gathering-place" },
  { label: content.capitalCampaign, to: "/campaign" },
];

export default function Header() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="flex items-center justify-between h-[4.5rem] gap-4">
          {/* Wordmark */}
          <Link
            to="/"
            className="flex-shrink-0 flex flex-col leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
          >
            <span className="font-heading text-xl md:text-2xl tracking-tight text-foreground leading-tight">
              {content.artInMotion}
            </span>
            <span className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground leading-tight font-sans">
              {content.hotSpringsARNonprofit}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden xl:flex items-center gap-0.5 flex-1 justify-center min-w-0"
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-3 py-1.5 text-sm font-sans tracking-wide rounded-sm transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                    isActive
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden xl:flex items-center gap-3 flex-shrink-0">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="rounded-sm text-xs tracking-wide border-primary text-primary hover:bg-primary hover:text-white transition-colors duration-200"
            >
              <a href={donateUrl} target="_blank" rel="noopener noreferrer">
                {content.donate}
              </a>
            </Button>
            <Link to="/get-involved">
              <Button
                size="sm"
                className="rounded-sm text-xs tracking-wide bg-primary text-white hover:bg-primary/90 transition-colors duration-200"
              >
                {content.getInvolved}
              </Button>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <div className="flex xl:hidden items-center gap-2">
            <Link to="/get-involved">
              <Button
                size="sm"
                className="rounded-sm text-xs tracking-wide bg-primary text-white hover:bg-primary/90"
              >
                {content.getInvolved2}
              </Button>
            </Link>
            <button
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileNavOpen}
              className="p-2 text-foreground hover:text-muted-foreground transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            >
              {mobileNavOpen ? (
                <X size={22} weight="bold" />
              ) : (
                <List size={22} weight="bold" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav dropdown */}
      {mobileNavOpen && (
        <div className="xl:hidden bg-white border-t border-border shadow-lg">
          <nav
            className="max-w-7xl mx-auto px-4 py-3 flex flex-col"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileNavOpen(false)}
                className={({ isActive }) =>
                  `py-3 px-3 text-sm font-sans tracking-wide border-b border-border last:border-b-0 transition-colors duration-200 rounded-sm ${
                    isActive
                      ? "text-primary font-medium bg-primary/5"
                      : "text-muted-foreground hover:text-foreground"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="pt-4 pb-2">
              <Button
                asChild
                variant="outline"
                size="sm"
                className="w-full rounded-sm text-xs tracking-wide border-primary text-primary hover:bg-primary hover:text-white"
              >
                <a
                  href={donateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileNavOpen(false)}
                >
                  {content.donate2}
                </a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
