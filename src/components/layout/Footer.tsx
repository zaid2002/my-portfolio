import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";

const socials = [
  { label: "GitHub", href: profile.socials.github, icon: Github },
  { label: "LinkedIn", href: profile.socials.linkedin, icon: Linkedin },
];

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--color-border)]">
      <div className="container-page py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--color-accent)] font-mono text-xs font-bold text-black">
                Z
              </span>
              {profile.name}
            </div>
            <p className="mt-3 max-w-md text-sm text-[var(--color-muted-foreground)]">
              {profile.tagline} Currently {profile.status.toLowerCase()}.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 text-sm text-[var(--color-muted)] transition-colors hover:text-foreground"
            >
              <Mail className="size-4" />
              {profile.email}
            </a>
            <ul className="flex items-center gap-1">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-muted)] transition-colors hover:border-[var(--color-border-strong)] hover:text-foreground"
                  >
                    <s.icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-muted-foreground)] md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono">
            Designed and built with care · {profile.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
