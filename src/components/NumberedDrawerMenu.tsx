'use client';

import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, X } from 'lucide-react';
import {
  CHAPTERS,
  INSTITUTION_INFO,
  OFFICIAL_SOCIAL_LINKS,
  WHATSAPP_CONTACT_URL,
} from '@/data/maxwellData';
import type { ChapterId } from '@/types/portal';
import { SocialIcon } from './SocialIcons';

interface NumberedDrawerMenuProps {
  open: boolean;
  activeChapterId: ChapterId;
  onClose: () => void;
  onNavigateSection: (id: string) => void;
}

export const NumberedDrawerMenu: React.FC<NumberedDrawerMenuProps> = ({
  open,
  activeChapterId,
  onClose,
  onNavigateSection,
}) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleGo = (sectionId: string) => {
    onClose();
    onNavigateSection(sectionId);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          id="maxwell-drawer-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navegación editorial del Colegio John C. Maxwell"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.05 : 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0E192E]/55 backdrop-blur-[2px]"
          />

          {/* Right Drawer Panel (Walton Family Foundation style) */}
          <motion.aside
            initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[450px] h-full bg-[#FAF8F5] text-[#162644] shadow-2xl border-l border-[#E2DDD5] flex flex-col overflow-y-auto"
          >
            {/* Top Bar */}
            <div className="px-6 sm:px-8 h-[74px] flex items-center justify-between border-b border-[#E2DDD5] shrink-0">
              <div className="flex items-center gap-3">
                <img
                  src="/images/maxwell-shield.svg"
                  alt="Escudo Colegio John C. Maxwell"
                  className="h-8 w-auto"
                />
                <span className="font-heading text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#162644]">
                  ÍNDICE EDITORIAL
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar menú lateral"
                className="w-11 h-11 rounded-full border border-[#162644]/15 hover:bg-[#162644] hover:text-white inline-flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Numbered Chapters 01 to 06 */}
            <nav aria-label="Secciones principales" className="px-6 sm:px-8 py-6 flex-1">
              <ul className="divide-y divide-[#E2DDD5]">
                {CHAPTERS.map((ch) => {
                  const isActive = ch.id === activeChapterId;
                  return (
                    <li key={ch.id}>
                      <button
                        type="button"
                        onClick={() => handleGo(ch.id)}
                        className={`w-full text-left py-4 px-3.5 transition-all duration-200 flex items-start gap-4 group ${
                          isActive
                            ? 'bg-[#D99B26]/15 ring-1 ring-[#D99B26]/45'
                            : 'hover:bg-white/80'
                        }`}
                      >
                        <span
                          className={`font-heading text-xs font-extrabold tracking-[0.18em] pt-1.5 tabular-nums shrink-0 ${
                            isActive ? 'text-[#8C1D2F]' : 'text-[#9A6810]'
                          }`}
                        >
                          {ch.number}
                        </span>
                        <div className="min-w-0 flex-1">
                          <span className="block font-serif text-xl sm:text-[22px] font-bold text-[#162644] group-hover:text-[#8C1D2F] leading-snug transition-colors">
                            {ch.title}
                          </span>
                          <span className="block mt-1 text-xs text-[#4A5160] leading-relaxed">
                            {ch.subtitle}
                          </span>
                        </div>
                        <ArrowUpRight
                          className={`w-4 h-4 mt-1.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                            isActive ? 'text-[#8C1D2F]' : 'text-[#4A5160]/60'
                          }`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Quick Sub-Links */}
              <div className="mt-6 pt-5 border-t border-[#E2DDD5] flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleGo('requisitos-2027')}
                  className="font-heading text-[10px] font-bold uppercase tracking-[0.14em] px-3.5 py-2 border border-[#162644]/20 bg-white hover:border-[#8C1D2F] hover:text-[#8C1D2F] transition-colors"
                >
                  Requisitos 2027
                </button>
                <button
                  type="button"
                  onClick={() => handleGo('formulario-gestion-2027')}
                  className="font-heading text-[10px] font-bold uppercase tracking-[0.14em] px-3.5 py-2 border border-[#162644]/20 bg-white hover:border-[#8C1D2F] hover:text-[#8C1D2F] transition-colors"
                >
                  Formulario WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() => handleGo('plantel-docente')}
                  className="font-heading text-[10px] font-bold uppercase tracking-[0.14em] px-3.5 py-2 border border-[#162644]/20 bg-white hover:border-[#8C1D2F] hover:text-[#8C1D2F] transition-colors"
                >
                  Autoridades y Plantel
                </button>
              </div>
            </nav>

            {/* Bottom Utility Panel: Address, Turno Tarde, WhatsApp, Social */}
            <div className="px-6 sm:px-8 py-6 bg-[#162644] text-[#FAF8F5] space-y-4 shrink-0">
              <div className="space-y-2.5 text-xs">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D99B26] shrink-0 mt-0.5" />
                  <span>{INSTITUTION_INFO.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#D99B26] shrink-0" />
                  <span>{INSTITUTION_INFO.levelsSummary}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#D99B26] shrink-0" />
                  <a
                    href={`mailto:${INSTITUTION_INFO.email}`}
                    className="hover:text-[#D99B26] transition-colors break-all"
                  >
                    {INSTITUTION_INFO.email}
                  </a>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/15">
                <a
                  href={WHATSAPP_CONTACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#D99B26] hover:bg-[#e5aa36] text-[#162644] font-heading text-[11px] font-extrabold uppercase tracking-[0.14em] px-4 py-2.5 rounded-full transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{INSTITUTION_INFO.phone}</span>
                </a>

                <div className="flex items-center gap-1.5">
                  {OFFICIAL_SOCIAL_LINKS.map((soc) => (
                    <a
                      key={soc.id}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={soc.ariaLabel}
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D99B26] hover:text-[#162644] inline-flex items-center justify-center transition-colors"
                    >
                      <SocialIcon platform={soc.id} className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
