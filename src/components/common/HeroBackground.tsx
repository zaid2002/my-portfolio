import { AnimatedOrbs, BeamSweep } from "@/components/common/AnimatedOrbs";

// Deterministic particle field (no Math.random — stable across renders).
const PARTICLES = [
  { left: "12%", top: "24%", size: 3, delay: 0, dur: 7 },
  { left: "22%", top: "68%", size: 2, delay: 1.4, dur: 9 },
  { left: "34%", top: "40%", size: 4, delay: 2.1, dur: 8 },
  { left: "44%", top: "78%", size: 2, delay: 0.6, dur: 10 },
  { left: "58%", top: "30%", size: 3, delay: 1.9, dur: 7.5 },
  { left: "66%", top: "62%", size: 2, delay: 3.0, dur: 9.5 },
  { left: "74%", top: "20%", size: 4, delay: 0.9, dur: 8.5 },
  { left: "82%", top: "52%", size: 3, delay: 2.6, dur: 7 },
  { left: "90%", top: "36%", size: 2, delay: 1.2, dur: 11 },
  { left: "18%", top: "50%", size: 2, delay: 3.4, dur: 8 },
  { left: "50%", top: "16%", size: 3, delay: 2.3, dur: 9 },
  { left: "30%", top: "88%", size: 2, delay: 0.3, dur: 10 },
];

/**
 * Layered, living background for the hero — keeps the section from feeling
 * flat on smaller screens where the off-canvas orbs barely show.
 * Order (back → front): aurora glow → panning grid → drifting orbs →
 * light beam → floating particles → edge vignette.
 */
export function HeroBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Drifting amber aurora */}
      <div
        className="absolute -inset-[25%] animate-aurora opacity-90"
        style={{
          background:
            "radial-gradient(40% 50% at 30% 32%, rgba(245,158,11,0.24), transparent 70%)," +
            "radial-gradient(34% 44% at 74% 38%, rgba(255,255,255,0.07), transparent 70%)," +
            "radial-gradient(46% 56% at 56% 80%, rgba(245,158,11,0.14), transparent 72%)," +
            "radial-gradient(30% 40% at 88% 78%, rgba(251,191,36,0.10), transparent 70%)",
          filter: "blur(36px)",
        }}
      />

      {/* Static warm spotlight anchored top-center */}
      <div
        className="absolute left-1/2 top-0 h-[560px] w-[1100px] -translate-x-1/2 -translate-y-1/3"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(245,158,11,0.16) 0%, rgba(245,158,11,0.04) 35%, transparent 70%)",
        }}
      />

      {/* Slowly panning grid */}
      <div className="absolute inset-0 bg-grid animate-grid-pan mask-radial-fade opacity-80" />

      {/* Drifting blurred orbs + sweeping light beam */}
      <AnimatedOrbs variant="hero" />
      <BeamSweep />

      {/* Floating ambient particles */}
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-[var(--color-accent)] animate-hero-float"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
            boxShadow: "0 0 8px rgba(245,158,11,0.6)",
          }}
        />
      ))}

      {/* Edge vignette to keep focus centered */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 40%, transparent 55%, rgba(10,10,10,0.55) 100%)",
        }}
      />
    </div>
  );
}
