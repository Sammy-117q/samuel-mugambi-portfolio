import Section from '@/components/Section';
import { profile } from '@/data/portfolio';
import { useInView } from '@/hooks/useInView';

export default function Profile() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <Section
      id="about"
      index="04"
      label="Professional profile"
      title="Building practical software, and learning from what breaks."
    >
      <div
        ref={ref}
        className={`animate-rise ${inView ? 'is-visible' : ''} grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-20`}
      >
        <div className="space-y-5 text-[15px] leading-relaxed text-bone-300">
          <p>
            I got into software by building things that someone actually needed — a civic
            reporting platform for my community, a data tool for a repetitive extraction problem.
            That shaped how I work: start from the problem, model the data honestly, and keep
            the system simple enough to debug at 2 a.m.
          </p>
          <p>
            Most of my depth is on the backend — designing schemas, writing the rules the
            database enforces, wiring integrations that degrade gracefully. I like frontend
            work too, but I treat it as the surface of a system that has to be sound underneath.
          </p>
          <p>
            I am early in my professional career and straight about that. Based in Kenya, I work
            remotely and am open to international opportunities — contracts and collaborations
            with companies and clients across different countries and time zones. What I offer
            is demonstrated range: I have taken two substantial systems from an empty repository
            to deployed software, handled the security model, the migrations and the edge cases,
            and documented the work well enough that anyone can verify it. I learn new
            technologies quickly when a problem demands it, and I would rather ship something
            real than collect buzzwords.
          </p>
        </div>

        <div className="space-y-8">
          <div className="border border-ink-800 bg-ink-900/40 p-6">
            <h3 className="rule-label mb-4">How I approach work</h3>
            <ul className="space-y-4 text-[14px] leading-relaxed text-bone-300">
              <li className="flex gap-3">
                <span className="font-mono text-[11px] text-amber-signal">a.</span>
                Understand the problem before writing code — most bad systems were designed
                around a misunderstood one.
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-[11px] text-amber-signal">b.</span>
                Put the rules where they cannot be bypassed: database constraints, server-side
                checks, enforced access control.
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-[11px] text-amber-signal">c.</span>
                Build for what happens after the demo — real users, bad input, duplicate data,
                things failing halfway.
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-[11px] text-amber-signal">d.</span>
                Document and version everything; a system others cannot verify might as well
                not exist.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="rule-label">Elsewhere</span>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="link-underline text-[14px] text-bone-200 hover:text-bone-50"
            >
              github.com/Sammy-117q
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="link-underline text-[14px] text-bone-200 hover:text-bone-50"
            >
              Samuel Mugambi on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
