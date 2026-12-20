import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { useInView } from '@/hooks/useInView';

export default function Hero() {
  const { ref, inView } = useInView<HTMLElement>(0.05);

  return (
    <section id="top" ref={ref} className="relative min-h-[92vh] pt-16">
      <div className="mx-auto flex min-h-[calc(92vh-4rem)] max-w-6xl flex-col justify-between px-5 pb-14 pt-14 md:px-8 md:pt-20">
        <div>
          <p
            className={`animate-rise ${inView ? 'is-visible' : ''} mb-10 flex items-center gap-3`}
            style={{ transitionDelay: '40ms' }}
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-signal" aria-hidden="true" />
            <span className="rule-label">Open to international opportunities · remote work worldwide</span>
          </p>

          <h1 className="font-display text-[clamp(2.8rem,9vw,7rem)] font-medium leading-[1.02] tracking-tight text-bone-50">
            <span className={`animate-rise block ${inView ? 'is-visible' : ''}`} style={{ transitionDelay: '120ms' }}>
              Samuel
            </span>
            <span className={`animate-rise block ${inView ? 'is-visible' : ''}`} style={{ transitionDelay: '220ms' }}>
              Mugambi<span className="text-amber-signal">.</span>
            </span>
          </h1>

          <div
            className={`animate-rise ${inView ? 'is-visible' : ''} mt-8 flex flex-wrap items-center gap-x-5 gap-y-2`}
            style={{ transitionDelay: '320ms' }}
          >
            <span className="font-mono text-[12px] uppercase tracking-[0.22em] text-bone-300">
              Software Developer
            </span>
            <span className="h-3 w-px bg-ink-600" aria-hidden="true" />
            <span className="font-mono text-[12px] uppercase tracking-[0.22em] text-bone-300">
              IT Specialist
            </span>
            <span className="h-3 w-px bg-ink-600" aria-hidden="true" />
            <span className="flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-[0.22em] text-bone-500">
              <MapPin size={12} strokeWidth={1.5} />
              {profile.location}
            </span>
          </div>

          <div
            className={`animate-rise ${inView ? 'is-visible' : ''} mt-14 grid gap-10 md:grid-cols-[1.2fr_1fr] md:gap-16`}
            style={{ transitionDelay: '420ms' }}
          >
            <p className="max-w-xl text-lg leading-relaxed text-bone-200">
              I build software that has to work in the real world — civic platforms used by
              citizens and councils, data pipelines that turn messy web pages into clean
              datasets, backends where the rules actually get enforced. My focus is backend
              development: the logic, data models and integrations everything else depends on.
            </p>
            <div className="text-body text-[15px] leading-relaxed">
              <p>
                Lately that meant designing a 22-table PostgreSQL domain with database-enforced
                security for a civic reporting platform, and a multi-model LLM pipeline for
                structured data extraction. I care that systems work beyond the prototype —
                with real users, real data and real failure modes.
              </p>
            </div>
          </div>
        </div>

        <div
          className={`animate-rise ${inView ? 'is-visible' : ''} mt-16 flex flex-col gap-6 border-t border-ink-800 pt-8 md:flex-row md:items-center md:justify-between`}
          style={{ transitionDelay: '520ms' }}
        >
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 bg-bone-50 px-5 py-3 text-[13px] font-medium uppercase tracking-[0.14em] text-ink-950 transition-colors hover:bg-amber-soft"
            >
              View selected work
              <ArrowDown size={14} strokeWidth={2} className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="link-underline inline-flex items-center gap-1.5 text-[13px] uppercase tracking-[0.14em] text-bone-300 hover:text-bone-50"
            >
              Get in touch
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="link-underline flex items-center gap-1.5 text-[13px] text-bone-400 hover:text-bone-50"
            >
              GitHub
              <ArrowUpRight size={13} strokeWidth={1.5} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="link-underline flex items-center gap-1.5 text-[13px] text-bone-400 hover:text-bone-50"
            >
              LinkedIn
              <ArrowUpRight size={13} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
