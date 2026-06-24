import { ArrowUpRight, Mail, Github, Linkedin, Phone } from "lucide-react";
import { Section } from "@/components/common/Section";
import { Reveal } from "@/components/common/Reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GridBackground } from "@/components/common/GridBackground";
import { AnimatedOrbs } from "@/components/common/AnimatedOrbs";
import { profile } from "@/data/profile";

const channels = [
  { label: "GitHub", href: profile.socials.github, icon: Github },
  { label: "LinkedIn", href: profile.socials.linkedin, icon: Linkedin },
  { label: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, "")}`, icon: Phone },
];

export function Contact() {
  return (
    <Section id="contact" className="pb-28">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-[var(--color-border-strong)] bg-[var(--color-surface)]/40 p-6 sm:p-10 md:p-16 noise">
          <AnimatedOrbs variant="contact" />
          <GridBackground variant="dot" fade="radial" />

          <div className="relative flex flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Badge variant="dot">
                <span className="text-[var(--color-muted)]">
                  {profile.status}
                </span>
              </Badge>
              <h2 className="mt-5 text-balance text-4xl font-medium tracking-tight md:text-6xl">
                Let's build something{" "}
                <span className="text-[var(--color-accent)]">worth shipping.</span>
              </h2>
              <p className="mt-5 max-w-xl text-balance text-base leading-relaxed text-[var(--color-muted)] md:text-lg">
                Whether you're hiring, contracting, or have an idea you want to
                bring to the web — I'd love to hear what you're working on.
              </p>

              <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  asChild
                  size="lg"
                  variant="primary"
                  className="w-full min-w-0 sm:w-auto"
                >
                  <a href={`mailto:${profile.email}`}>
                    <Mail className="size-4" />
                    <span className="truncate">{profile.email}</span>
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
                    Download résumé
                    <ArrowUpRight className="size-4" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="w-full max-w-sm lg:w-auto">
              <div className="surface-card-strong rounded-2xl p-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-muted-foreground)]">
                  Elsewhere
                </p>
                <ul className="mt-4 divide-y divide-[var(--color-border)]">
                  {channels.map((c) => (
                    <li key={c.label}>
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                        className="group flex items-center justify-between py-3 text-sm text-[var(--color-muted)] transition-colors hover:text-foreground"
                      >
                        <span className="inline-flex items-center gap-3">
                          <c.icon className="size-4" />
                          {c.label}
                        </span>
                        <ArrowUpRight className="size-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-4 text-xs text-[var(--color-muted-foreground)]">
                Based in {profile.location.split(" · ")[0]} · Available worldwide
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
