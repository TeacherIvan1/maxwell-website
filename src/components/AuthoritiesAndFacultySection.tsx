'use client';

import React, { useState } from 'react';
import { Award, BookOpen, GraduationCap, Users } from 'lucide-react';
import {
  AUTHORITIES,
  PRIMARY_FACULTY_GUIDES,
  SECONDARY_FACULTY_GUIDES,
} from '@/data/maxwellData';

export const AuthoritiesAndFacultySection: React.FC = () => {
  const [facultyTab, setFacultyTab] = useState<'primaria' | 'secundaria'>('primaria');

  const activeGuides =
    facultyTab === 'primaria' ? PRIMARY_FACULTY_GUIDES : SECONDARY_FACULTY_GUIDES;

  return (
    <section
      id="plantel-docente"
      aria-label="Autoridades institucionales y profesores guías"
      className="relative bg-white py-20 lg:py-24 border-b border-[#E2DDD5] scroll-mt-24"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="font-heading text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#8C1D2F]">
            DIRECCIÓN Y PLANTEL DOCENTE · TURNO TARDE
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#162644]">
            Autoridades y Profesores Guías
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A5160] leading-relaxed">
            Liderazgo directivo cercano y docentes especializados que acompañan cada grado de
            Primaria y Secundaria en el Turno Tarde.
          </p>
        </div>

        {/* Authorities Cards */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {AUTHORITIES.map((auth, idx) => (
            <article
              key={auth.name}
              className="bg-[#FAF8F5] border border-[#E2DDD5] border-t-4 border-t-[#162644] p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-heading text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#8C1D2F]">
                    {auth.role}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-[#162644] text-[#D99B26] inline-flex items-center justify-center shrink-0">
                    {idx === 0 ? (
                      <Award className="w-4 h-4" />
                    ) : (
                      <BookOpen className="w-4 h-4" />
                    )}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-2xl sm:text-[26px] font-bold text-[#162644]">
                  {auth.name}
                </h3>
                <p className="mt-3 text-sm text-[#2B303A] leading-relaxed">
                  {auth.bio}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2DDD5] flex items-center gap-2 text-[11px] font-heading font-bold uppercase tracking-[0.14em] text-[#9A6810]">
                <img
                  src="/images/maxwell-shield.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-5 w-auto"
                />
                <span>Colegio John C. Maxwell · Sucre</span>
              </div>
            </article>
          ))}
        </div>

        {/* Profesores Guías Primaria & Secundaria Toggle */}
        <div className="mt-12 bg-[#FAF8F5] border border-[#E2DDD5] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2DDD5]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#8C1D2F] text-white inline-flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#162644]">
                  Profesores Guías por Curso
                </h3>
                <p className="text-xs text-[#4A5160]">
                  Acompañamiento pedagógico personalizado · 1° a 6° en Turno Tarde
                </p>
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Seleccionar nivel del plantel docente"
              className="inline-flex bg-white p-1 border border-[#E2DDD5] self-start"
            >
              <button
                type="button"
                role="tab"
                aria-selected={facultyTab === 'primaria'}
                onClick={() => setFacultyTab('primaria')}
                className={`px-4 py-2 font-heading text-[11px] font-bold uppercase tracking-[0.13em] transition-colors ${
                  facultyTab === 'primaria'
                    ? 'bg-[#8C1D2F] text-white'
                    : 'text-[#2B303A] hover:text-[#8C1D2F]'
                }`}
              >
                Nivel Primario
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={facultyTab === 'secundaria'}
                onClick={() => setFacultyTab('secundaria')}
                className={`px-4 py-2 font-heading text-[11px] font-bold uppercase tracking-[0.13em] transition-colors ${
                  facultyTab === 'secundaria'
                    ? 'bg-[#162644] text-[#D99B26]'
                    : 'text-[#2B303A] hover:text-[#162644]'
                }`}
              >
                Nivel Secundario
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeGuides.map((guide) => (
              <div
                key={guide.grade}
                className="bg-white border border-[#E2DDD5] p-5 flex items-start gap-3.5"
              >
                <span className="mt-0.5 w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#E2DDD5] text-[#8C1D2F] inline-flex items-center justify-center shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </span>
                <div>
                  <span className="block font-heading text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#9A6810]">
                    {guide.grade}
                  </span>
                  <p className="mt-1 font-serif text-base font-bold text-[#162644]">
                    {guide.teachers}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
