import { Section } from "@/components/common/Section";
import { Reveal } from "@/components/common/Reveal";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import {
  MapPin,
  Building2,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { AnimatedOrbs } from "@/components/common/AnimatedOrbs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import correctCloudLogo from "@/assets/correctcloud-logo.jpg";

export function Experience() {
  const current = experience[0];

  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I'm building right now."
      description="A focused role where I'm sharpening my craft and shipping at the speed of an enterprise team."
    >
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-3xl border border-[var(--color-border-strong)] bg-[var(--color-surface)]/40 p-8 md:p-12">
          <AnimatedOrbs variant="section" />
          <div className="bg-dot mask-radial-fade pointer-events-none absolute inset-0 opacity-60" />

          <div className="relative">
            {/* Top meta row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Badge variant="dot">
                <span className="text-[var(--color-muted)]">
                  Currently shipping
                </span>
              </Badge>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-muted-foreground)]">
                {current.period}
              </span>
            </div>

            {/* Header */}
            <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-center md:gap-6">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[var(--color-border-strong)] bg-white">
                <img
                  src={correctCloudLogo}
                  alt="Correct Cloud logo"
                  className="h-full w-full object-contain p-1.5"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div>
                <h3 className="text-2xl font-medium tracking-tight text-foreground md:text-3xl">
                  {current.role}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--color-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="size-3.5 text-[var(--color-accent)]" />
                    {current.company}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3.5 text-[var(--color-muted-foreground)]" />
                    {current.location}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
              {current.description}
            </p>

            {/* Achievements 2-column on desktop */}
            <ul className="mt-8 grid gap-x-8 gap-y-4 md:grid-cols-2">
              {current.achievements.map((a, i) => (
                <Reveal key={a} delay={i * 0.05} as="li" className="block">
                  <li className="flex items-start gap-3 text-sm text-[var(--color-muted)]">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--color-accent)]" />
                    <span>{a}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      {/* "What's next" follow-up card */}
      <Reveal delay={0.1}>
        <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-3xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)]/30 p-7 md:flex-row md:items-center md:p-10">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface-2)] text-[var(--color-accent)]">
              <Sparkles className="size-4" />
            </div>
            <div>
              <h4 className="text-base font-medium text-foreground md:text-lg">
                Open to what's next.
              </h4>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                Full-time roles, freelance, and collaborations welcome — your
                company could be here.
              </p>
            </div>
          </div>

          <Button asChild size="md" variant="outline">
            <a href={`mailto:${profile.email}`}>
              Reach out
              <ArrowUpRight className="size-4" />
            </a>
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
