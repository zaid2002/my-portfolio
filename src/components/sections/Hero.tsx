import * as React from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from "motion/react";
import { ArrowUpRight, Sparkles, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GridBackground, AmberSpotlight } from "@/components/common/GridBackground";
import { HeroBackground } from "@/components/common/HeroBackground";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import heroImage from "@/assets/profile-image-full.jpeg";
import heroImageMobile from "@/assets/profile-image-half.jpeg";

const headline = profile.role.split(" ");

// Fraction of the section's scroll over which the media finishes expanding.
const EXPAND_END = 0.6;
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function getViewport() {
  if (typeof window === "undefined") return { w: 1280, h: 800 };
  return { w: window.innerWidth, h: window.innerHeight };
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [vp, setVp] = useState(getViewport);
  const [introH, setIntroH] = useState(260);

  useEffect(() => {
    const onResize = () => setVp(getViewport());
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Measure the intro's natural height so it can collapse cleanly out of flow.
  useLayoutEffect(() => {
    const measure = () => {
      if (introRef.current) setIntroH(introRef.current.offsetHeight);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [vp.w]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Collapsed "pill" vs. expanded "banner" dimensions, clamped to the viewport.
  // The expanded banner is taller now that the intro collapses to free space.
  // `vp.h - 256` reserves room so the centered block clears the navbar on top
  // and keeps the CTAs on-screen at the bottom (symmetric centering).
  const maxW = Math.min(1080, vp.w - 48);
  const maxH = Math.min(vp.h * 0.7, 640, vp.h - 288);
  const collapsedW = Math.min(maxW, Math.max(260, vp.w * 0.32));
  const collapsedH = Math.min(maxH, Math.max(160, vp.h * 0.22));

  // Re-mapped progress that completes at EXPAND_END (stays pinned afterwards).
  const ep = (s: number) => clamp01(s / EXPAND_END);

  const width = useTransform(scrollYProgress, (s) =>
    lerp(collapsedW, maxW, ep(s))
  );
  const height = useTransform(scrollYProgress, (s) =>
    lerp(collapsedH, maxH, ep(s))
  );
  const radiusN = useTransform(scrollYProgress, (s) => lerp(160, 24, ep(s)));
  const radius = useMotionTemplate`${radiusN}px`;
  // Gentle counter-zoom so the photo settles as the frame opens up.
  const imageScale = useTransform(scrollYProgress, (s) => lerp(1.4, 1, ep(s)));

  // As the media takes over, the intro fades out AND collapses its height so
  // the banner can grow taller and the CTAs stay on-screen (no clipping).
  // Opacity reaches 0 before the height fully collapses, so the text never
  // appears to clip — it's already invisible while the space is reclaimed.
  const introOpacity = useTransform(scrollYProgress, [0, 0.38], [1, 0]);
  const introHeight = useTransform(scrollYProgress, (s) =>
    lerp(introH, 0, ep(s))
  );
  const captionOpacity = useTransform(scrollYProgress, [0.34, 0.62], [0, 1]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);

  // The pinned scroll-expand needs vertical room. Phones (and short landscape
  // viewports) get a clean, natural-flow hero instead — no clipping.
  const isCompact = vp.w < 768 || vp.h < 640;

  // --- Reduced motion: static, calm background. ---
  if (prefersReduced) {
    return (
      <StaticHero
        background={
          <>
            <GridBackground variant="grid" fade="radial" />
            <AmberSpotlight />
          </>
        }
      />
    );
  }

  // --- Phones / short viewports: natural flow with the lively background. ---
  if (isCompact) {
    return <StaticHero background={<HeroBackground />} />;
  }

  // --- Tablet / desktop: pinned "Scroll & Roll" expanding media. ---
  return (
    <section ref={sectionRef} id="top" className="relative h-[260vh]">
      {/* Pinned viewport that the scroll drives. */}
      <div className="sticky top-0 isolate flex h-svh flex-col items-center justify-center overflow-hidden">
        {/* Layered, animated background */}
        <HeroBackground />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--color-background)] to-transparent"
        />

        <div className="container-page relative flex flex-col items-center text-center">
          {/* Intro — fades out and collapses its height to free vertical space */}
          <motion.div
            style={{ opacity: introOpacity, height: introHeight }}
            className="w-full overflow-hidden"
          >
            <div ref={introRef} className="flex flex-col items-center pb-2">
              <Intro />
            </div>
          </motion.div>

          {/* Expanding "Scroll & Roll" media */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            style={{ width, height, borderRadius: radius }}
            className="relative mt-7 overflow-hidden border border-[var(--color-border-strong)] bg-[var(--color-surface-2)] shadow-2xl shadow-black/40 will-change-[width,height]"
          >
            <motion.img
              src={heroImage}
              alt={`${profile.name} — ${profile.role}`}
              style={{ scale: imageScale, objectPosition: "30% 40%" }}
              className="h-full w-full object-cover"
              draggable={false}
            />

            {/* Legibility scrims — bottom for the name, right for the statement */}
            <motion.div
              aria-hidden
              style={{ opacity: captionOpacity }}
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"
            />
            <motion.div
              aria-hidden
              style={{ opacity: captionOpacity }}
              className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/72 via-black/25 to-transparent"
            />

            {/* Right-side statement — fills the negative space on the wall */}
            <motion.div
              style={{ opacity: captionOpacity }}
              className="pointer-events-none absolute inset-y-0 right-0 flex w-1/2 flex-col items-end justify-center pr-6 text-right md:pr-10 lg:pr-14"
            >
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/55 md:text-xs">
                What I build
                <span className="h-px w-6 bg-white/30" />
              </div>
              <h2 className="mt-3 max-w-lg text-balance text-2xl font-medium leading-tight text-white md:text-3xl lg:text-4xl">
                Delivering modern web experiences through intuitive interfaces,
                optimized performance, and attention to every user interaction.
              </h2>
              <p className="mt-3 hidden max-w-xs text-sm leading-relaxed text-white/70 sm:block md:max-w-sm md:text-base">
                Enterprise platforms built with Vue, Angular &amp; React.
              </p>
            </motion.div>

            {/* Name + location (bottom-left) */}
            <motion.div
              style={{ opacity: captionOpacity }}
              className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5 text-left md:p-7"
            >
              <ImageCaption />
            </motion.div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          >
            <Ctas className="mt-7" />
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          style={{ opacity: cueOpacity }}
          className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-[0.18em] text-[var(--color-muted-foreground)] md:inline-flex"
        >
          <span>Scroll to expand</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="text-[var(--color-accent)]"
          >
            ↓
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Natural-flow hero used on phones, short viewports, and reduced-motion.
 * No pinning, no clipping — the image is a responsive banner.
 */
function StaticHero({ background }: { background: React.ReactNode }) {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden pb-16 pt-28 sm:pt-32"
    >
      {background}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--color-background)] to-transparent"
      />

      <div className="container-page relative flex flex-col items-center text-center">
        <Intro />

        {/* Responsive image banner */}
        <div className="relative mt-8 w-full max-w-[1080px] overflow-hidden rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-surface-2)] shadow-2xl shadow-black/40 sm:rounded-3xl">
          <img
            src={heroImageMobile}
            alt={`${profile.name} — ${profile.role}`}
            className="aspect-[4/5] w-full object-cover sm:aspect-[16/10] md:aspect-[16/9]"
            style={{ objectPosition: "center 25%" }}
            loading="eager"
            decoding="async"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-4 text-left sm:p-6">
            <ImageCaption />
          </div>
        </div>

        <Ctas className="mt-8" />
      </div>
    </section>
  );
}

/** Role · name + location chip overlaid on the image. */
function ImageCaption() {
  return (
    <>
      <div>
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/60">
          {profile.role}
        </div>
        <div className="mt-1 text-lg font-medium text-white md:text-2xl">
          {profile.name}
        </div>
      </div>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/80 backdrop-blur">
        <MapPin className="size-3 text-[var(--color-accent)]" />
        Pune, IN
      </span>
    </>
  );
}

/** Badge + headline + tagline — the static intro above the media. */
function Intro() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <Badge variant="dot" className="px-3.5">
          <span className="text-[var(--color-muted)]">{profile.status}</span>
        </Badge>
      </motion.div>

      <h1 className="mt-4 text-balance text-3xl font-medium leading-[1.05] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
        <motion.span
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
          className="block text-gradient-mono"
        >
          {profile.name}.
        </motion.span>
        <span className="mt-1.5 block">
          {headline.map((word, i) => (
            <motion.span
              key={`${word}-${i}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.15 + i * 0.08,
              }}
              className="mx-1.5 inline-block text-gradient-amber"
            >
              {word}
            </motion.span>
          ))}
        </span>
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
        className="mt-4 max-w-2xl text-balance text-base leading-relaxed text-[var(--color-muted)] md:text-lg lg:text-xl"
      >
        Delivering modern web experiences through intuitive interfaces,
        optimized performance, and attention to every user interaction.
      </motion.p>
    </>
  );
}

function Ctas({ className = "" }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center",
        className
      )}
    >
      <Button asChild size="lg" variant="primary" className="w-full sm:w-auto">
        <a href="#work">
          View selected work
          <ArrowUpRight className="size-4" />
        </a>
      </Button>
      <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
        <a href="#contact">
          <Sparkles className="size-4" />
          Start a project
        </a>
      </Button>
    </div>
  );
}
