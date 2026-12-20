import { profile } from '@/data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-ink-800">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-display text-lg font-medium tracking-tight text-bone-50">
            Samuel Mugambi
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-bone-500">
            Software Developer · IT Specialist
          </p>
        </div>
        <div className="flex items-center gap-6 text-[13px] text-bone-400">
          <a href={profile.github} target="_blank" rel="noreferrer" className="link-underline hover:text-bone-50">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link-underline hover:text-bone-50">
            LinkedIn
          </a>
          <a href="#top" className="link-underline hover:text-bone-50">
            Back to top ↑
          </a>
        </div>
        <p className="font-mono text-[11px] text-bone-600">
          © {new Date().getFullYear()} Samuel Mugambi
        </p>
      </div>
    </footer>
  );
}
