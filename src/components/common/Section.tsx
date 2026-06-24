import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  id?: string;
  eyebrow?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  containerClassName?: string;
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  containerClassName,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative py-20 md:py-24", className)}
      {...props}
    >
      <div className={cn("container-page", containerClassName)}>
        {(eyebrow || title || description) && (
          <header
            className={cn(
              "mb-14 max-w-2xl md:mb-20",
              align === "center" && "mx-auto text-center"
            )}
          >
            {eyebrow && (
              <div
                className={cn(
                  "mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]",
                )}
              >
                <span className="h-px w-6 bg-[var(--color-accent)]" />
                {eyebrow}
              </div>
            )}
            {title && (
              <h2 className="text-balance text-3xl font-medium tracking-tight text-foreground md:text-5xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 max-w-xl text-balance text-base leading-relaxed text-[var(--color-muted)] md:text-lg">
                {description}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
