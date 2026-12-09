'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { EDUCATIONAL_LEVELS, SIGNATURE_PROGRAMS } from '@/data/maxwellData';

interface EducationalProposalSectionProps {
  onNavigateSection: (id: string) => void;
}

export const EducationalProposalSection: React.FC<EducationalProposalSectionProps> = ({
  onNavigateSection,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="propuesta"
      aria-label="Propuesta Educativa Primaria y Secundaria Turno Tarde"
      className="relative bg-white py-20 lg:py-28 border-b border-[#E2DDD5]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Intro */}
        <div className="max-w-3xl">
          <span className="font-heading text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#8C1D2F]">
            [04] · PROPUESTA EDUCATIVA · TURNO TARDE
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.1] text-[#162644]">
            Dos niveles dedicados.{' '}
            <span className="italic text-[#8C1D2F]">Una formación trascendente.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#4A5160] leading-relaxed">
            Atendemos exclusivamente <strong>Nivel Primario (1° a 6°)</strong> y{' '}
            <strong>Nivel Secundario (1° a 6°)</strong> en <strong>Turno Tarde</strong>,
            acompañando el crecimiento académico y de liderazgo de cada estudiante en Sucre.
          </p>
        </div>

        {/* Asymmetric Split Modules for Primaria & Secundaria */}
        <div className="mt-14 space-y-20 lg:space-y-28">
          {EDUCATIONAL_LEVELS.map((level, idx) => {
            const isPrimaria = level.id === 'primaria';
            return (
              <div
                key={level.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-12 border-t border-[#E2DDD5]"
              >
                {/* Left Editorial Narrative (Sticky on desktop) */}
                <div
                  className={`lg:col-span-5 lg:sticky lg:top-28 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <span
                    className={`inline-block font-heading text-[10px] font-extrabold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full ${
                      isPrimaria
                        ? 'bg-[#8C1D2F] text-white'
                        : 'bg-[#162644] text-[#D99B26]'
                    }`}
                  >
                    {level.badge}
                  </span>

                  <h3 className="mt-4 font-serif text-3xl sm:text-4xl font-bold text-[#162644]">
                    {level.title}
                  </h3>
                  <p className="mt-1.5 font-heading text-xs font-bold uppercase tracking-[0.15em] text-[#9A6810]">
                    {level.grades}
                  </p>

                  <p className="mt-5 text-[15px] text-[#2B303A] leading-[1.75]">
                    {level.lead}
                  </p>

                  <ul className="mt-7 space-y-4">
                    {level.pillars.map((pillar) => (
                      <li
                        key={pillar.title}
                        className="bg-[#FAF8F5] border border-[#E2DDD5] p-4 flex items-start gap-3.5"
                      >
                        <span
                          className={`mt-0.5 w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0 ${
                            isPrimaria
                              ? 'bg-[#8C1D2F] text-white'
                              : 'bg-[#162644] text-[#D99B26]'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <div>
                          <h4 className="font-heading text-xs font-extrabold uppercase tracking-[0.1em] text-[#162644]">
                            {pillar.title}
                          </h4>
                          <p className="mt-1 text-xs sm:text-[13px] text-[#4A5160] leading-relaxed">
                            {pillar.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => onNavigateSection('formulario-gestion-2027')}
                      className="h-11 bg-[#D99B26] hover:bg-[#c5891c] text-[#162644] font-heading text-xs font-extrabold uppercase tracking-[0.15em] px-6 rounded-full inline-flex items-center gap-2 transition-colors"
                    >
                      <span>Postular a {level.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Right Staggered Real Photography Gallery */}
                <div
                  className={`lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <motion.figure
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55 }}
                    className="sm:col-span-2 bg-[#FAF8F5] p-2 border border-[#E2DDD5] shadow-sm"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#162644]">
                      <img
                        src={level.photos[0].src}
                        alt={level.photos[0].alt}
                        style={{
                          objectPosition: level.photos[0].objectPosition ?? 'center 20%',
                        }}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </div>
                  </motion.figure>

                  {level.photos.slice(1).map((ph, pIdx) => (
                    <motion.figure
                      key={ph.src}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.55, delay: 0.08 * (pIdx + 1) }}
                      className={`bg-[#FAF8F5] p-2 border border-[#E2DDD5] shadow-sm ${
                        pIdx === 1 ? 'sm:translate-y-6' : ''
                      }`}
                    >
                      <div className="aspect-[4/5] overflow-hidden bg-[#162644]">
                        <img
                          src={ph.src}
                          alt={ph.alt}
                          style={{ objectPosition: ph.objectPosition ?? 'center 20%' }}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                        />
                      </div>
                    </motion.figure>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Programas Insignia Maxwell (6 Programs) */}
        <div className="mt-20 pt-14 border-t border-[#E2DDD5]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-heading text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#8C1D2F]">
                VIDA FORMATIVA · PRIMARIA Y SECUNDARIA
              </span>
              <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-[#162644]">
                Programas Insignia que viven en acción
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigateSection('eventos-2026')}
              className="self-start font-heading text-xs font-bold uppercase tracking-[0.15em] text-[#8C1D2F] editorial-link"
            >
              Explorar galería 2026
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SIGNATURE_PROGRAMS.map((prog) => (
              <article
                key={prog.number}
                className="bg-[#FAF8F5] border border-[#E2DDD5] p-6 hover:border-[#D99B26] transition-colors"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-heading text-lg font-extrabold text-[#D99B26] tabular-nums">
                    {prog.number}
                  </span>
                  <span className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#8C1D2F]">
                    {prog.category}
                  </span>
                </div>
                <h4 className="mt-3 font-serif text-xl font-bold text-[#162644]">
                  {prog.title}
                </h4>
                <p className="mt-2 text-xs sm:text-sm text-[#4A5160] leading-relaxed">
                  {prog.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
