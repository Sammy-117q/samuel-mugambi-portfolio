import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useActiveSection, sectionIds, type SectionId } from '@/hooks/useActiveSection';
import { profile } from '@/data/portfolio';

const LABELS: Record<SectionId, string> = {
  work: 'Work',
  expertise: 'Expertise',
  capabilities: 'Services',
  about: 'Profile',
  experience: 'Experience',
  contact: 'Contact',
};

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-ink-800 bg-ink-950/90 backdrop-blur supports-[backdrop-filter]:bg-ink-950/80">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <a
            href="#top"
            className="group flex items-baseline gap-1.5"
            aria-label="Samuel Mugambi — home"
          >
            <span className="font-display text-lg font-semibold tracking-tight text-bone-50">
              Samuel Mugambi
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-bone-500 sm:inline">
              / software
            </span>
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {sectionIds.map((id, i) => (
              <a
                key={id}
                href={`#${id}`}
                className={`group flex items-baseline gap-1.5 text-[13px] tracking-wide transition-colors ${
                  active === id ? 'text-bone-50' : 'text-bone-400 hover:text-bone-100'
                }`}
              >
                <span className="font-mono text-[10px] text-bone-600 group-hover:text-amber-signal">
                  0{i + 1}
                </span>
                <span className="link-underline">{LABELS[id]}</span>
              </a>
            ))}
            <span className="h-4 w-px bg-ink-700" aria-hidden="true" />
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-[13px] text-bone-400 transition-colors hover:text-bone-100"
            >
              GitHub
              <ArrowUpRight size={13} strokeWidth={1.5} />
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 items-center gap-2 border border-ink-700 px-3 font-mono text-[11px] uppercase tracking-[0.18em] text-bone-300 transition-colors hover:border-bone-500 hover:text-bone-50 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`grid overflow-hidden border-b border-ink-800 bg-ink-950 transition-[grid-template-rows] duration-300 ease-out md:hidden ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] border-b-0'
        }`}
      >
        <div className="min-h-0">
          <nav className="flex flex-col px-5 py-4" aria-label="Mobile">
            {sectionIds.map((id, i) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className={`flex items-baseline gap-3 border-b border-ink-800 py-3.5 text-base ${
                  active === id ? 'text-bone-50' : 'text-bone-300'
                }`}
              >
                <span className="font-mono text-[10px] text-bone-600">0{i + 1}</span>
                {LABELS[id]}
              </a>
            ))}
            <div className="flex gap-6 py-4">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="text-sm text-bone-300"
              >
                GitHub ↗
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="text-sm text-bone-300"
              >
                LinkedIn ↗
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
