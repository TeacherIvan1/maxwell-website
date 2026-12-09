'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CHAPTERS } from '@/data/maxwellData';
import type { ChapterId, Event2026Item } from '@/types/portal';
import { AuthoritiesAndFacultySection } from './AuthoritiesAndFacultySection';
import { EditorialHeader } from './EditorialHeader';
import { EducationalProposalSection } from './EducationalProposalSection';
import { EventLightboxModal } from './EventLightboxModal';
import { EventsCarousel2026Section } from './EventsCarousel2026Section';
import { FloatingProgressPill } from './FloatingProgressPill';
import { FloatingSocialRail } from './FloatingSocialRail';
import { Footer } from './Footer';
import { InstitutionalQuoteAndAdmissions } from './InstitutionalQuoteAndAdmissions';
import { KineticHeroSection } from './KineticHeroSection';
import { NumberedDrawerMenu } from './NumberedDrawerMenu';
import { OrbitalIdentitySection } from './OrbitalIdentitySection';
import { RadialIndicatorsSection } from './RadialIndicatorsSection';
import { SearchModal } from './SearchModal';

export const MaxwellPortalClient: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeChapterId, setActiveChapterId] = useState<ChapterId>('inicio');
  const [lightboxEvent, setLightboxEvent] = useState<Event2026Item | null>(null);

  const navigateToSection = useCallback((id: string) => {
    const cleanId = id.replace(/^#/, '');
    const target = document.getElementById(cleanId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observers: IntersectionObserver[] = [];

    const visibleRatios = new Map<ChapterId, number>();

    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibleRatios.set(ch.id, entry.isIntersecting ? entry.intersectionRatio : 0);
          });
          let bestId: ChapterId = 'inicio';
          let bestRatio = -1;
          CHAPTERS.forEach((c) => {
            const ratio = visibleRatios.get(c.id) ?? 0;
            if (ratio > bestRatio && ratio > 0) {
              bestRatio = ratio;
              bestId = c.id;
            }
          });
          if (bestRatio > 0) {
            setActiveChapterId(bestId);
          }
        },
        { threshold: [0.1, 0.25, 0.5] }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const activeChapter =
    CHAPTERS.find((c) => c.id === activeChapterId) ?? CHAPTERS[0];

  return (
    <MotionConfig reducedMotion="user">
      {/* Skip to Main Content */}
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:bg-[#162644] focus:text-[#D99B26] focus:px-4 focus:py-2.5 focus:font-heading focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider"
      >
        Ir al contenido principal
      </a>

      <EditorialHeader
        activeChapter={activeChapter}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onOpenSearch={() => {
          setMenuOpen(false);
          setSearchOpen(true);
        }}
      />

      <NumberedDrawerMenu
        open={menuOpen}
        activeChapterId={activeChapterId}
        onClose={() => setMenuOpen(false)}
        onNavigateSection={navigateToSection}
      />

      {/* Never use overflow-hidden here so position:sticky in Hero & Proposal works cleanly */}
      <main id="contenido-principal" className="overflow-x-clip">
        <KineticHeroSection onNavigateSection={navigateToSection} />
        <OrbitalIdentitySection />
        <RadialIndicatorsSection onNavigateSection={navigateToSection} />
        <EducationalProposalSection onNavigateSection={navigateToSection} />
        <EventsCarousel2026Section onOpenLightbox={(ev) => setLightboxEvent(ev)} />
        <InstitutionalQuoteAndAdmissions />
        <AuthoritiesAndFacultySection />
      </main>

      <Footer />

      <FloatingSocialRail />
      <FloatingProgressPill
        activeChapterId={activeChapterId}
        onNavigateSection={navigateToSection}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectEvent={(ev) => setLightboxEvent(ev)}
        onNavigateSection={navigateToSection}
      />

      <EventLightboxModal
        event={lightboxEvent}
        onClose={() => setLightboxEvent(null)}
      />
    </MotionConfig>
  );
};
