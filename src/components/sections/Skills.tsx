import { Section } from "@/components/common/Section";
import { Reveal } from "@/components/common/Reveal";
import { Marquee } from "@/components/common/Marquee";
import { skillCategories, techMarquee } from "@/data/skills";

export function Skills() {
  return (
    <Section
      id="stack"
      eyebrow="Stack"
      title="The toolkit behind the work."
      description="A practical set of tools I use to ship — chosen for ergonomics, longevity, and the speed they let me hand things over to a team."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
        {skillCategories.map((cat, i) => (
          <Reveal key={cat.title} delay={i * 0.06}>
            <div className="border-shine surface-card rounded-2xl p-7 transition-[border-color,box-shadow] duration-300 hover:border-[var(--color-border-strong)] hover:shadow-[0_0_34px_-8px_rgba(245,158,11,0.3)]">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-base font-medium tracking-tight text-foreground">
                  {cat.title}
                </h3>
                <span className="font-mono text-xs text-[var(--color-muted-foreground)]">
                  0{i + 1}
                </span>
              </div>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                {cat.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-2)]/60 px-3 py-1 font-mono text-xs text-[var(--color-muted)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Marquee strip */}
      <div className="mt-14">
        <Marquee items={techMarquee} />
      </div>
    </Section>
  );
}
