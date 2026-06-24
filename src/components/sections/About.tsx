import { useState } from "react";
import { motion } from "motion/react";
import { Reveal } from "@/components/common/Reveal";
import { SpotlightCard } from "@/components/common/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import aboutImage from "@/assets/about-image.jpeg";
import {
  Code2,
  Sparkles,
  Gauge,
  Layers,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

const pillars = [
  {
    icon: Code2,
    title: "Engineering",
    body: "Strongly-typed JS/TS, modern build tooling, and a deep love for the platform. I write code that other developers want to read.",
  },
  {
    icon: Sparkles,
    title: "Design taste",
    body: "Typography, spacing, motion, and microcopy are part of every commit — not a final pass. Figma to pixel-perfect, every time.",
  },
  {
    icon: Gauge,
    title: "Performance",
    body: "Lighthouse-green by default. Routes that hydrate fast, transitions that feel instant, and image pipelines that just work.",
  },
  {
    icon: Layers,
    title: "Systems thinking",
    body: "I build component libraries and reusable patterns that scale — so the second page costs your team a fraction of the first.",
  },
];

export function About() {
  // Mobile-only: tap a pillar to toggle its rotating glow border.
  const [glowing, setGlowing] = useState<number | null>(null);

  return (
    <section id="about" className="relative py-20 md:py-24">
      <div className="container-page">
        {/* Bio (left) + Photo (right) */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Bio column */}
          <Reveal className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
              <span className="h-px w-6 bg-[var(--color-accent)]" />
              About
            </div>
            <h2 className="text-balance text-3xl font-medium tracking-tight text-foreground md:text-5xl">
              A frontend developer who treats{" "}
              <span className="text-[var(--color-accent)]">craft</span> as the
              product.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-muted)] md:text-lg">
              {profile.description}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--color-muted)]">
              Currently a Junior Developer Intern at Correct Cloud, where I'm
              leading the UI/UX redevelopment of enterprise education and
              cybersecurity platforms — turning Figma designs into reusable,
              accessible, production-ready components.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="md" variant="primary">
                <a href="#work">
                  See my work
                  <ArrowUpRight className="size-4" />
                </a>
              </Button>
              <Button asChild size="md" variant="outline">
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
                  Download résumé
                  <ArrowUpRight className="size-4" />
                </a>
              </Button>
            </div>
          </Reveal>

          {/* Photo column — right side, hidden on mobile */}
          <Reveal delay={0.1} className="hidden md:block lg:col-span-5">
            <PhotoCard />
          </Reveal>
        </div>

        {/* Pillars grid */}
        <div className="mt-20 grid gap-4 md:grid-cols-2 lg:gap-6">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <SpotlightCard
                className={cn(
                  "tap-glow h-full p-7",
                  glowing === i && "is-glowing"
                )}
                onClick={() => setGlowing((cur) => (cur === i ? null : i))}
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface-2)] text-[var(--color-accent)]">
                    <p.icon className="size-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-foreground">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                      {p.body}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PhotoCard() {
  return (
    <div className="relative isolate">
      {/* Halo glow */}
      <motion.div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[2rem] opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(245,158,11,0.35) 0%, rgba(245,158,11,0) 60%), radial-gradient(circle at 70% 80%, rgba(245,158,11,0.18) 0%, rgba(245,158,11,0) 60%)",
        }}
        animate={{ opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Photo frame */}
      <div className="relative overflow-hidden rounded-[1.75rem] border border-[var(--color-border-strong)] bg-[var(--color-surface-2)]">
        <div className="aspect-[4/5] w-full">
          <img
            src={aboutImage}
            alt={`${profile.name} — ${profile.role}`}
            className="h-full w-full object-cover object-top"
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* Top corner — monogram chip */}
        <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/80 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
          ZS · 2026
        </div>

        {/* Bottom gradient + meta overlay */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/85 via-black/40 to-transparent"
        />
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
          <Badge variant="dot">
            <span className="text-white/90">{profile.status}</span>
          </Badge>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/80 backdrop-blur">
            <MapPin className="size-3 text-[var(--color-accent)]" />
            Pune, IN
          </span>
        </div>
      </div>
    </div>
  );
}
