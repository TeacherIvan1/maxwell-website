'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Event2026Item } from '@/types/portal';

interface EventLightboxModalProps {
  event: Event2026Item | null;
  onClose: () => void;
}

export const EventLightboxModal: React.FC<EventLightboxModalProps> = ({
  event,
  onClose,
}) => {
  const [photoIdx, setPhotoIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setPhotoIdx(0);
  }, [event]);

  useEffect(() => {
    if (!event) return;
    const total = event.gallery.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setPhotoIdx((p) => (p + 1) % total);
      if (e.key === 'ArrowLeft') setPhotoIdx((p) => (p - 1 + total) % total);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [event, onClose]);

  return (
    <AnimatePresence>
      {event && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Galería fotográfica: ${event.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.05 : 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-[#0E192E]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#FAF8F5] text-[#162644] border border-[#D99B26]/40 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="px-5 sm:px-7 py-4 bg-[#162644] text-[#FAF8F5] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 text-[10px] font-heading font-bold uppercase tracking-[0.16em]">
                  <span className="text-[#D99B26]">{event.category}</span>
                  <span className="text-white/35" aria-hidden="true">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 text-white/85">
                    <Calendar className="w-3 h-3 text-[#D99B26]" />
                    {event.dateLabel}
                  </span>
                </div>
                <h3 className="mt-1 font-serif text-lg sm:text-2xl font-bold text-white truncate">
                  {event.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar galería ampliada"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D99B26] hover:text-[#162644] text-white inline-flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Active Photo Stage */}
            <div className="relative bg-[#0E192E] aspect-[16/10] max-h-[55vh] w-full overflow-hidden">
              <img
                src={event.gallery[photoIdx]?.src ?? event.leadPhoto.src}
                alt={event.gallery[photoIdx]?.alt ?? event.leadPhoto.alt}
                style={{
                  objectPosition:
                    event.gallery[photoIdx]?.objectPosition ?? 'center 25%',
                }}
                className="w-full h-full object-contain"
              />

              {event.gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setPhotoIdx(
                        (p) => (p - 1 + event.gallery.length) % event.gallery.length
                      )
                    }
                    aria-label="Fotografía anterior del evento"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/55 hover:bg-[#D99B26] text-white hover:text-[#162644] border border-white/25 inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setPhotoIdx((p) => (p + 1) % event.gallery.length)
                    }
                    aria-label="Siguiente fotografía del evento"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/55 hover:bg-[#D99B26] text-white hover:text-[#162644] border border-white/25 inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <span className="absolute bottom-3 right-3 bg-[#162644]/90 text-[#FAF8F5] font-heading text-[11px] font-bold px-3 py-1 rounded-full tabular-nums border border-[#D99B26]/40">
                {String(photoIdx + 1).padStart(2, '0')} /{' '}
                {String(event.gallery.length).padStart(2, '0')}
              </span>
            </div>

            {/* Description + Thumbnails */}
            <div className="p-5 sm:p-7 space-y-4 overflow-y-auto">
              <p className="text-sm text-[#2B303A] leading-relaxed">
                {event.description}
              </p>

              {event.gallery.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1 no-scrollbar">
                  {event.gallery.map((ph, i) => {
                    const active = i === photoIdx;
                    return (
                      <button
                        key={ph.src}
                        type="button"
                        onClick={() => setPhotoIdx(i)}
                        aria-label={`Ver fotografía ${i + 1} de ${event.title}`}
                        className={`relative w-24 h-16 shrink-0 overflow-hidden border-2 transition-all ${
                          active
                            ? 'border-[#D99B26] ring-2 ring-[#D99B26]/35'
                            : 'border-[#E2DDD5] opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={ph.src}
                          alt={ph.alt}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
