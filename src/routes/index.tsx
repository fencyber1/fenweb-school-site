import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  GraduationCap,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";

import { ContactForm } from "@/components/school-shared";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { JsonLd, MOTTO, SITE_NAME, faqSchema, seoPage } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () =>
    seoPage({
      title: "Your School Name, Ghana | Creche to JHS",
      description:
        "Your School Name — a school in Ghana offering Creche to JHS with a caring, child-centred approach to learning.",
      path: "/",
    }),
  component: Index,
});

const containerClass = "mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8";

const HERO_VERBS = ["Lead", "Thrive", "Shine", "Soar"] as const;

function RotatingHeroVerb() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % HERO_VERBS.length);
    }, 2500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <span className="sr-only">Lead</span>
      <span key={HERO_VERBS[index]} aria-hidden="true" className="animate-word-in">
        {HERO_VERBS[index]}
      </span>
    </>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex max-w-2xl flex-col gap-3", className)}>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 className="text-balance text-3xl font-black leading-[1.08] tracking-tight sm:text-4xl lg:text-[2.6rem]">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

const pillars: Array<{ icon: LucideIcon; title: string; text: string }> = [
  {
    icon: BookOpen,
    title: "Ambitious learning",
    text: "A curriculum that builds mastery, curiosity, and independent thought.",
  },
  {
    icon: Users,
    title: "Known personally",
    text: "Small classes and attentive teachers help every child feel seen.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & supported",
    text: "Pastoral care and clear safeguarding shape every school day.",
  },
  {
    icon: Award,
    title: "Beyond the classroom",
    text: "Arts, sport, leadership, and service reveal new strengths.",
  },
];

const highlights: Array<{ icon: LucideIcon; label: string }> = [
  { icon: BookOpen, label: "Ghana curriculum + child-centred learning" },
  { icon: Users, label: "Small, attentive classes" },
  { icon: MapPin, label: "Accra, Ghana" },
  { icon: HeartHandshake, label: "Safe & homely environment" },
];

const programmes = [
  {
    stage: "Creche",
    title: "Gentle first steps",
    text: "Warm care, sensory play, music, and gentle routines for our youngest.",
    image: "/images/early-years.jpg",
    alt: "A toddler exploring a toy camera in a bright play corner",
  },
  {
    stage: "Nursery & Kindergarten",
    title: "Confident little explorers",
    text: "Phonics, numbers through play, art, and growing independence.",
    image: "/images/students-arrival.jpg",
    alt: "Young learners arriving at school with colourful backpacks",
  },
  {
    stage: "Primary",
    title: "Strong foundations",
    text: "English, Mathematics, Science and ICT with sound moral training.",
    image: "/images/classroom-teacher.jpg",
    alt: "A teacher guiding pupils in a lively classroom",
  },
  {
    stage: "JHS",
    title: "Ready for secondary school",
    text: "Full BECE preparation, guidance, and leadership.",
    image: "/images/students-secondary.jpg",
    alt: "Junior high students working together in class",
  },
];

const testimonials = [
  {
    quote:
      "The teachers know my child as an individual. We have watched confidence grow alongside the academics, and that means everything to us.",
    attribution: "Parent of a Primary 4 pupil",
  },
  {
    quote:
      "I left with strong study habits and friendships I still keep. The school gave me a foundation I have carried into secondary school and beyond.",
    attribution: "Former student, Class of 20XX",
  },
];

const campusTiles = [
  {
    src: "/images/library.jpg",
    alt: "Library reading area with bookshelves and tables",
    label: "Library & reading room",
  },
  {
    src: "/images/sports.jpg",
    alt: "Students playing volleyball in the school sports hall",
    label: "Sports & activities",
  },
  {
    src: "/images/reading.jpg",
    alt: "Books, an apple and alphabet blocks on a table",
    label: "Reading & discovery",
  },
  {
    src: "/images/graduation.jpg",
    alt: "Graduating students celebrating in caps and gowns",
    label: "Milestones & celebrations",
  },
];

