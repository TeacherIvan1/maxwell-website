'use client';

import React, { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowRight, MessageCircle } from 'lucide-react';
import {
  HERO_FLOATING_PHOTOS,
  HERO_PANORAMIC_PHOTO,
  INSTITUTION_INFO,
  WHATSAPP_CONTACT_URL,
} from '@/data/maxwellData';

interface KineticHeroSectionProps {
  onNavigateSection: (id: string) => void;
}

const FLOAT_POSITIONS = [
  { className: 'top-[10%] left-[4%] xl:left-[7%] w-28 lg:w-36 aspect-[3/4]', speedY: -90, speedX: -36 },
  { className: 'top-[13%] right-[4%] xl:right-[7%] w-28 lg:w-36 aspect-[4/5]', speedY: -115, speedX: 40 },
  { className: 'top-[48%] left-[2%] xl:left-[5%] w-24 lg:w-32 aspect-[3/4]', speedY: -60, speedX: -24 },
  { className: 'top-[47%] right-[2%] xl:right-[5%] w-24 lg:w-32 aspect-[4/5]', speedY: -75, speedX: 28 },
  { className: 'bottom-[10%] left-[9%] xl:left-[12%] w-28 lg:w-36 aspect-[3/4]', speedY: -45, speedX: -18 },
  { className: 'bottom-[10%] right-[9%] xl:right-[12%] w-28 lg:w-36 aspect-[4/5]', speedY: -55, speedX: 22 },
] as const;

