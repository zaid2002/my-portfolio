import * as React from "react";
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
} from "motion/react";

/**
 * Preloader — a fully self-contained, one-shot intro overlay.
 *
 * Adapted from the "Arc Preloader Hero" concept (21st.dev/@ruixenui) and
 * re-skinned to this portfolio's dark + amber theme. It is intentionally
 * ISOLATED: it renders as a `fixed` overlay above the already-rendered app,
 * touches no existing component, and removes itself from the DOM when done.
 *
 * Flow:  intro (cycle greetings) → reveal (amber-edged curtain lifts) → gone.
 *
 * Design notes:
 * - The curtain is filled with `--color-foreground` — the theme's INVERSE
 *   surface (light curtain in dark mode, dark curtain in light mode) — so the
 *   lift reveals a clear light↔dark contrast against the page. Greeting text
 *   uses `--color-background` to stay legible on that inverted surface.
 * - All motion is GPU-friendly: the curtain is an SVG path driven by a single
 *   MotionValue (no React re-render per frame); everything else animates
 *   transform/opacity only.
 * - Honours `prefers-reduced-motion`, read synchronously on first render so
 *   reduced-motion users never see a flash. Otherwise it plays on every load
 *   (including reloads).
 */

type Phase = "intro" | "reveal" | "done";

interface Greeting {
  text: string;
  /** `lang` hint aids screen-reader pronunciation + font shaping. */
  lang?: string;
}

const GREETINGS: Greeting[] = [
  { text: "Hello", lang: "en" },
  { text: "नमस्ते", lang: "hi" },
  { text: "Bonjour", lang: "fr" },
  { text: "こんにちは", lang: "ja" },
  { text: "Hola", lang: "es" },
];

const GREETING_HOLD = 900; // ms each greeting is held
const FINAL_PAUSE = 400; // ms extra hold on the last greeting
const REVEAL_DURATION = 1400; // ms for the curtain to lift

/** Synchronously decide the starting phase (avoids a first-frame flash). */
function initialPhase(): Phase {
  if (typeof window === "undefined") return "intro";
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return "done";
    }
  } catch {
    /* matchMedia can throw in rare environments — play normally */
  }
  return "intro";
}

export function Preloader() {
  const [phase, setPhase] = React.useState<Phase>(initialPhase);
  const [index, setIndex] = React.useState(0);

  // Single 0→1 progress drives the whole curtain — no per-frame React render.
  const progress = useMotionValue(0);

  // Curtain fill: an opaque cap hanging from the top whose lower edge is a
  // quadratic curve. progress 0 → covers the viewport; progress 1 → lifted off.
  const fillPath = useTransform(progress, (p: number) => {
    const edge = 110 - p * 140; // 110 (full cover) → -30 (lifted away)
    const control = edge + 25; // curve bulges downward at the centre
    return `M -5 -10 L 105 -10 L 105 ${edge} Q 50 ${control} -5 ${edge} Z`;
  });

  // The amber glowing leading edge that traces the lifting curve.
  const edgePath = useTransform(progress, (p: number) => {
    const edge = 110 - p * 140;
    const control = edge + 25;
    return `M -5 ${edge} Q 50 ${control} 105 ${edge}`;
  });

  // Fade the amber edge in at the start of the lift and out as it leaves.
  const edgeOpacity = useTransform(progress, [0, 0.06, 0.9, 1], [0, 1, 1, 0]);

  // Stay fully opaque until the lift actually begins (so the page is never
  // visible during the greetings), then dissolve so the page fades in.
  const fillOpacity = useTransform(progress, [0, 0.15, 1], [1, 1, 0]);

  // The ambient glow lives with the greetings; fade it out early in the lift.
  const glowOpacity = useTransform(progress, [0, 0.35], [0.6, 0]);

  // Reload restores the previous scroll position; since the preloader plays on
  // every load it must reveal the page at the very top. Do this behind the
  // opaque overlay so the reset is never visible. Skipped when there's no
  // overlay (reduced motion) to avoid hijacking the user's scroll.
  React.useLayoutEffect(() => {
    if (phase === "done") return;
    try {
      window.history.scrollRestoration = "manual";
    } catch {
      /* not supported — the scrollTo below still runs */
    }
    window.scrollTo(0, 0);
    // Intentionally run once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Greeting cycle → then hand off to the reveal.
  React.useEffect(() => {
    if (phase !== "intro") return;
    const isLast = index >= GREETINGS.length - 1;
    const delay = isLast ? GREETING_HOLD + FINAL_PAUSE : GREETING_HOLD;
    const t = window.setTimeout(() => {
      if (isLast) setPhase("reveal");
      else setIndex((i) => i + 1);
    }, delay);
    return () => window.clearTimeout(t);
  }, [phase, index]);

  // Drive the curtain lift, then retire.
  React.useEffect(() => {
    if (phase !== "reveal") return;
    const controls = animate(progress, 1, {
      duration: REVEAL_DURATION / 1000,
      ease: [0.83, 0, 0.17, 1], // easeInOutQuint — smooth, premium
      onComplete: () => setPhase("done"),
    });
    return () => controls.stop();
  }, [phase, progress]);

  const current = GREETINGS[Math.min(index, GREETINGS.length - 1)];

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="preloader"
          // Decorative: keep it out of the a11y tree; it traps no focus and is
          // removed the instant the reveal finishes, so the page is immediately
          // interactive for keyboard + AT users.
          aria-hidden
          role="presentation"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.4, 0, 0.2, 1] }}
          // Only intercept input while greetings are showing; once the lift
          // starts, let clicks fall through so nothing ever feels stuck.
          style={{ pointerEvents: phase === "intro" ? "auto" : "none" }}
          // No background here — coverage comes solely from the SVG curtain, so
          // the area below the lifting edge is transparent and reveals the page.
          className="fixed inset-0 z-100 overflow-hidden"
        >
          {/* Curtain + amber leading edge (painted first, sits beneath text) */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            <motion.path
              d={fillPath}
              style={{
                fill: "var(--color-foreground)",
                opacity: fillOpacity,
              }}
            />
            <motion.path
              d={edgePath}
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth={2}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{
                opacity: edgeOpacity,
                filter:
                  "drop-shadow(0 0 6px var(--color-accent)) drop-shadow(0 0 16px var(--color-accent-ring))",
              }}
            />
          </svg>

          {/* Soft amber ambient glow behind the wordmark */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[44vmax] w-[44vmax] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
            style={{
              opacity: glowOpacity,
              background:
                "radial-gradient(circle, var(--color-accent-soft), transparent 70%)",
            }}
          />

          {/* Cycled multilingual greeting */}
          <div className="absolute inset-0 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {phase === "intro" && current && (
                <motion.span
                  key={`${index}-${current.text}`}
                  lang={current.lang}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  // Inverted base (page background colour) fading into the amber
                  // accent — legible on the foreground-coloured surface in both
                  // themes while keeping the brand accent.
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, var(--color-background) 0%, var(--color-background) 58%, var(--color-accent) 128%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    WebkitTextFillColor: "transparent",
                  }}
                  className="select-none px-6 text-center text-5xl font-medium tracking-tight sm:text-6xl md:text-7xl"
                >
                  {current.text}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Preloader;