const faqs = [
  {
    question: "What ages do you accept?",
    answer:
      "We welcome children from 18 months to 15 years, from Creche to JHS, and we are happy to help with class placement.",
  },
  {
    question: "How do I apply for admission?",
    answer:
      "Admission forms are collected from the school premises. Submit the completed form with your child's birth certificate and health/immunization cards, then book a school visit.",
  },
  {
    question: "Can I tour the campus before enrolling?",
    answer: "Yes. Appointments may be booked in advance and we will arrange a weekday visit.",
  },
  {
    question: "What are the school hours?",
    answer:
      "School runs Monday to Friday, 8:00 a.m. to 4:00 p.m. Saturday and Sunday are closed.",
  },
  {
    question: "How are fees structured?",
    answer:
      "Registration is paid once per child, and tuition is charged each term. The school year has three terms. Contact the administrator for the current fee schedule.",
  },
  {
    question: "Where is the school located?",
    answer: "Our school is located at Your School Address, City, Ghana.",
  },
];

const admissionsChecklist = [
  "Personal campus tour",
  "Clear application guidance",
  "Fee and support conversation",
];

function Index() {
  return (
    <main>
      <JsonLd data={faqSchema} />

      {/* Hero */}
      <section className="dark relative isolate overflow-hidden bg-background text-foreground">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-[-10%] -z-10 size-[34rem] rounded-full bg-accent/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-14rem] left-[-8%] -z-10 size-[30rem] rounded-full bg-foreground/10 blur-3xl"
        />
        <div
          className={cn(
            containerClass,
            "grid items-center gap-14 pb-16 pt-14 sm:pb-20 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-20",
          )}
        >
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <Badge
              variant="secondary"
              className="gap-2 rounded-full border border-border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-foreground"
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              Creche to JHS · Accra, Ghana
            </Badge>
            <h1 className="max-w-3xl text-balance text-[2.75rem] font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
              Learn. Grow.{" "}
              <span className="font-serif font-medium italic text-accent">
                <RotatingHeroVerb /> together.
              </span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              At {SITE_NAME}, we believe every child’s future begins with a strong foundation.
              From Creche to JHS, we nurture each child’s potential through hands-on learning,
              strong academics, and values that last a lifetime.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="cta" size="lg">
                <a href="#admissions">
                  Contact Admissions <ArrowRight data-icon="inline-end" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/programs">Explore programs</Link>
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm text-muted-foreground">
              {["Weekday campus tours", "Small, attentive classes", "BECE preparation"].map(
                (item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <Check className="size-4 text-accent" /> {item}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-accent/30 via-accent/5 to-transparent blur-2xl"
              />
              <div className="overflow-hidden rounded-[2rem] border border-border bg-card p-2 shadow-lift">
                <img
                  src="/images/hero-classroom.jpg"
                  alt="Students learning together in a bright classroom"
                  width={1400}
                  height={933}
                  className="aspect-square w-full rounded-[1.6rem] object-cover"
                />
              </div>
              <Card className="absolute -bottom-6 -left-3 w-[16rem] rounded-2xl border-border/80 bg-card/95 shadow-lift backdrop-blur-md sm:-left-6">
                <CardContent className="flex items-center gap-3 p-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
                    <GraduationCap className="size-5" />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <p className="text-sm font-bold text-card-foreground">Admissions open</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Creche to JHS · Book a weekday campus tour
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Why our school */}
      <section className="bg-background py-16 text-foreground sm:py-20 lg:py-24">
        <div className={containerClass}>
          <SectionHeading
            eyebrow="Why our school"
            title="The confidence parents look for. The opportunity children deserve."
            className="max-w-3xl"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Card
                  key={pillar.title}
                  className="group h-full rounded-2xl border-border/80 bg-card shadow-soft transition-shadow hover:shadow-lift"
                >
                  <CardHeader className="gap-4">
                    <div className="flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-xl bg-accent/15 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                        <Icon className="size-5" />
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-serif text-2xl italic text-muted-foreground/50"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <CardTitle className="text-lg font-extrabold tracking-tight">
                      {pillar.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-[15px] leading-relaxed">
                      {pillar.text}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* School in Ghana + motto */}
      <section className="bg-card py-16 text-card-foreground sm:py-20 lg:py-24">
        <div className={containerClass}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col gap-6 lg:col-span-6">
              <SectionHeading
                eyebrow="School in Ghana"
                title="What a great school in Ghana looks like."
              />
              <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  Choosing a school in Ghana is one of the most important decisions a family
                  makes. The years from Creche to JHS shape how a child learns, relates to others,
                  and sees themselves. At {SITE_NAME}, we walk that whole journey with your child.
                </p>
                <p>
                  Our school blends the Ghana curriculum with hands-on, child-centred learning —
                  discovery and practical life in the early years, growing into strong academics,
                  BECE preparation, and leadership in Primary and JHS.
                </p>
                <p>
                  With a warm and homely environment in Accra, and teachers who genuinely care,{" "}
                  {SITE_NAME} gives your child the strongest possible start — and gives you
                  complete peace of mind.
                </p>
              </div>
              <div>
                <Button
                  asChild
                  variant="link"
                  className="h-auto px-0 text-[15px] font-bold text-accent"
                >
                  <Link to="/programs">
                    Explore our programs <ArrowRight data-icon="inline-end" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="flex flex-col gap-5 lg:col-span-6">
              <Card className="relative overflow-hidden rounded-2xl border-transparent bg-primary text-primary-foreground shadow-lift">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-accent/25 blur-3xl"
                />
                <CardContent className="relative flex flex-col gap-4 p-7 sm:p-9">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                    Our motto
                  </p>
                  <p className="font-serif text-2xl italic leading-snug sm:text-[1.75rem]">
                    “{MOTTO}.”
                  </p>
                  <p className="text-sm leading-relaxed text-primary-foreground/75">
                    At {SITE_NAME}, our motto shapes every school day — from a child’s first steps
                    in Creche to graduation day in JHS.
                  </p>
                </CardContent>
              </Card>
              <div className="grid gap-4 sm:grid-cols-2">
                {highlights.map((highlight) => {
                  const Icon = highlight.icon;
                  return (
                    <div
                      key={highlight.label}
                      className="flex items-center gap-3 rounded-2xl border border-border/70 bg-muted/60 p-4"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-card text-accent shadow-soft">
                        <Icon className="size-4" />
                      </span>
                      <span className="text-sm font-bold leading-snug">{highlight.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic programs */}
      <section className="bg-background py-16 text-foreground sm:py-20 lg:py-24">
        <div className={containerClass}>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Academic programs"
              title="Four stages, one promise: children who thrive."
            />
            <Button asChild variant="outline" className="self-start bg-card lg:self-auto">
              <Link to="/programs">
                View full curriculum <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {programmes.map((programme) => (
              <Card
                key={programme.stage}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border-border/80 bg-card shadow-soft transition-shadow hover:shadow-lift"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={programme.image}
                    alt={programme.alt}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <Badge
                    variant="secondary"
                    className="absolute left-4 top-4 rounded-full bg-background/90 text-foreground shadow-soft backdrop-blur-sm"
                  >
                    {programme.stage}
                  </Badge>
                </div>
                <CardHeader className="gap-1.5">
                  <CardTitle className="text-xl font-extrabold tracking-tight">
                    {programme.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 pb-7">
                  <CardDescription className="text-[15px] leading-relaxed">
                    {programme.text}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Parent voices */}
      <section className="bg-card py-16 text-card-foreground sm:py-20 lg:py-24">
        <div className={containerClass}>
          <SectionHeading eyebrow="Parent voices" title="What families say." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-12">
            {testimonials.map(({ quote, attribution }) => (
              <figure key={attribution} className="h-full">
                <Card className="flex h-full flex-col rounded-2xl border-border/70 bg-muted/60 shadow-none">
                  <CardContent className="flex flex-1 flex-col gap-5 p-7 sm:p-8">
                    <span
                      aria-hidden="true"
                      className="font-serif text-6xl leading-[0.6] text-accent"
                    >
                      “
                    </span>
                    <blockquote className="font-serif text-xl italic leading-relaxed text-foreground sm:text-2xl">
                      {quote}
                    </blockquote>
                    <figcaption className="mt-auto flex items-center gap-3 pt-2 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                      <Separator className="w-8 bg-accent" />
                      {attribution}
                    </figcaption>
                  </CardContent>
                </Card>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Campus life */}
      <section className="bg-background py-16 text-foreground sm:py-20 lg:py-24">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Campus life"
                title="A campus that feels like home, built for growth."
                className="max-w-none xl:max-w-2xl"
              />
            </div>
            <div className="flex flex-col items-start gap-5 lg:col-span-5">
              <p className="text-base leading-relaxed text-muted-foreground">
                From bright, orderly classrooms to a well-stocked library and open outdoor spaces,
                every corner of our campus is designed around children — for guided learning,
                reading for pleasure, and active play on one secure, welcoming site.
              </p>
              <Button asChild variant="outline" className="bg-card">
                <Link to="/campus">
                  Explore campus <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:grid-rows-2">
            <div className="group relative overflow-hidden rounded-2xl border border-border/70 bg-muted sm:col-span-2 lg:row-span-2">
              <img
                src="/images/campus-building.jpg"
                alt="School building and grounds on a sunny day"
                width={1400}
                height={933}
                loading="lazy"
                className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] sm:h-80 lg:h-full lg:min-h-[28rem]"
              />
              <Badge
                variant="secondary"
                className="absolute bottom-4 left-4 rounded-full bg-card/90 text-foreground shadow-soft backdrop-blur-sm"
              >
                School building & grounds
              </Badge>
            </div>
            {campusTiles.map((tile) => (
              <div
                key={tile.label}
                className="group relative overflow-hidden rounded-2xl border border-border/70 bg-muted"
              >
                <img
                  src={tile.src}
                  alt={tile.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="aspect-[4/3] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] lg:aspect-auto"
                />
                <Badge
                  variant="secondary"
                  className="absolute bottom-3 left-3 rounded-full bg-card/90 text-foreground shadow-soft backdrop-blur-sm"
                >
                  {tile.label}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions FAQ */}
      <section className="bg-card py-16 text-card-foreground sm:py-20 lg:py-24">
        <div className={cn(containerClass, "grid gap-10 lg:grid-cols-12 lg:gap-14")}>
          <div className="flex flex-col gap-6 lg:col-span-5">
            <SectionHeading
              eyebrow="Admissions FAQ"
              title="Questions parents ask before they visit."
              description="Quick answers about joining, touring, school hours, and fees. If yours isn’t here, admissions is one message away."
            />
            <Button asChild variant="cta" size="lg" className="self-start">
              <Link to="/contact">
                Ask admissions <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
          <div className="lg:col-span-7">
            <Accordion
              type="single"
              collapsible
              defaultValue="faq-0"
              className="rounded-2xl border border-border/80 bg-background/60 px-5 sm:px-7"
            >
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`faq-${index}`}
                  className="border-border/70 last:border-b-0"
                >
                  <AccordionTrigger className="py-5 text-left text-base font-bold hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-[15px] leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Admissions */}
      <section
        id="admissions"
        className="dark relative isolate scroll-mt-28 overflow-hidden bg-background py-16 text-foreground sm:py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-10 -z-10 size-[28rem] rounded-full bg-accent/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 right-0 -z-10 size-[24rem] rounded-full bg-foreground/10 blur-3xl"
        />
        <div className={cn(containerClass, "grid items-center gap-12 lg:grid-cols-12 lg:gap-14")}>
          <div className="flex flex-col gap-7 lg:col-span-6">
            <SectionHeading
              eyebrow="Admissions"
              title={`Ready to picture your child at ${SITE_NAME}?`}
              description="Tell us what matters to your family. An admissions adviser will help you understand the next step."
            />
            <ul className="flex flex-col gap-3.5">
              {admissionsChecklist.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-[15px] font-medium text-foreground"
                >
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                    <Check className="size-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Separator />
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Already planning a visit? Tell us your preferred day in the form and we will confirm
              a weekday campus tour.
            </p>
          </div>
          <div className="lg:col-span-6">
            <ContactForm compact />
          </div>
        </div>
      </section>
    </main>
  );
}
