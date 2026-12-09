'use client';

import React, { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  INSTITUTIONAL_PILLARS,
  MISSION_VISION,
  ORBITAL_IDENTITY_PHOTOS,
} from '@/data/maxwellData';

const ORBIT_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315] as const;

export const OrbitalIdentitySection: React.FC = () => {
  const orbitRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: orbitRef,
    offset: ['start end', 'end start'],
  });

  const ringRotate = useTransform(scrollYProgress, [0, 1], [-10, 14]);
  const ringScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1.03, 0.96]);

  return (
    <section
      id="identidad"
      aria-label="Identidad, Misión, Visión y Tres Pilares"
      className="relative bg-white py-20 lg:py-28 border-b border-[#E2DDD5] overflow-x-clip"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Part A: Walton-style Orbital Photo Composition */}
        <div
          ref={orbitRef}
          className="relative min-h-[520px] sm:min-h-[600px] lg:min-h-[660px] flex items-center justify-center"
        >
          {/* Desktop Circular Orbit of 8 Real 2026 Maxwell Photos */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { rotate: ringRotate, scale: ringScale }
            }
            className="hidden md:block absolute inset-0 pointer-events-none"
          >
            {ORBITAL_IDENTITY_PHOTOS.map((photo, idx) => {
              const deg = ORBIT_ANGLES[idx];
              const rad = (deg * Math.PI) / 180;
              // Elliptical orbit framing the central typography cleanly
              const rx = 38; // % from center horizontally
              const ry = 37; // % from center vertically
              const leftPct = 50 + rx * Math.cos(rad);
              const topPct = 50 + ry * Math.sin(rad);

              return (
                <div
                  key={photo.src}
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className="absolute w-24 lg:w-28 xl:w-32 aspect-[4/5] bg-[#FAF8F5] p-1 border border-[#E2DDD5] shadow-[0_12px_28px_rgba(22,38,68,0.12)]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    style={{ objectPosition: photo.objectPosition ?? 'center 20%' }}
                    className="w-full h-full object-cover"
                  />
                </div>
              );
            })}

            {/* Subtle Orbital Geometric Dots (Crimson, Gold, Navy) */}
            <span
              aria-hidden="true"
              className="absolute left-[22%] top-[24%] w-3 h-3 bg-[#8C1D2F]"
            />
            <span
              aria-hidden="true"
              className="absolute right-[21%] top-[27%] w-3.5 h-3.5 bg-[#D99B26]"
            />
            <span
              aria-hidden="true"
              className="absolute left-[24%] bottom-[22%] w-3 h-3 border border-[#162644]"
            />
            <span
              aria-hidden="true"
              className="absolute right-[22%] bottom-[21%] w-2.5 h-2.5 bg-[#162644]"
            />
          </motion.div>

          {/* Central Editorial Question */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-w-md lg:max-w-lg text-center px-6 py-10 bg-white/90 md:bg-transparent backdrop-blur-[2px] md:backdrop-blur-none"
          >
            <span className="font-heading text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#8C1D2F] tabular-nums">
              [02] · IDENTIDAD Y PILARES
            </span>
            <h2 className="mt-4 font-serif italic text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.15] text-[#162644]">
              ¿Qué significa formar líderes hoy?
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] text-[#4A5160] leading-relaxed">
              En el Colegio John C. Maxwell significa unir rigor académico, valores éticos y
              neurooratoria en Primaria y Secundaria, Turno Tarde, para que cada estudiante
              descubra su voz y transforme su comunidad en Sucre.
            </p>
          </motion.div>
        </div>

        {/* Mobile Neat Grid of Orbital Photos */}
        <div className="md:hidden grid grid-cols-4 gap-2 mb-12">
          {ORBITAL_IDENTITY_PHOTOS.slice(0, 4).map((photo) => (
            <div
              key={photo.src}
              className="aspect-[4/5] bg-[#FAF8F5] p-1 border border-[#E2DDD5] shadow-sm"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                style={{ objectPosition: photo.objectPosition ?? 'center 20%' }}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Part B: Narrative Misión & Visión Two-Column Spread */}
        <div className="mt-10 lg:mt-16 pt-14 border-t border-[#E2DDD5] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 bg-[#FAF8F5] border border-[#E2DDD5] p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="font-heading text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#8C1D2F]">
                PROPÓSITO INSTITUCIONAL
              </span>
              <h3 className="mt-2 font-serif text-3xl font-bold text-[#162644]">
                Nuestra Misión
              </h3>
              <div className="mt-4 w-12 h-0.5 bg-[#D99B26]" aria-hidden="true" />
              <p className="mt-5 text-[15px] text-[#2B303A] leading-[1.75]">
                {MISSION_VISION.mission}
              </p>
            </div>
            <p className="mt-6 font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#4A5160]">
              Colegio John C. Maxwell · Sucre, Bolivia
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#162644] text-[#FAF8F5] p-7 sm:p-10 border border-[#D99B26]/40 flex flex-col justify-between">
            <div>
              <span className="font-heading text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#D99B26]">
                PROYECCIÓN AL FUTURO
              </span>
              <h3 className="mt-2 font-serif text-3xl font-bold text-white">
                Nuestra Visión
              </h3>
              <div className="mt-4 w-12 h-0.5 bg-[#D99B26]" aria-hidden="true" />
              <p className="mt-5 text-[15px] sm:text-base text-[#FAF8F5]/90 leading-[1.75] font-serif italic">
                “{MISSION_VISION.vision}”
              </p>
            </div>
            <p className="mt-6 font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#D99B26]">
              Formando Líderes Para El Futuro
            </p>
          </div>
        </div>

        {/* Part C: Los 3 Pilares Institucionales */}
        <div className="mt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-heading text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#8C1D2F]">
                CULTURA ESCOLAR MAXWELL
              </span>
              <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-[#162644]">
                Tres Pilares Inseparables
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#4A5160] max-w-md">
              Inspirados en los principios de John C. Maxwell para guiar cada aula de Primaria y
              Secundaria.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSTITUTIONAL_PILLARS.map((pillar) => {
              const cardClasses =
                pillar.accent === 'crimson'
                  ? 'bg-[#8C1D2F] text-white border-[#6E1523]'
                  : pillar.accent === 'navy'
                  ? 'bg-[#162644] text-white border-[#0E192E]'
                  : 'bg-[#D99B26] text-[#162644] border-[#b77f16]';

              const numColor =
                pillar.accent === 'gold' ? 'text-[#8C1D2F]' : 'text-[#D99B26]';
              const subColor =
                pillar.accent === 'gold' ? 'text-[#162644]/85' : 'text-[#FAF8F5]/80';

              return (
                <article
                  key={pillar.id}
                  className={`p-7 border transition-transform duration-300 hover:-translate-y-1 ${cardClasses}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-heading text-xs font-extrabold tracking-[0.2em] tabular-nums ${numColor}`}
                    >
                      PILAR {pillar.number}
                    </span>
                    <span className={`font-heading text-[10px] uppercase tracking-[0.14em] ${subColor}`}>
                      {pillar.subtitle}
                    </span>
                  </div>
                  <h4 className="mt-4 font-serif text-2xl font-bold leading-tight">
                    {pillar.title}
                  </h4>
                  <p className={`mt-3 text-sm leading-relaxed ${subColor}`}>
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
