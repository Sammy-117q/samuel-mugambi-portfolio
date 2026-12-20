import Section from '@/components/Section';
import { skillCategories } from '@/data/portfolio';
import { useInView } from '@/hooks/useInView';

function Category({
  category,
  flip,
}: {
  category: (typeof skillCategories)[number];
  flip: boolean;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`animate-rise ${inView ? 'is-visible' : ''} grid gap-6 border-t border-ink-800 py-10 md:grid-cols-[220px_1fr] md:gap-12`}
    >
      <div className={flip ? 'md:pt-1' : ''}>
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[11px] text-amber-signal">{category.number}</span>
          <h3 className="font-display text-xl font-medium tracking-tight text-bone-50">
            {category.title}
          </h3>
        </div>
        <p className="mt-3 text-[13px] leading-relaxed text-bone-500">{category.summary}</p>
      </div>

      <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
        {category.skills.map((s) => (
          <div key={s.name} className="group border-b border-ink-800 pb-4">
            <dt className="flex items-baseline justify-between gap-3">
              <span className="text-[14px] font-medium text-bone-100 transition-colors group-hover:text-amber-soft">
                {s.name}
              </span>
              <span
                className="h-px flex-1 bg-ink-700 transition-colors group-hover:bg-amber-signal/40"
                aria-hidden="true"
              />
            </dt>
            <dd className="mt-1.5 text-[13px] leading-relaxed text-bone-400">{s.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Expertise() {
  return (
    <Section
      id="expertise"
      index="02"
      label="Technical expertise"
      title="What I work with, and what I can actually do with it."
      intro={
        <p>
          No wall of logos. Skills mean something only in the context of what they have been
          used to build — each of these has shipped in a real project, or is actively exercised
          in the work above.
        </p>
      }
    >
      <div>
        {skillCategories.map((c, i) => (
          <Category key={c.id} category={c} flip={i % 2 === 1} />
        ))}
      </div>
    </Section>
  );
}
