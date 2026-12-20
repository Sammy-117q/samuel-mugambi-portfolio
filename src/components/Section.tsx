import type { ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';

export default function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
  className = '',
}: {
  id: string;
  index: string;
  label: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id={id} className={`border-t border-ink-800 ${className}`}>
      <div ref={ref} className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className={`animate-line ${inView ? 'is-visible' : ''} mb-10 h-px w-full bg-ink-700`} aria-hidden="true" />
        <div className={`animate-rise ${inView ? 'is-visible' : ''}`}>
          <div className="mb-10 flex items-baseline justify-between gap-6">
            <div className="flex items-baseline gap-4">
              <span className="index-number">{index}</span>
              <span className="rule-label">{label}</span>
            </div>
          </div>
          <h2 className="mb-6 max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight text-bone-50 md:text-[2.6rem]">
            {title}
          </h2>
          {intro ? <div className="mb-14 max-w-2xl text-body text-[15px]">{intro}</div> : null}
          {children}
        </div>
      </div>
    </section>
  );
}
