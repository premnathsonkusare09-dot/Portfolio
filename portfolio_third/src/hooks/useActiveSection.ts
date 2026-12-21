import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[], defaultId = 'home'): string {
  const [activeId, setActiveId] = useState<string>(defaultId);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibilityMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibilityMap.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let bestId = activeId;
        let bestScore = -1;
        for (const id of sectionIds) {
          const score = visibilityMap.get(id) ?? 0;
          if (score > bestScore) {
            bestScore = score;
            bestId = id;
          }
        }

        if (bestScore > 0) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionIds.join(',')]);

  return activeId;
}
