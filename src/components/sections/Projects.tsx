import { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { Section } from "@/components/common/Section";
import { Reveal } from "@/components/common/Reveal";
import { SpotlightCard } from "@/components/common/SpotlightCard";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section
      id="work"
      eyebrow="Selected Work"
      title="Recent projects I'm proud of."
      description="A small slice of what I've shipped — for early-stage founders, design-led product teams, and a few of my own ideas."
    >
      {/* Featured grid — balanced for 2 cards, bento for more */}
      <div
        className={cn(
          "grid gap-4 lg:gap-6",
          featured.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-5"
        )}
      >
        {featured.map((p, i) => (
          <Reveal
            key={p.id}
            delay={i * 0.08}
            className={cn(
              featured.length === 2
                ? ""
                : i === 0
                  ? "lg:col-span-3"
                  : "lg:col-span-2",
              "min-h-[340px]"
            )}
          >
            <ProjectCard
              project={p}
              featured
              size={featured.length === 2 || i === 0 ? "xl" : "md"}
            />
          </Reveal>
        ))}
      </div>

      {/* Remaining grid */}
      {rest.length > 0 && (
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:mt-6 lg:grid-cols-2 lg:gap-6">
          {rest.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06}>
              <ProjectCard project={p} size="md" />
            </Reveal>
          ))}
        </div>
      )}

      {/* "More on GitHub" callout */}
      <Reveal delay={0.15}>
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)]/40 p-6 md:flex-row md:items-center md:p-8 lg:mt-10">
          <div>
            <p className="text-sm text-[var(--color-muted)]">
              More experiments, side projects, and OSS contributions live on my
              GitHub.
            </p>
            <p className="mt-1 font-mono text-xs text-[var(--color-muted-foreground)]">
              github.com/zaid2002
            </p>
          </div>
          <a
            href="https://github.com/zaid2002"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-2)] px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-[var(--color-subtle)]"
          >
            Explore on GitHub
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </Reveal>
    </Section>
  );
}

function ProjectCard({
  project,
  size = "md",
  featured = false,
}: {
  project: (typeof projects)[number];
  size?: "md" | "xl";
  featured?: boolean;
}) {
  const isAmber = project.accent === "amber";
  // Mobile-only: tap the card to toggle its rotating glow border.
  const [glowing, setGlowing] = useState(false);
  return (
    <SpotlightCard
      className={cn("tap-glow h-full", glowing && "is-glowing")}
      onClick={() => setGlowing((g) => !g)}
      spotlightColor={
        isAmber
          ? "rgba(245, 158, 11, 0.16)"
          : "rgb(var(--ambient-tint) / 0.06)"
      }
    >
      <article
        className={cn(
          "group flex h-full flex-col p-6 md:p-8",
          size === "xl" && "md:p-10"
        )}
      >
        {/* Top meta */}
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 font-mono text-xs text-[var(--color-muted-foreground)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
            {project.year} · {project.role}
          </span>
          {(project.badge || featured) && (
            <span className="rounded-full border border-[var(--color-accent-ring)] bg-[var(--color-accent-soft)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-accent-hover)]">
              {project.badge || "Featured"}
            </span>
          )}
        </div>

        {/* Visual placeholder — pure gradient with title */}
        <div
          className={cn(
            "relative mt-5 overflow-hidden rounded-xl border border-[var(--color-border)]",
            size === "xl" ? "aspect-[16/9]" : "aspect-[16/10]"
          )}
        >
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            loading="lazy"
            decoding="async"
          />
          {/* Tint + readability overlays on top of the photo */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background: isAmber
                ? "radial-gradient(ellipse at 20% 0%, rgba(245,158,11,0.28), transparent 55%), linear-gradient(180deg, rgba(10,10,10,0.15) 0%, rgba(10,10,10,0.85) 100%)"
                : "radial-gradient(ellipse at 20% 0%, rgba(255,255,255,0.10), transparent 55%), linear-gradient(180deg, rgba(10,10,10,0.15) 0%, rgba(10,10,10,0.85) 100%)",
            }}
          />
          <div className="absolute inset-0 flex items-end p-6">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-muted-foreground)]">
              {project.id}
            </div>
          </div>
          <div className="absolute right-6 top-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-subtle)]">
            preview
          </div>
        </div>

        {/* Title + tagline */}
        <div className="mt-6 flex flex-col gap-2">
          <h3
            className={cn(
              "font-medium tracking-tight text-foreground",
              size === "xl" ? "text-2xl md:text-3xl" : "text-xl"
            )}
          >
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
            {project.tagline}
          </p>
        </div>

        {/* Description (only on featured xl card) */}
        {size === "xl" && (
          <p className="mt-4 max-w-prose text-sm leading-relaxed text-[var(--color-muted-foreground)]">
            {project.description}
          </p>
        )}

        {/* Footer */}
        <div className="mt-6 flex flex-col gap-4 border-t border-[var(--color-border)] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <li
                key={t}
                className="inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-2)]/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-muted)]"
              >
                {t}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            {project.repoHref && (
              <a
                href={project.repoHref}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} repository`}
                className="inline-flex items-center gap-1.5 text-xs text-[var(--color-muted)] transition-colors hover:text-foreground"
              >
                <Github className="size-3.5" />
                Code
              </a>
            )}
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.title}`}
                className="inline-flex items-center gap-1.5 text-xs text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
              >
                Visit
                <ArrowUpRight className="size-3.5" />
              </a>
            )}
          </div>
        </div>
      </article>
    </SpotlightCard>
  );
}