export const KineticHeroSection: React.FC<KineticHeroSectionProps> = ({
  onNavigateSection,
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Walton-style scroll choreography: floating cards drift & fade as panoramic central stage rises
  const titleScale = useTransform(scrollYProgress, [0, 0.38], [1, 0.9]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.25, 0.42], [1, 0.92, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.42], [0, -56]);

  const panOpacity = useTransform(scrollYProgress, [0.3, 0.56], [0, 1]);
  const panScale = useTransform(scrollYProgress, [0.3, 0.72, 1], [0.88, 1, 1.02]);
  const panY = useTransform(scrollYProgress, [0.3, 0.62], [48, 0]);

  const floatOpacity = useTransform(scrollYProgress, [0, 0.35, 0.55], [1, 0.85, 0.15]);
  const ySlow = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const yFast = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const xLeft = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const xRight = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <section
      id="inicio"
      ref={containerRef}
      aria-label="Portada institucional Colegio John C. Maxwell"
      className="relative editorial-paper border-b border-[#E2DDD5]"
    >
      {/* Desktop Kinetic Sticky Stage (recreating video-ref.mp4 hero beat) */}
      <div className="hidden lg:block relative min-h-[210vh]">
        <div className="sticky top-[74px] h-[calc(100vh-74px)] w-full overflow-x-clip flex items-center justify-center">
          {/* Geometric editorial accent squares matching Walton opening */}
          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { y: yFast, opacity: floatOpacity }}
            className="absolute top-[16%] left-[24%] w-3.5 h-3.5 bg-[#D99B26]"
          />
          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { y: ySlow, opacity: floatOpacity }}
            className="absolute top-[24%] right-[23%] w-3 h-3 bg-[#8C1D2F]"
          />
          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { y: yFast, opacity: floatOpacity }}
            className="absolute bottom-[20%] left-[26%] w-2.5 h-2.5 bg-[#162644]"
          />
          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { y: ySlow, opacity: floatOpacity }}
            className="absolute bottom-[18%] right-[25%] w-4 h-4 border border-[#D99B26]"
          />

          {/* Surrounding 6 Real Maxwell Student Photos with Multi-Depth Parallax */}
          {HERO_FLOATING_PHOTOS.map((photo, idx) => {
            const pos = FLOAT_POSITIONS[idx];
            const isLeft = idx % 2 === 0;
            const yMotion = idx < 2 ? yFast : ySlow;
            const xMotion = isLeft ? xLeft : xRight;
            return (
              <motion.figure
                key={photo.src}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.08 * idx, ease: [0.22, 1, 0.36, 1] }}
                style={
                  prefersReducedMotion
                    ? undefined
                    : { y: yMotion, x: xMotion, opacity: floatOpacity }
                }
                className={`absolute ${pos.className} overflow-hidden bg-white p-1.5 border border-[#E2DDD5] shadow-[0_14px_34px_rgba(22,38,68,0.12)] pointer-events-none z-10`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  style={{ objectPosition: photo.objectPosition ?? 'center 20%' }}
                  className="w-full h-full object-cover"
                />
              </motion.figure>
            );
          })}

          {/* Layer 1: Monumental Centered Playfair Display Headline */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { scale: titleScale, opacity: titleOpacity, y: titleY }
            }
            className="relative z-20 max-w-4xl mx-auto px-8 text-center"
          >
            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="font-heading text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#8C1D2F]"
            >
              [01] · SUCRE, BOLIVIA · TURNO TARDE
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-serif text-6xl xl:text-[78px] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-[#162644]"
            >
              FORMANDO LÍDERES
              <span className="block text-[#8C1D2F] mt-1">PARA EL FUTURO</span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl mx-auto text-base xl:text-lg text-[#2B303A] leading-relaxed"
            >
              {INSTITUTION_INFO.heroSubtitle}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24 }}
              className="mt-8 flex items-center justify-center gap-4"
            >
              <button
                type="button"
                onClick={() => onNavigateSection('formulario-gestion-2027')}
                className="h-12 bg-[#8C1D2F] hover:bg-[#6E1523] text-white font-heading text-xs font-bold uppercase tracking-[0.16em] px-7 rounded-full inline-flex items-center gap-2.5 shadow-md transition-all duration-200"
              >
                <span>ADMISIONES 2027</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={WHATSAPP_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 bg-[#D99B26] hover:bg-[#c5891c] text-[#162644] font-heading text-xs font-extrabold uppercase tracking-[0.16em] px-7 rounded-full inline-flex items-center gap-2.5 shadow-sm transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4" />
                <span>CONTÁCTANOS</span>
              </a>
            </motion.div>

            <div className="mt-10 flex items-center justify-center gap-2 text-[11px] font-heading font-bold uppercase tracking-[0.18em] text-[#4A5160]">
              <span>Desliza para descubrir nuestra historia</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#D99B26] animate-bounce" />
            </div>
          </motion.div>

          {/* Layer 2: Central Converging Real Panoramic Photograph on Scroll */}
          <motion.div
            style={
              prefersReducedMotion
                ? { opacity: 0, pointerEvents: 'none' }
                : { opacity: panOpacity, scale: panScale, y: panY }
            }
            className="absolute inset-0 z-[25] flex items-center justify-center px-12 pointer-events-none"
          >
            <div className="w-full max-w-4xl bg-white p-3 border border-[#E2DDD5] shadow-[0_26px_64px_rgba(22,38,68,0.18)]">
              <div className="relative h-[58vh] max-h-[540px] w-full overflow-hidden bg-[#162644]">
                <img
                  src={HERO_PANORAMIC_PHOTO.src}
                  alt={HERO_PANORAMIC_PHOTO.alt}
                  style={{ objectPosition: HERO_PANORAMIC_PHOTO.objectPosition ?? 'center 22%' }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E192E]/90 via-[#0E192E]/45 to-transparent p-6 sm:p-8">
                  <span className="font-heading text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#D99B26]">
                    COLEGIO JOHN C. MAXWELL · SUCRE, BOLIVIA
                  </span>
                  <p className="mt-1.5 font-serif text-2xl font-bold text-white">
                    Comunidad educativa viva en Primaria y Secundaria — Turno Tarde
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile & Tablet Clean Editorial Hero (Zero Sticky Friction, Zero Overflow) */}
      <div className="lg:hidden px-5 sm:px-8 pt-10 pb-14 max-w-3xl mx-auto text-center">
        <p className="font-heading text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#8C1D2F]">
          [01] · SUCRE, BOLIVIA · TURNO TARDE
        </p>

        <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-extrabold uppercase leading-[1.03] tracking-[-0.02em] text-[#162644]">
          FORMANDO LÍDERES
          <span className="block text-[#8C1D2F] mt-1">PARA EL FUTURO</span>
        </h1>

        <p className="mt-5 text-sm sm:text-base text-[#2B303A] leading-relaxed">
          {INSTITUTION_INFO.heroSubtitle}
        </p>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigateSection('formulario-gestion-2027')}
            className="w-full sm:w-auto h-12 bg-[#8C1D2F] hover:bg-[#6E1523] text-white font-heading text-xs font-bold uppercase tracking-[0.16em] px-7 rounded-full inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <span>ADMISIONES 2027</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href={WHATSAPP_CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto h-12 bg-[#D99B26] hover:bg-[#c5891c] text-[#162644] font-heading text-xs font-extrabold uppercase tracking-[0.16em] px-7 rounded-full inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>CONTÁCTANOS</span>
          </a>
        </div>

        {/* Real 2026 Panoramic Showcase + 3 Student Miniatures */}
        <div className="mt-9 bg-white p-2 border border-[#E2DDD5] shadow-md">
          <div className="relative aspect-[4/5] sm:aspect-[4/3] overflow-hidden bg-[#162644]">
            <img
              src={HERO_PANORAMIC_PHOTO.src}
              alt={HERO_PANORAMIC_PHOTO.alt}
              style={{ objectPosition: HERO_PANORAMIC_PHOTO.objectPosition ?? 'center 22%' }}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {HERO_FLOATING_PHOTOS.slice(0, 3).map((ph) => (
              <div key={ph.src} className="aspect-[4/5] overflow-hidden bg-[#162644]">
                <img
                  src={ph.src}
                  alt={ph.alt}
                  style={{ objectPosition: ph.objectPosition ?? 'center 18%' }}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
