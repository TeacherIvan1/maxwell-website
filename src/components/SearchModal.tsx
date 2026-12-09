'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { EVENTS_2026, INSTITUTION_INFO, WHATSAPP_CONTACT_URL } from '@/data/maxwellData';
import type { Event2026Item, SearchableEntry } from '@/types/portal';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectEvent: (event: Event2026Item) => void;
  onNavigateSection: (id: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onSelectEvent,
  onNavigateSection,
}) => {
  const [query, setQuery] = useState('');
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

  const catalog = useMemo<SearchableEntry[]>(
    () => [
      {
        id: 'search-admisiones',
        title: 'Formulario Gestión 2027 — Primaria y Secundaria (Turno Tarde)',
        category: 'Admisiones 2027',
        snippet:
          'Preinscripción para estudiantes nuevos o traslado y confirmación de continuidad 2027 vía WhatsApp +591 75755339.',
        action: 'scroll',
        targetId: 'formulario-gestion-2027',
      },
      {
        id: 'search-propuesta',
        title: 'Propuesta Educativa: Nivel Primario y Nivel Secundario (Turno Tarde)',
        category: 'Niveles 1° a 6°',
        snippet:
          'Base académica sólida, formación en valores, liderazgo, neurooratoria y visión universitaria en Turno Tarde.',
        action: 'scroll',
        targetId: 'propuesta',
      },
      {
        id: 'search-requisitos',
        title: 'Requisitos de Admisión 2027 (Nuevo, Traslado, Regular)',
        category: 'Requisitos',
        snippet:
          'Documentación oficial, validación RUDE y pasos de inscripción en Calle Arenales N° 210, Sucre.',
        action: 'scroll',
        targetId: 'requisitos-2027',
      },
      {
        id: 'search-plantel',
        title: 'Autoridades y Profesores Guías (Primaria y Secundaria)',
        category: 'Institucional',
        snippet:
          'Director General Juan José García Cruz, Directora Académica Lynda Alejandra López y profesores guías.',
        action: 'scroll',
        targetId: 'plantel-docente',
      },
      {
        id: 'search-whatsapp',
        title: `WhatsApp Oficial — ${INSTITUTION_INFO.phone}`,
        category: 'Contacto Directo',
        snippet: `${INSTITUTION_INFO.address} · ${INSTITUTION_INFO.email}`,
        action: 'whatsapp',
      },
      ...EVENTS_2026.map<SearchableEntry>((ev) => ({
        id: `ev-${ev.id}`,
        title: ev.title,
        category: ev.category,
        snippet: ev.excerpt,
        action: 'event',
        eventId: ev.id,
      })),
    ],
    []
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog.slice(0, 7);
    return catalog.filter(
      (entry) =>
        entry.title.toLowerCase().includes(q) ||
        entry.snippet.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q)
    );
  }, [catalog, query]);

  const handleSelect = (entry: SearchableEntry) => {
    onClose();
    if (entry.action === 'whatsapp') {
      window.open(WHATSAPP_CONTACT_URL, '_blank', 'noopener,noreferrer');
      return;
    }
    if (entry.action === 'event' && entry.eventId) {
      const found = EVENTS_2026.find((ev) => ev.id === entry.eventId);
      if (found) onSelectEvent(found);
      return;
    }
    if (entry.targetId) {
      onNavigateSection(entry.targetId);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Buscador del Colegio John C. Maxwell"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.05 : 0.2 }}
          className="fixed inset-0 z-[70] bg-[#0E192E]/70 backdrop-blur-sm flex items-start justify-center p-4 sm:pt-20"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white shadow-2xl border border-[#E2DDD5] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E2DDD5] bg-[#FAF8F5]">
              <Search className="w-5 h-5 text-[#8C1D2F] shrink-0" />
              <label htmlFor="maxwell-search-input" className="sr-only">
                Buscar en el portal del Colegio John C. Maxwell
              </label>
              <input
                id="maxwell-search-input"
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar Primaria, Secundaria, Oratoria, AYNI, Feria de Ciencias, 2027..."
                className="flex-1 bg-transparent text-sm sm:text-base text-[#162644] placeholder:text-[#4A5160]/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar buscador"
                className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[#2B303A] hover:bg-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[62vh] overflow-y-auto divide-y divide-[#E2DDD5]">
              {results.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#4A5160]">
                  No encontramos resultados para <strong>“{query}”</strong>. Prueba con{' '}
                  <em>Primaria</em>, <em>Secundaria</em>, <em>Oratoria</em>, <em>AYNI</em> o{' '}
                  <em>2027</em>.
                </div>
              ) : (
                results.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className="w-full text-left px-6 py-4 hover:bg-[#FAF8F5] transition-colors flex items-start justify-between gap-4 group"
                  >
                    <div>
                      <span className="inline-block font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#8C1D2F] mb-1">
                        {item.category}
                      </span>
                      <p className="font-serif text-base font-bold text-[#162644] group-hover:text-[#8C1D2F]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs text-[#4A5160]">{item.snippet}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#D99B26] mt-2 shrink-0 opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
