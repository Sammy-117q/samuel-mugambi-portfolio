import Section from '@/components/Section';
import { capabilities } from '@/data/portfolio';
import { useInView } from '@/hooks/useInView';

function CapabilityCard({
  capability,
}: {
  capability: (typeof capabilities)[number];
}) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`animate-rise ${inView ? 'is-visible' : ''} group relative border border-ink-800 bg-ink-900/40 p-6 transition-colors duration-300 hover:border-bone-500/50 hover:bg-ink-850 md:p-8`}
    >
      <div className="mb-8 flex items-baseline justify-between">
        <span className="font-mono text-[11px] text-amber-signal">{capability.number}</span>
        <span
          className="h-px w-10 bg-ink-600 transition-all duration-300 group-hover:w-16 group-hover:bg-amber-signal/60"
          aria-hidden="true"
        />
      </div>
      <h3 className="font-display text-xl font-medium tracking-tight text-bone-50">
        {capability.title}
      </h3>
      <p className="mt-3 text-[14px] leading-relaxed text-bone-400">{capability.description}</p>
      <ul className="mt-6 space-y-2 border-t border-ink-800 pt-5">
        {capability.points.map((p) => (
          <li key={p} className="flex items-baseline gap-2.5 font-mono text-[12px] text-bone-400">
            <span className="text-amber-signal/70">+</span>
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Capabilities() {
  return (
    <Section
      id="capabilities"
      index="03"
      label="Beyond projects"
      title="What I can build for a team or client."
      intro={
        <p>
          A project list shows what I have done. This is what I can do next — the work I am
          equipped to take on, stated in terms of deliverables rather than enthusiasm.
        </p>
      }
    >
      <div className="grid gap-px bg-ink-800 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((c) => (
          <CapabilityCard key={c.number} capability={c} />
        ))}
      </div>
    </Section>
  );
}
