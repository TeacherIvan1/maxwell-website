'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { RADIAL_INDICATORS } from '@/data/maxwellData';

interface RadialIndicatorsSectionProps {
  onNavigateSection: (id: string) => void;
}

const RADIAL_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330] as const;

export const RadialIndicatorsSection: React.FC<RadialIndicatorsSectionProps> = ({
  onNavigateSection,
}) => {
  const [activeId, setActiveId] = useState<string>(RADIAL_INDICATORS[0].id);
  const prefersReducedMotion = useReducedMotion();

  const activeItem =
    RADIAL_INDICATORS.find((item) => item.id === activeId) ?? RADIAL_INDICATORS[0];

  return (
    <section
      id="indicadores"
      aria-label="Indicadores visuales sobre fotografía institucional"
      className="relative bg-[#FAF8F5] py-20 lg:py-28 border-b border-[#E2DDD5]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <span className="font-heading text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#8C1D2F]">
            [03] · ENFOQUE INSTITUCIONAL
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.12] text-[#162644]">
            Cuatro pilares medibles en la vida diaria escolar
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#4A5160] leading-relaxed">
            Selecciona cada indicador radial para explorar cómo organizamos nuestra jornada
            exclusiva de Turno Tarde en Primaria, Secundaria y Neurooratoria.
          </p>
        </div>

        {/* 4 Full-Bleed Photography Cards with Interactive Walton Radial Rings */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {RADIAL_INDICATORS.map((item) => {
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                aria-pressed={isSelected}
                className={`group relative text-left aspect-[4/5] overflow-hidden bg-[#162644] border-2 transition-all duration-300 ${
                  isSelected
                    ? 'border-[#D99B26] shadow-[0_20px_48px_rgba(22,38,68,0.28)] -translate-y-1'
                    : 'border-[#E2DDD5] hover:border-[#8C1D2F]'
                }`}
              >
                <img
                  src={item.photo.src}
                  alt={item.photo.alt}
                  style={{ objectPosition: item.photo.objectPosition ?? 'center 22%' }}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />

                {/* Soft dark editorial scrim */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isSelected
                      ? 'bg-gradient-to-t from-[#0E192E] via-[#162644]/70 to-[#0E192E]/45'
                      : 'bg-gradient-to-t from-[#0E192E] via-[#162644]/55 to-[#0E192E]/30'
                  }`}
                />

                {/* Top Badge */}
                <div className="absolute top-4 inset-x-4 flex items-center justify-between">
                  <span className="font-heading text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#D99B26] tabular-nums">
                    INDICADOR {item.code}
                  </span>
                  <span
                    className={`w-2.5 h-2.5 rounded-full transition-colors ${
                      isSelected ? 'bg-[#D99B26]' : 'bg-white/40'
                    }`}
                  />
                </div>

                {/* Centered Interactive SVG Radial Ring + Gold Core */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none pb-12">
                  <div className="relative w-36 h-36 flex items-center justify-center">
                    <svg
                      viewBox="0 0 160 160"
                      className="w-full h-full"
                      aria-hidden="true"
                    >
                      {/* Outer thin concentric ring */}
                      <circle
                        cx="80"
                        cy="80"
                        r="70"
                        fill="none"
                        stroke="rgba(250, 248, 245, 0.35)"
                        strokeWidth="1"
                      />
                      {/* Inner dashed orbit ring */}
                      <circle
                        cx="80"
                        cy="80"
                        r="54"
                        fill="none"
                        stroke="rgba(217, 155, 38, 0.45)"
                        strokeWidth="1"
                        strokeDasharray="3 5"
                      />
                      {/* 12 radial ticks / nodes */}
                      {RADIAL_ANGLES.map((angle) => {
                        const rad = (angle * Math.PI) / 180;
                        const x1 = 80 + 58 * Math.cos(rad);
                        const y1 = 80 + 58 * Math.sin(rad);
                        const x2 = 80 + 68 * Math.cos(rad);
                        const y2 = 80 + 68 * Math.sin(rad);
                        return (
                          <g key={angle}>
                            <line
                              x1={x1}
                              y1={y1}
                              x2={x2}
                              y2={y2}
                              stroke={
                                isSelected
                                  ? 'rgba(217, 155, 38, 0.9)'
                                  : 'rgba(250, 248, 245, 0.4)'
                              }
                              strokeWidth={angle % 90 === 0 ? '2' : '1'}
                            />
                            {angle % 90 === 0 && (
                              <circle
                                cx={x2}
                                cy={y2}
                                r="2.5"
                                fill={isSelected ? '#D99B26' : '#FAF8F5'}
                              />
                            )}
                          </g>
                        );
                      })}

                      {/* Animated Gold Arc when active */}
                      <motion.circle
                        cx="80"
                        cy="80"
                        r="70"
                        fill="none"
                        stroke="#D99B26"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray="440"
                        initial={false}
                        animate={{
                          strokeDashoffset: isSelected ? 110 : 440,
                          opacity: isSelected ? 1 : 0,
                        }}
                        transition={{
                          duration: prefersReducedMotion ? 0.05 : 0.65,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        transform="rotate(-90 80 80)"
                      />
                    </svg>

                    {/* Gold Core Pill */}
                    <div
                      className={`absolute w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
                        isSelected
                          ? 'bg-[#D99B26] text-[#162644] scale-105'
                          : 'bg-[#D99B26]/90 text-[#162644] group-hover:scale-105'
                      }`}
                    >
                      <span className="font-heading text-xs font-extrabold tracking-[0.08em] text-center px-1 tabular-nums">
                        {item.metric}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Card Title */}
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#D99B26]">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Indicator Expanded Editorial Detail Bar */}
        <motion.div
          key={activeItem.id}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 bg-white border border-[#E2DDD5] border-t-4 border-t-[#D99B26] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-sm"
        >
          <div className="lg:col-span-7">
            <span className="font-heading text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#8C1D2F]">
              INDICADOR SELECCIONADO · {activeItem.metric}
            </span>
            <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-[#162644]">
              {activeItem.title}
            </h3>
            <p className="mt-3 text-sm sm:text-[15px] text-[#2B303A] leading-relaxed">
              {activeItem.description}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-5 lg:border-l lg:border-[#E2DDD5] lg:pl-8">
            <ul className="space-y-2">
              {activeItem.highlights.map((hl) => (
                <li
                  key={hl}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#162644]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#8C1D2F] shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onNavigateSection(activeItem.targetSection)}
              className="self-start h-11 bg-[#162644] hover:bg-[#8C1D2F] text-white font-heading text-[11px] font-bold uppercase tracking-[0.15em] px-6 rounded-full inline-flex items-center gap-2 transition-colors"
            >
              <span>{activeItem.ctaLabel}</span>
              <ArrowRight className="w-4 h-4 text-[#D99B26]" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
