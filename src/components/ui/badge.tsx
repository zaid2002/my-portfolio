import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent" | "subtle" | "dot";
}

export function Badge({
  className,
  variant = "default",
  children,
  ...props
}: BadgeProps) {
  const styles = {
    default:
      "border border-[var(--color-border-strong)] bg-[var(--color-surface)]/60 text-[var(--color-muted)] backdrop-blur",
    accent:
      "border border-[var(--color-accent-ring)] bg-[var(--color-accent-soft)] text-[var(--color-accent-hover)]",
    subtle:
      "border border-transparent bg-white/5 text-[var(--color-muted)]",
    dot: "border border-[var(--color-border-strong)] bg-[var(--color-surface)]/60 text-[var(--color-muted)] backdrop-blur",
  }[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-tight",
        styles,
        className
      )}
      {...props}
    >
      {variant === "dot" && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </span>
      )}
      {children}
    </span>
  );
}
