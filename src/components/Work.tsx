import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Section from '@/components/Section';
import { projects, type Project } from '@/data/portfolio';
import { useInView } from '@/hooks/useInView';

function TerminalPreview({ preview }: { preview: { label: string; lines: string[] }[] }) {
  const [activeTab, setActiveTab] = useState(0);
  const panel = preview[activeTab];

  return (
    <div className="flex h-full flex-col border-l border-ink-700">
      <div className="flex flex-wrap" role="tablist" aria-label="Project details">
        {preview.map((p, i) => (
          <button
            key={p.label}
            type="button"
            role="tab"
            aria-selected={i === activeTab}
            onClick={() => setActiveTab(i)}
            className={`border-b border-r border-ink-700 px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
              i === activeTab
                ? 'bg-ink-800 text-amber-signal'
                : 'bg-transparent text-bone-500 hover:text-bone-200'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div
        className="flex-1 bg-ink-900 p-5 font-mono text-[12px] leading-[1.7] text-bone-300"
        role="tabpanel"
      >
        {panel.lines.map((line, i) => (
          <div key={i} className={line.startsWith('--') ? 'text-bone-500' : ''}>
            {line === '' ? '\u00A0' : line}
          </div>
        ))}
      </div>
    </div>
  );
}

function FeaturedProject({ project, flip }: { project: Project; flip: boolean }) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <article ref={ref} className="border-t border-ink-800 first:border-t-0">
      <div
        className={`animate-rise ${inView ? 'is-visible' : ''} grid gap-0 lg:grid-cols-2`}
      >
        <div className={`py-12 lg:py-16 ${flip ? 'lg:order-2 lg:pl-14' : 'lg:pr-14'}`}>
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <span className="index-number">{project.number}</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-bone-500">
              {project.year}
            </span>
          </div>

          <h3 className="font-display text-3xl font-medium tracking-tight text-bone-50 md:text-4xl">
            {project.name}
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-amber-soft">{project.tagline}</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-bone-500">
            {project.status}
          </p>

          <p className="mt-6 text-body text-[15px]">{project.overview}</p>

          <div className="mt-10 space-y-8">
            <div>
              <h4 className="rule-label mb-3">The problem</h4>
              <p className="text-[14px] leading-relaxed text-bone-300">{project.problem}</p>
            </div>

            <div>
              <h4 className="rule-label mb-3">What I built</h4>
              <ul className="space-y-2.5">
                {project.contribution.map((c) => (
                  <li key={c} className="flex gap-3 text-[14px] leading-relaxed text-bone-300">
                    <span className="mt-[9px] inline-block h-1 w-1 shrink-0 rounded-full bg-amber-signal" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10">
            <h4 className="rule-label mb-3">Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <span
                  key={t}
                  className="border border-ink-700 px-2.5 py-1 font-mono text-[11px] text-bone-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-bone-50 px-4 py-2.5 text-[12px] font-medium uppercase tracking-[0.14em] text-ink-950 transition-colors hover:bg-amber-soft"
              >
                Live application
                <ArrowUpRight size={13} strokeWidth={2} />
              </a>
            ) : null}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="link-underline inline-flex items-center gap-1.5 text-[13px] text-bone-300 hover:text-bone-50"
            >
              GitHub repository
              <ArrowUpRight size={13} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className={`py-12 lg:py-16 ${flip ? 'lg:order-1' : ''}`}>
          <div className="lg:sticky lg:top-24">
            <TerminalPreview preview={project.preview} />

            <div className="mt-8 space-y-8">
              <div>
                <h4 className="rule-label mb-3">Key technical decisions</h4>
                <dl className="space-y-5">
                  {project.decisions.map((d) => (
                    <div key={d.title} className="border-l border-ink-600 pl-4">
                      <dt className="text-[14px] font-medium text-bone-100">{d.title}</dt>
                      <dd className="mt-1 text-[13.5px] leading-relaxed text-bone-400">{d.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <h4 className="rule-label mb-3">Key functionality</h4>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {project.functionality.map((f) => (
                    <li
                      key={f}
                      className="border border-ink-800 bg-ink-900/60 px-3 py-2.5 text-[12.5px] leading-snug text-bone-300"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <Section
      id="work"
      index="01"
      label="Selected work"
      title="Projects built to solve problems, not fill portfolios."
      intro={
        <p>
          Every project below exists as a running system or a documented, working codebase —
          links point to the real thing. The two lead projects each solved a problem I cared
          about; the others are smaller explorations, kept honest by listing exactly what they are.
        </p>
      }
    >
      <div className="space-y-4">
        {projects.map((p, i) => (
          <FeaturedProject key={p.id} project={p} flip={i % 2 === 1} />
        ))}
      </div>
    </Section>
  );
}
