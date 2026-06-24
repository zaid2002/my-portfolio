import { cn } from "@/lib/utils";

interface GridBackgroundProps {
  className?: string;
  variant?: "grid" | "dot";
  fade?: "radial" | "bottom" | "none";
}

export function GridBackground({
  className,
  variant = "grid",
  fade = "radial",
}: GridBackgroundProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0",
        variant === "grid" ? "bg-grid" : "bg-dot",
        fade === "radial" && "mask-radial-fade",
        fade === "bottom" && "mask-bottom-fade",
        className
      )}
    />
  );
}

export function AmberSpotlight({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute left-1/2 top-0 h-[520px] w-[1100px] -translate-x-1/2 -translate-y-1/3",
        className
      )}
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(245,158,11,0.18) 0%, rgba(245,158,11,0.05) 35%, transparent 70%)",
      }}
    />
  );
}
