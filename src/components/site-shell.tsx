import { Link, useLocation } from "@tanstack/react-router";
import {
  ArrowRight,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Youtube,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import { PromoTicker } from "@/components/promo-ticker";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  ADDRESS_SHORT,
  HOURS_SHORT,
  JsonLd,
  MAPS_URL,
  MOTTO,
  PHONE_DISPLAY,
  SITE_EMAIL,
  SITE_NAME,
  breadcrumbSchema,
  schoolSchema,
} from "@/lib/seo";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Programs", to: "/programs" },
  { label: "Admissions", to: "/admissions" },
  { label: "Campus", to: "/campus" },
  { label: "Team", to: "/team" },
  { label: "Gallery", to: "/gallery" },
  { label: "School Tour", to: "/tour" },
] as const;

// The crest links home, so the desktop bar lists the remaining destinations.
const desktopNavigation = navigation.filter((item) => item.to !== "/");

function SchoolMonogram({ className }: { className?: string | undefined }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-xs font-black tracking-wide text-accent-foreground shadow-sm",
        className,
      )}
    >
      YSN
    </span>
  );
}

// Shows the public/logo.svg crest; falls back to a monogram if it is missing.
function SchoolCrest({ className }: { className?: string }) {
  const [missing, setMissing] = useState(false);
  if (missing) return <SchoolMonogram className={className} />;
  return (
    <img
      src="/logo.svg"
      alt=""
      width={96}
      height={106}
      onError={() => setMissing(true)}
      className={cn("h-11 w-auto shrink-0 drop-shadow-sm", className)}
    />
  );
}

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61597602907592",
    icon: <Facebook />,
  },
  { label: "Instagram", href: "#", icon: <Instagram /> },
  {
    label: "TikTok",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  { label: "YouTube", href: "#", icon: <Youtube /> },
];

export function SiteShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const crumbs = breadcrumbSchema(pathname);

  return (
    <div className="min-h-screen overflow-x-clip bg-background font-display text-foreground">
      <JsonLd data={schoolSchema} />
      {crumbs && <JsonLd data={crumbs} />}

      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <PromoTicker />
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex shrink-0 items-center gap-3" aria-label={`${SITE_NAME} home`}>
            <SchoolCrest />
            <span className="flex max-w-[10.5rem] flex-col sm:max-w-none">
              <span className="text-[17px] font-black leading-none tracking-tight text-foreground">
                {SITE_NAME}
              </span>
              <span className="mt-1 line-clamp-1 text-[9.5px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                {MOTTO}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main navigation">
            {desktopNavigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-full px-3.5 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Button asChild variant="ghost" size="icon" aria-label="Call admissions">
              <a href="#">
                <Phone />
              </a>
            </Button>
            <Button asChild variant="cta">
              <Link to="/contact">Contact Admissions</Link>
            </Button>
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 bg-card xl:hidden"
                aria-label="Open navigation"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-[92%] overflow-y-auto bg-background sm:max-w-md">
              <SheetHeader className="text-left">
                <SheetTitle className="text-xl font-black tracking-tight text-foreground">
                  {SITE_NAME}
                </SheetTitle>
                <SheetDescription>{MOTTO}</SheetDescription>
              </SheetHeader>
              <nav className="mt-8 flex flex-col" aria-label="Mobile navigation">
                {navigation.map((item) => (
                  <SheetClose key={item.to} asChild>
                    <Link
                      to={item.to}
                      className="border-b border-border py-3 text-base font-bold text-foreground transition-colors hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-6 flex flex-col gap-4">
                <SheetClose asChild>
                  <Link
                    to="/contact"
                    className={buttonVariants({ variant: "cta", size: "lg", className: "w-full" })}
                  >
                    Contact Admissions <ArrowRight data-icon="inline-end" />
                  </Link>
                </SheetClose>
                <Separator />
                <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                  <a href="#" className="flex items-center gap-2.5 hover:text-foreground">
                    <Phone className="size-4" /> {PHONE_DISPLAY}
                  </a>
                  <a
                    href={`mailto:${SITE_EMAIL}`}
                    className="flex items-center gap-2.5 hover:text-foreground"
                  >
                    <Mail className="size-4" /> {SITE_EMAIL}
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {children}

      <footer className="dark bg-background pb-24 text-muted-foreground lg:pb-0">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8 lg:py-16">
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex w-fit items-center gap-3" aria-label={`${SITE_NAME} home`}>
              <SchoolCrest />
              <span className="text-lg font-black tracking-tight text-foreground">{SITE_NAME}</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed">
              A Creche to JHS school in Accra, Ghana — nurturing curious minds, strong character,
              and confident children every day.
            </p>
            <p className="mt-2 font-serif text-xl italic leading-snug text-foreground">
              “{MOTTO}.”
            </p>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Our motto</p>
            <div className="mt-2 flex items-center gap-1">
              {socials.map((social) => (
                <Button
                  key={social.label}
                  asChild
                  variant="ghost"
                  size="icon"
                  className="rounded-full text-muted-foreground hover:bg-foreground/10 hover:text-foreground"
                  aria-label={`${SITE_NAME} on ${social.label}`}
                >
                  <a
                    href={social.href}
                    {...(social.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {social.icon}
                  </a>
                </Button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Explore</p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {navigation.map((item) => (
                <Link key={item.to} to={item.to} className="w-fit transition-colors hover:text-foreground">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Admissions</p>
            <div className="flex flex-col gap-3 text-sm">
              <a href="#" className="flex items-start gap-2.5 transition-colors hover:text-foreground">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent" /> {PHONE_DISPLAY}
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 transition-colors hover:text-foreground"
              >
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" /> {ADDRESS_SHORT}
              </a>
              <a
                href={`mailto:${SITE_EMAIL}`}
                className="flex items-start gap-2.5 transition-colors hover:text-foreground"
              >
                <Mail className="mt-0.5 size-4 shrink-0 text-accent" /> {SITE_EMAIL}
              </a>
              <Link
                to="/contact"
                className="flex items-start gap-2.5 transition-colors hover:text-foreground"
              >
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-accent" /> Ask a question
              </Link>
              <p className="flex items-start gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-accent" /> {HOURS_SHORT}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-center text-xs sm:flex-row sm:px-6 sm:text-left lg:px-8">
            <span>
              © 2026 {SITE_NAME} · Demo website · {ADDRESS_SHORT}
            </span>
            <a
              href="https://wa.me/233208460983"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-foreground/80 transition-colors hover:text-accent"
            >
              Built by FenWeb Ghana
            </a>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/90 p-3 backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2">
          <Button
            asChild
            variant="outline"
            size="icon"
            className="size-11 shrink-0 rounded-full bg-card"
          >
            <a href="#" aria-label="Call admissions">
              <Phone />
            </a>
          </Button>
          <Button asChild variant="cta" className="h-11 flex-1">
            <Link to="/contact">Contact Admissions</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="icon"
            className="size-11 shrink-0 rounded-full bg-card"
          >
            <a href={`mailto:${SITE_EMAIL}`} aria-label="Email admissions">
              <Mail />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
