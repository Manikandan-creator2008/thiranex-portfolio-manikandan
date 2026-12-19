import { useEffect, useState } from 'react';
import type { NavSectionId } from '../types/portfolio';

export function useActiveSection(sectionIds: NavSectionId[]): NavSectionId {
  const [activeId, setActiveId] = useState<NavSectionId>(sectionIds[0] || 'home');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      let current: NavSectionId = sectionIds[0] || 'home';

      for (const el of elements) {
        if (el.offsetTop <= scrollPosition) {
          current = el.id as NavSectionId;
        }
      }

      // Guarantee bottom section activates near bottom of page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        current = sectionIds[sectionIds.length - 1];
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [sectionIds]);

  return activeId;
}
