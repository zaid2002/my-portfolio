import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface AnimatedOrbsProps {
  className?: string;
  /** Visual intensity preset. */
  variant?: "hero" | "section" | "contact";
}

/**
 * Slow-drifting, blurred gradient orbs that give a section ambient depth.
 * Performance: GPU-only transforms (x/y) on absolute layers — no layout thrash.
 */
export function AnimatedOrbs({ className, variant = "hero" }: AnimatedOrbsProps) {
  const intensity = {
    hero: { amber: 0.28, white: 0.07, soft: 0.18 },
    section: { amber: 0.12, white: 0.04, soft: 0.08 },
    contact: { amber: 0.22, white: 0.06, soft: 0.14 },
  }[variant];

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <motion.div
        className="absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full will-change-transform"
        style={{
          background: `radial-gradient(circle, rgba(245,158,11,${intensity.amber}) 0%, rgba(245,158,11,0) 70%)`,
          filter: "blur(80px)",
        }}
        animate={{
          x: [0, 60, 30, 0],
          y: [0, 40, 80, 0],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-12rem] top-[10%] h-[440px] w-[440px] rounded-full will-change-transform"
        style={{
          background: `radial-gradient(circle, rgb(var(--ambient-tint) / ${intensity.white}) 0%, rgb(var(--ambient-tint) / 0) 70%)`,
          filter: "blur(70px)",
        }}
        animate={{
          x: [0, -50, -20, 0],
          y: [0, 60, 30, 0],
        }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-[40%] bottom-[-8rem] h-[380px] w-[380px] rounded-full will-change-transform"
        style={{
          background: `radial-gradient(circle, rgba(245,158,11,${intensity.soft}) 0%, rgba(245,158,11,0) 70%)`,
          filter: "blur(60px)",
        }}
        animate={{
          x: [0, -30, 40, 0],
          y: [0, -30, -10, 0],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

/**
 * A single thin diagonal beam that sweeps across periodically — adds
 * a subtle "light source" feel in dark hero sections.
 */
export function BeamSweep({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <motion.div
        className="absolute -top-1/2 left-1/2 h-[200%] w-[2px] origin-top"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(245,158,11,0.4) 40%, rgba(245,158,11,0.6) 50%, rgba(245,158,11,0.4) 60%, transparent 100%)",
          filter: "blur(1px)",
          rotate: "18deg",
        }}
        initial={{ x: "-60vw", opacity: 0 }}
        animate={{ x: ["−60vw", "60vw"], opacity: [0, 1, 1, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatDelay: 7,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
