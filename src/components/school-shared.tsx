import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, MessageCircle, Send, X } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { PHONE_DISPLAY } from "@/lib/seo";
import { cn } from "@/lib/utils";

const fieldControlClass =
  "h-11 rounded-xl border-input bg-foreground/5 px-4 text-foreground shadow-none placeholder:text-muted-foreground/70 focus-visible:ring-2";

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="dark relative isolate overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 -z-10 size-[26rem] rounded-full bg-accent/20 blur-3xl"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
        <div className={image ? "lg:col-span-7" : "lg:col-span-9"}>
          <Badge
            variant="secondary"
            className="rounded-full border border-border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground"
          >
            {eyebrow}
          </Badge>
          <h1 className="mt-5 max-w-4xl text-balance text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {intro}
          </p>
          <Button asChild variant="cta" size="lg" className="mt-8">
            <Link to="/contact">
              Contact Admissions <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>
        {image && (
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-lift">
              <img
                src={image}
                alt={imageAlt ?? "School campus"}
                width={1280}
                height={900}
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function Section({
  eyebrow,
  title,
  children,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <section
      className={cn(
        "relative py-16 sm:py-20",
        dark ? "dark bg-background text-foreground" : "bg-background text-foreground",
      )}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
        <h2 className="mt-3 max-w-3xl text-balance text-3xl font-black leading-[1.08] tracking-tight sm:text-4xl">
          {title}
        </h2>
        <div className="mt-8 lg:mt-10">{children}</div>
      </div>
    </section>
  );
}

const classOptions = ["Creche", "Nursery", "Kindergarten", "Primary", "JHS", "Not sure yet"];

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Demo only: nothing is sent or stored.
    setSent(true);
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl border border-border bg-card/85 p-6 text-card-foreground shadow-lift backdrop-blur-md sm:p-8"
    >
      <FieldGroup className="gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="contact-name">Parent name</FieldLabel>
            <Input
              id="contact-name"
              required
              name="name"
              autoComplete="name"
              placeholder="Your name"
              className={fieldControlClass}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="contact-email">Email</FieldLabel>
            <Input
              id="contact-email"
              required
              type="email"
              name="email"
              autoComplete="email"
              placeholder="yourname@example.com"
              className={fieldControlClass}
            />
          </Field>
        </div>
        <Field>
          <FieldLabel htmlFor="contact-phone">Phone number</FieldLabel>
          <Input
            id="contact-phone"
            required
            type="tel"
            inputMode="tel"
            name="phone"
            autoComplete="tel"
            placeholder="+233 XX XXX XXXX"
            className={fieldControlClass}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="contact-class">Class of interest</FieldLabel>
          <Select name="class" defaultValue="Not sure yet">
            <SelectTrigger id="contact-class" className={cn(fieldControlClass, "w-full")}>
              <SelectValue placeholder="Choose a class" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {classOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
        {!compact && (
          <Field>
            <FieldLabel htmlFor="contact-message">How can we help?</FieldLabel>
            <Textarea
              id="contact-message"
              required
              name="message"
              rows={4}
              placeholder="Tell us about your child and what you would like to know."
              className={cn(fieldControlClass, "h-auto min-h-28 rounded-xl py-3")}
            />
          </Field>
        )}
        <Button type="submit" variant="cta" size="lg" className="w-full">
          <Send data-icon="inline-start" /> Send to Admissions
        </Button>
        {sent ? (
          <p
            role="status"
            className="flex items-center justify-center gap-2 text-sm font-semibold text-foreground"
          >
            <Check className="size-4 text-growth" /> Thank you — this is a demo enquiry and was
            not sent.
          </p>
        ) : (
          <p className="text-center text-xs text-muted-foreground">
            Prefer to talk? Call {PHONE_DISPLAY}.
          </p>
        )}
      </FieldGroup>
    </form>
  );
}

const answers = [
  ["How do I apply?", "Visit Admissions for the four-step application guide and enquiry form."],
  ["Can I tour the campus?", "Yes. Use Contact Admissions to request a weekday visit."],
  [
    "What ages do you serve?",
    "We welcome children from 18 months to 15 years, from Creche to JHS, and we are happy to help with class placement.",
  ],
] as const;

export function AdmissionsChat() {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState("Choose a common question below.");

  return (
    <div className="fixed bottom-20 right-4 z-40 hidden sm:block lg:bottom-6">
      {open && (
        <div className="mb-3 w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-border bg-popover p-4 text-popover-foreground shadow-lift">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-black">Admissions assistant</p>
              <p className="text-xs text-muted-foreground">Ask us anything</p>
            </div>
            <Button
              size="icon"
              variant="ghost"
              className="-mr-2 -mt-2 size-9"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              <X />
            </Button>
          </div>
          <div className="mt-4 rounded-xl bg-muted p-3 text-sm leading-relaxed">{answer}</div>
          <div className="mt-3 flex flex-col gap-2">
            {answers.map(([question, response]) => (
              <Button
                key={question}
                type="button"
                variant="outline"
                size="sm"
                className="h-auto justify-start whitespace-normal rounded-xl border-border bg-transparent px-3 py-2.5 text-left text-[13px] font-medium text-foreground hover:bg-secondary hover:text-foreground"
                onClick={() => setAnswer(response)}
              >
                {question}
              </Button>
            ))}
          </div>
        </div>
      )}
      <Button
        onClick={() => setOpen((value) => !value)}
        variant="cta"
        size="icon"
        className="ml-auto size-12 rounded-full shadow-lift"
        aria-label="Open admissions chat"
      >
        <MessageCircle />
      </Button>
    </div>
  );
}

export function StatGrid({ items, dark = false }: { items: Array<[string, string]>; dark?: boolean }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([value, label]) => (
        <div
          key={label}
          className={cn(
            "rounded-2xl border border-border bg-card p-5 text-card-foreground",
            dark ? "shadow-none" : "shadow-soft",
          )}
        >
          <dt className="text-3xl font-black tracking-tight">{value}</dt>
          <dd className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
            {label}
          </dd>
        </div>
      ))}
    </dl>
  );
}
