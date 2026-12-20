import { useEffect, useState } from 'react';

const SECTIONS = ['work', 'expertise', 'capabilities', 'about', 'experience', 'contact'] as const;
export type SectionId = (typeof SECTIONS)[number];

export const sectionIds = SECTIONS;

export function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.intersectionRatio);
          } else {
            visible.delete(entry.target.id);
          }
        }
        if (visible.size === 0) {
          setActive(null);
          return;
        }
        const top = [...visible.entries()].sort((a, b) => b[1] - a[1])[0][0];
        setActive(top as SectionId);
      },
      { threshold: [0, 0.15, 0.4, 0.75], rootMargin: '-96px 0px -40% 0px' },
    );

    for (const id of SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}
