import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  className?: string;
}

export function Marquee({ items, className }: MarqueeProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden",
        "before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-10 before:w-32 before:bg-gradient-to-r before:from-[var(--color-background)] before:to-transparent",
        "after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-10 after:w-32 after:bg-gradient-to-l after:from-[var(--color-background)] after:to-transparent",
        className
      )}
    >
      <div className="flex w-max animate-marquee gap-3 will-change-transform">
        {[...items, ...items].map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex items-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)]/60 px-5 py-2 font-mono text-sm text-[var(--color-muted)] backdrop-blur"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
