import * as React from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#work" },
  { label: "Experience", href: "#experience" },
];

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState<string>("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the section currently crossing the upper-middle band.
  React.useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const spring = { type: "spring", stiffness: 380, damping: 32 } as const;

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="container-page pt-4 md:pt-5">
        <nav
          className={cn(
            "relative flex h-14 items-center justify-between rounded-full px-3 pl-4 transition-[background-color,box-shadow] duration-300",
            scrolled ? "glass-panel-strong" : "glass-panel"
          )}
        >
          {/* Scroll progress bar, clipped to the pill */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden rounded-full">
            <motion.div
              aria-hidden
              style={{ scaleX }}
              className="h-full w-full origin-left bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent"
            />
          </div>

          {/* Logo */}
          <a
            href="#top"
            className="group relative flex items-center gap-2.5 text-sm font-medium tracking-tight"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-accent)] text-black shadow-[0_0_18px_-2px_var(--color-accent-ring)] transition-transform duration-300 group-hover:scale-105">
              <span className="font-mono text-sm font-bold">Z</span>
            </span>
            <span className="hidden sm:inline">{profile.name}</span>
          </a>

          {/* Desktop links with animated active pill */}
          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <li key={link.href} className="relative">
                  <a
                    href={link.href}
                    className={cn(
                      "relative z-10 inline-flex rounded-full px-3.5 py-1.5 text-sm transition-colors duration-200",
                      isActive
                        ? "text-foreground"
                        : "text-[var(--color-muted)] hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={spring}
                        className="absolute inset-0 -z-10 rounded-full border border-[var(--glass-border)] bg-[var(--hover-surface)]"
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right cluster */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              asChild
              size="sm"
              variant="primary"
              className="hidden md:inline-flex"
            >
              <a href="#contact">
                Get in touch
                <ArrowUpRight className="size-3.5" />
              </a>
            </Button>
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((s) => !s)}
              className="glass-panel inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-transform active:scale-95 md:hidden"
            >
              <AnimatePresence initial={false} mode="wait">
                <motion.span
                  key={open ? "close" : "open"}
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                >
                  {open ? <X className="size-4" /> : <Menu className="size-4" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="container-page mt-2 md:hidden"
          >
            <div className="glass-panel-strong rounded-2xl p-4">
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive = active === link.href.slice(1);
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-3 py-3 text-base transition-colors",
                          isActive
                            ? "bg-[var(--hover-surface)] text-foreground"
                            : "text-[var(--color-muted)] hover:bg-[var(--hover-surface)] hover:text-foreground"
                        )}
                      >
                        {link.label}
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-2 border-t border-[var(--glass-border)] pt-3">
                <Button asChild size="md" variant="primary" className="w-full">
                  <a href="#contact" onClick={() => setOpen(false)}>
                    Get in touch
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
