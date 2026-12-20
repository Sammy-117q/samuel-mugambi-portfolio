import Section from '@/components/Section';
import { education, timeline } from '@/data/portfolio';
import { useInView } from '@/hooks/useInView';

export default function Experience() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <Section
      id="experience"
      index="05"
      label="Experience and education"
      title="Where the work has happened."
      intro={
        <p>
          Kept deliberately factual: only work and study that can be verified. This section is
          structured so new roles, certifications and training can be added as they happen.
        </p>
      }
    >
      <div
        ref={ref}
        className={`animate-rise ${inView ? 'is-visible' : ''} grid gap-14 md:grid-cols-2 md:gap-20`}
      >
        <div>
          <h3 className="rule-label mb-6">Experience</h3>
          <ol className="space-y-10">
            {timeline.map((item) => (
              <li key={item.title} className="relative border-l border-ink-700 pl-6">
                <span
                  className="absolute -left-[3.5px] top-2 h-[7px] w-[7px] rounded-full bg-amber-signal"
                  aria-hidden="true"
                />
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-bone-500">
                  {item.period}
                </p>
                <h4 className="mt-2 font-display text-xl font-medium tracking-tight text-bone-50">
                  {item.title}
                </h4>
                <p className="mt-1 text-[13px] text-bone-400">
                  {item.org} · {item.location}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {item.points.map((p) => (
                    <li key={p} className="text-[14px] leading-relaxed text-bone-300">
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className="mt-8 border-t border-ink-800 pt-5 font-mono text-[11px] leading-relaxed text-bone-500">
            Certifications: none listed yet — this section updates as they are earned.
          </p>
        </div>

        <div>
          <h3 className="rule-label mb-6">Education</h3>
          <ol className="space-y-10">
            {education.map((item) => (
              <li key={item.title} className="relative border-l border-ink-700 pl-6">
                <span
                  className="absolute -left-[3.5px] top-2 h-[7px] w-[7px] rounded-full bg-bone-400"
                  aria-hidden="true"
                />
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-bone-500">
                  {item.period}
                </p>
                <h4 className="mt-2 font-display text-xl font-medium tracking-tight text-bone-50">
                  {item.title}
                </h4>
                <p className="mt-1 text-[13px] text-bone-400">{item.org}</p>
                <ul className="mt-4 space-y-2.5">
                  {item.points.map((p) => (
                    <li key={p} className="text-[14px] leading-relaxed text-bone-300">
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
