'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Expand,
  Pause,
  Play,
} from 'lucide-react';
import { EVENT_CATEGORIES_2026, EVENTS_2026 } from '@/data/maxwellData';
import type { Event2026Item } from '@/types/portal';

interface EventsCarousel2026SectionProps {
  onOpenLightbox: (event: Event2026Item) => void;
}

export const EventsCarousel2026Section: React.FC<EventsCarousel2026SectionProps> = ({
  onOpenLightbox,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof EVENT_CATEGORIES_2026)[number]>('Todos');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredEvents = useMemo(() => {
    if (selectedCategory === 'Todos') return EVENTS_2026;
    return EVENTS_2026.filter((ev) => ev.category === selectedCategory);
  }, [selectedCategory]);

  const total = filteredEvents.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;
  const currentEvent = filteredEvents[safeIndex] ?? EVENTS_2026[0];

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => setIsInView(entries[0]?.isIntersecting ?? false),
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused || isHovered || !isInView || prefersReducedMotion || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5600);
    return () => window.clearInterval(timer);
  }, [isPaused, isHovered, isInView, prefersReducedMotion, total]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  return (
    <section
      id="eventos-2026"
      ref={sectionRef}
      aria-label="Carrusel interactivo de eventos y vida estudiantil 2026"
      className="relative bg-[#162644] text-[#FAF8F5] py-20 lg:py-28 border-b border-[#D99B26]/30 overflow-x-clip"
    >
      {/* Subtle Crimson & Gold Top Accent Band */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#8C1D2F] via-[#D99B26] to-[#8C1D2F]"
      />

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="font-heading text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#D99B26]">
              [05] · VIDA ESTUDIANTIL REAL · GESTIÓN 2026
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.1] text-white">
              Eventos y logros que{' '}
              <span className="italic text-[#D99B26]">forjan líderes</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#FAF8F5]/80 leading-relaxed">
              Explora nuestras fotografías reales de la Gestión 2026 en Sucre: oratoria, ferias
              científicas de Primaria y Secundaria, teatro, tecnología y servicio social AYNI.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-auto">
            <span className="font-heading text-xs font-extrabold text-[#D99B26] bg-[#0E192E] border border-[#D99B26]/40 px-4 py-2.5 rounded-full tabular-nums">
              {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Reanudar carrusel' : 'Pausar carrusel'}
              className="w-11 h-11 rounded-full bg-[#0E192E] hover:bg-[#D99B26] text-[#FAF8F5] hover:text-[#162644] border border-white/20 inline-flex items-center justify-center transition-colors"
            >
              {isPaused ? <Play className="w-4 h-4 ml-0.5" /> : <Pause className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filtrar eventos 2026 por categoría"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {EVENT_CATEGORIES_2026.map((cat) => {
            const isActive = cat === selectedCategory;
            const count =
              cat === 'Todos'
                ? EVENTS_2026.length
                : EVENTS_2026.filter((e) => e.category === cat).length;

            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat)}
                className={`h-10 px-4 rounded-full font-heading text-[11px] font-bold uppercase tracking-[0.13em] transition-all duration-200 border ${
                  isActive
                    ? 'bg-[#D99B26] text-[#162644] border-[#D99B26] shadow-sm'
                    : 'bg-[#0E192E]/70 text-[#FAF8F5]/85 border-white/15 hover:border-[#D99B26]/60 hover:text-white'
                }`}
              >
                {cat} <span className="opacity-75 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Animated Stage (Zero Video — 100% Real 2026 Photography) */}
        <div
          role="region"
          aria-roledescription="carrusel"
          aria-label="Carrusel fotográfico de eventos Maxwell 2026"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="mt-8 grid grid-cols-1 lg:grid-cols-12 bg-[#0E192E] border border-[#D99B26]/30 shadow-[0_26px_60px_rgba(0,0,0,0.35)] overflow-hidden"
        >
          {/* Left/Top Stage Image (respecting 4:5 portrait real event framing cleanly) */}
          <div className="lg:col-span-7 relative h-[400px] sm:h-[490px] lg:h-[540px] bg-[#091120] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentEvent.id}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.03 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                {/* Blurred ambient backdrop of same real photo so 4:5 portrait fills widescreen frame without cropping faces */}
                <img
                  src={currentEvent.leadPhoto.src}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-35"
                />
                <img
                  src={currentEvent.leadPhoto.src}
                  alt={currentEvent.leadPhoto.alt}
                  style={{
                    objectPosition: currentEvent.leadPhoto.objectPosition ?? 'center 22%',
                  }}
                  className="relative z-10 w-full h-full object-contain"
                />
              </motion.div>
            </AnimatePresence>

            {/* Prev / Next Arrows */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Evento anterior"
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#162644]/85 hover:bg-[#D99B26] text-white hover:text-[#162644] border border-white/25 inline-flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Siguiente evento"
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#162644]/85 hover:bg-[#D99B26] text-white hover:text-[#162644] border border-white/25 inline-flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Right/Bottom Editorial Event Panel */}
          <div className="lg:col-span-5 p-6 sm:p-9 lg:p-10 flex flex-col justify-between bg-gradient-to-br from-[#162644] via-[#162644] to-[#8C1D2F]/35 border-t lg:border-t-0 lg:border-l border-white/10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentEvent.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-heading text-[10px] font-extrabold uppercase tracking-[0.18em] bg-[#8C1D2F] text-white px-3 py-1 rounded-full">
                    {currentEvent.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-heading text-[10px] font-bold uppercase tracking-[0.14em] text-[#D99B26]">
                    <Calendar className="w-3.5 h-3.5" />
                    {currentEvent.dateLabel}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {currentEvent.title}
                </h3>

                <p className="mt-2 font-heading text-[11px] font-bold uppercase tracking-[0.15em] text-[#D99B26]">
                  {currentEvent.eventType}
                </p>

                <p className="mt-4 text-sm sm:text-[15px] text-[#FAF8F5]/85 leading-relaxed">
                  {currentEvent.description}
                </p>

                {/* Preview of event's additional real photos */}
                {currentEvent.gallery.length > 1 && (
                  <div className="mt-6">
                    <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#FAF8F5]/65 mb-2.5">
                      Fotografías en este álbum ({currentEvent.gallery.length})
                    </p>
                    <div className="flex items-center gap-2">
                      {currentEvent.gallery.map((ph) => (
                        <button
                          key={ph.src}
                          type="button"
                          onClick={() => onOpenLightbox(currentEvent)}
                          aria-label={`Ampliar galería de ${currentEvent.title}`}
                          className="w-16 h-20 overflow-hidden border border-white/20 hover:border-[#D99B26] transition-colors bg-[#0E192E]"
                        >
                          <img
                            src={ph.src}
                            alt={ph.alt}
                            style={{ objectPosition: ph.objectPosition ?? 'center 20%' }}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onOpenLightbox(currentEvent)}
                className="h-11 bg-[#D99B26] hover:bg-[#e5aa36] text-[#162644] font-heading text-xs font-extrabold uppercase tracking-[0.15em] px-5 rounded-full inline-flex items-center gap-2 transition-colors"
              >
                <Expand className="w-4 h-4" />
                <span>Ampliar galería</span>
              </button>

              {/* Progress Dots */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {filteredEvents.map((ev, idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Ver ${ev.title}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        active
                          ? 'w-7 bg-[#D99B26]'
                          : 'w-2 bg-white/30 hover:bg-white/65'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Selectable Thumbnail Strip across Active Filtered Events */}
        <div
          className="mt-5 flex items-stretch gap-3 overflow-x-auto pb-2 no-scrollbar"
          aria-label="Selector de álbumes reales Gestión 2026"
        >
          {filteredEvents.map((ev, idx) => {
            const active = idx === safeIndex;
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`shrink-0 w-44 sm:w-48 text-left border transition-all duration-200 overflow-hidden bg-[#0E192E] ${
                  active
                    ? 'border-[#D99B26] ring-2 ring-[#D99B26]/35'
                    : 'border-white/15 opacity-75 hover:opacity-100 hover:border-[#D99B26]/60'
                }`}
              >
                <div className="h-28 overflow-hidden bg-[#091120]">
                  <img
                    src={ev.leadPhoto.src}
                    alt={ev.leadPhoto.alt}
                    style={{
                      objectPosition: ev.leadPhoto.objectPosition ?? 'center 22%',
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3">
                  <span className="block font-heading text-[9px] font-bold uppercase tracking-[0.14em] text-[#D99B26] truncate">
                    {ev.eventType}
                  </span>
                  <span className="block mt-0.5 font-serif text-xs font-bold text-white line-clamp-2">
                    {ev.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
