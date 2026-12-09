'use client';

import React from 'react';
import { Menu, MessageCircle, Search, X } from 'lucide-react';
import { INSTITUTION_INFO, WHATSAPP_CONTACT_URL } from '@/data/maxwellData';
import type { ChapterItem } from '@/types/portal';

interface EditorialHeaderProps {
  activeChapter: ChapterItem;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onOpenSearch: () => void;
}

export const EditorialHeader: React.FC<EditorialHeaderProps> = ({
  activeChapter,
  menuOpen,
  onToggleMenu,
  onOpenSearch,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#162644]/10 transition-colors">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-8 lg:px-12 h-[70px] sm:h-[74px] flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Official Colegio John C. Maxwell Logo */}
        <a
          href="#inicio"
          aria-label="Inicio de Colegio John C. Maxwell"
          className="flex items-center gap-2 sm:gap-3 shrink-0 group focus-visible:outline-none"
        >
          <img
            src="/images/maxwell-logo.svg"
            alt="Escudo y logotipo oficial del Colegio John C. Maxwell"
            className="hidden sm:block h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
          />
          <img
            src="/images/maxwell-shield.svg"
            alt="Escudo Colegio John C. Maxwell"
            className="sm:hidden h-8 w-auto object-contain shrink-0"
          />
          <span className="sm:hidden font-serif text-sm font-bold text-[#162644] whitespace-nowrap">
            Maxwell
          </span>
        </a>

        {/* Center: Active Editorial Chapter / Institutional Shift Indicator */}
        <div className="hidden lg:flex items-center gap-3 text-xs text-[#2B303A]">
          <span className="font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-[#8C1D2F] tabular-nums">
            [{activeChapter.number}]
          </span>
          <span className="w-4 h-px bg-[#D99B26]" aria-hidden="true" />
          <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.14em] text-[#162644]">
            {activeChapter.shortLabel}
          </span>
          <span className="text-[#4A5160]" aria-hidden="true">
            ·
          </span>
          <span className="text-[11px] font-medium text-[#4A5160]">
            {INSTITUTION_INFO.schedule}
          </span>
        </div>

        {/* Right: Search, CONTÁCTANOS (#D99B26 WhatsApp) & MENÚ */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Buscar en el portal del Colegio John C. Maxwell"
            className="w-9 h-9 sm:w-11 sm:h-11 inline-flex items-center justify-center rounded-full text-[#162644] hover:bg-[#162644]/5 border border-transparent hover:border-[#162644]/15 transition-colors"
          >
            <Search className="w-4 h-4" />
          </button>

          <a
            href={WHATSAPP_CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 sm:h-11 inline-flex items-center gap-1.5 sm:gap-2 bg-[#D99B26] hover:bg-[#c5891c] active:scale-[0.985] text-[#162644] font-heading text-[9.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.08em] sm:tracking-[0.14em] px-2.5 sm:px-5 rounded-full shadow-sm transition-all duration-200 whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>CONTÁCTANOS</span>
          </a>

          <button
            type="button"
            onClick={onToggleMenu}
            aria-expanded={menuOpen}
            aria-controls="maxwell-drawer-menu"
            aria-label={menuOpen ? 'Cerrar menú lateral' : 'Abrir menú lateral'}
            className="h-9 sm:h-11 inline-flex items-center gap-1 sm:gap-2 px-2.5 sm:px-4 rounded-full border border-[#162644]/20 bg-white/80 hover:bg-[#162644] hover:text-white hover:border-[#162644] text-[#162644] font-heading text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.08em] sm:tracking-[0.15em] transition-all duration-200 whitespace-nowrap"
          >
            <span>MENÚ</span>
            {menuOpen ? <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Menu className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
