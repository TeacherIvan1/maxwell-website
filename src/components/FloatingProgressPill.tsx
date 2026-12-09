'use client';

import React from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { CHAPTERS } from '@/data/maxwellData';
import type { ChapterId } from '@/types/portal';

interface FloatingProgressPillProps {
  activeChapterId: ChapterId;
  onNavigateSection: (id: string) => void;
}

export const FloatingProgressPill: React.FC<FloatingProgressPillProps> = ({
  activeChapterId,
  onNavigateSection,
}) => {
  const currentIndex = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.id === activeChapterId)
  );
  const current = CHAPTERS[currentIndex];
  const prevChapter = CHAPTERS[(currentIndex - 1 + CHAPTERS.length) % CHAPTERS.length];
  const nextChapter = CHAPTERS[(currentIndex + 1) % CHAPTERS.length];

  return (
    <>
      {/* Desktop Right-Edge Minimalist Vertical Chapter Track (Walton style) */}
      <nav
        aria-label="Progreso de lectura por capítulos"
        className="hidden lg:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-2.5 bg-[#FAF8F5]/85 backdrop-blur-md border border-[#162644]/15 py-3 px-2 rounded-full shadow-sm"
      >
        {CHAPTERS.map((ch) => {
          const isActive = ch.id === activeChapterId;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onNavigateSection(ch.id)}
              aria-label={`Ir a ${ch.number} ${ch.title}`}
              title={`${ch.number} · ${ch.shortLabel}`}
              className="group relative flex items-center justify-center w-5 h-5"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-2.5 h-5 bg-[#D99B26] ring-2 ring-[#8C1D2F]/30'
                    : 'w-2 h-2 bg-[#162644]/30 group-hover:bg-[#8C1D2F]'
                }`}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-full mr-3 whitespace-nowrap bg-[#162644] text-[#FAF8F5] font-heading text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow"
              >
                {ch.number} · {ch.shortLabel}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Center Floating Progress Pill */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 w-max max-w-[calc(100vw-20px)]">
        <div className="flex items-center gap-1.5 sm:gap-2 bg-[#162644]/95 backdrop-blur-md text-[#FAF8F5] border border-[#D99B26]/50 px-2.5 sm:px-3.5 py-1.5 rounded-full shadow-[0_14px_34px_rgba(14,25,46,0.34)]">
          <button
            type="button"
            onClick={() => onNavigateSection(prevChapter.id)}
            aria-label={`Sección anterior: ${prevChapter.shortLabel}`}
            className="w-8 h-8 rounded-full hover:bg-white/10 inline-flex items-center justify-center text-[#FAF8F5]/80 hover:text-[#D99B26] transition-colors shrink-0"
          >
            <ChevronUp className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection(current.id)}
            className="px-2 py-1 flex items-center gap-1.5 sm:gap-2 text-left shrink-0 whitespace-nowrap"
          >
            <span className="font-heading text-[11px] font-extrabold tracking-[0.12em] text-[#D99B26] tabular-nums shrink-0">
              {current.number} / 06
            </span>
            <span className="text-white/30 shrink-0" aria-hidden="true">
              ·
            </span>
            <span className="font-heading text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.13em] text-[#FAF8F5]">
              {current.shortLabel}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection(nextChapter.id)}
            aria-label={`Siguiente sección: ${nextChapter.shortLabel}`}
            className="w-8 h-8 rounded-full hover:bg-white/10 inline-flex items-center justify-center text-[#FAF8F5]/80 hover:text-[#D99B26] transition-colors shrink-0"
          >
            <ChevronDown className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('formulario-gestion-2027')}
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#D99B26] hover:bg-[#e5aa36] text-[#162644] font-heading text-[10px] font-extrabold uppercase tracking-[0.14em] px-3.5 py-2 rounded-full transition-colors shrink-0"
          >
            <span>ADMISIONES 2027</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </>
  );
};
