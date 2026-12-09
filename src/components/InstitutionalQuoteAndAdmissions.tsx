'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  CreditCard,
  ExternalLink,
  FileText,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Users,
} from 'lucide-react';
import {
  ADMISSION_TRACKS_2027,
  COURSE_OPTION_GROUPS_2027,
  INSTITUTION_INFO,
  WHATSAPP_CONTACT_URL,
  WHATSAPP_NUMBER,
} from '@/data/maxwellData';
import type { AdmissionStep, AdmissionTrackId } from '@/types/portal';

type FormMode = 'preinscripcion' | 'continuidad';
type PreinscriptionKind = 'Estudiante Nuevo' | 'Estudiante de Traslado';

const STEP_ICON_MAP: Record<
  AdmissionStep['icon'],
  React.ComponentType<{ className?: string }>
> = {
  form: ClipboardList,
  docs: FileText,
  payment: CreditCard,
  interview: Users,
};

function getTodayIsoLocal(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDateDisplay(iso: string): string {
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export const InstitutionalQuoteAndAdmissions: React.FC = () => {
  const [openTrackId, setOpenTrackId] = useState<AdmissionTrackId>('nuevo');
  const [formMode, setFormMode] = useState<FormMode>('preinscripcion');
  const [preKind, setPreKind] = useState<PreinscriptionKind>('Estudiante Nuevo');

  const [studentName, setStudentName] = useState('');
  const [courseLevel, setCourseLevel] = useState('1° de Primaria');
  const [guardianName, setGuardianName] = useState('');
  const [phone, setPhone] = useState('');
  const [formDate, setFormDate] = useState<string>(() => getTodayIsoLocal());
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const [formError, setFormError] = useState('');
  const [copied, setCopied] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState<{
    studentName: string;
    courseLevel: string;
    guardianName: string;
    phone: string;
    modeLabel: string;
    messageText: string;
    whatsappHref: string;
  } | null>(null);

  const prefersReducedMotion = useReducedMotion();

  const confirmationSentence = useMemo(
    () =>
      formMode === 'continuidad'
        ? 'Confirmo que mi hijo(a) continuará sus estudios en el Colegio John C. Maxwell (Turno Tarde) durante la Gestión 2027.'
        : 'Solicito la preinscripción de mi hijo(a) en el Colegio John C. Maxwell (Primaria / Secundaria · Turno Tarde) para la Gestión 2027.',
    [formMode]
  );

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanStudent = studentName.trim();
    const cleanGuardian = guardianName.trim();
    const cleanPhone = phone.trim();
    const cleanNotes = notes.trim();

    if (!cleanStudent) {
      setFormError('Por favor ingresa el nombre completo del estudiante.');
      return;
    }
    if (!cleanGuardian) {
      setFormError('Por favor ingresa el nombre del padre, madre o tutor.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 7) {
      setFormError('Ingresa un número de celular de contacto válido (mínimo 7 dígitos).');
      return;
    }
    if (!formDate) {
      setFormError('Selecciona la fecha del formulario.');
      return;
    }
    if (!confirmed) {
      setFormError('Debes marcar la casilla de confirmación para enviar el formulario.');
      return;
    }

    const modeLabel =
      formMode === 'continuidad'
        ? 'Confirmación de Continuidad 2027 (Estudiante Regular)'
        : `Preinscripción / Postulación 2027 (${preKind})`;

    const lines = [
      'FORMULARIO DE ADMISIONES GESTIÓN 2027: COLEGIO JOHN C. MAXWELL',
      'Unidad Educativa Colegio John C. Maxwell · "Formando Líderes Para El Futuro"',
      'Modalidad de Atención: Nivel Primario y Nivel Secundario · Turno Tarde',
      '',
      `Modalidad: ${modeLabel}`,
      `Nombre completo del estudiante: ${cleanStudent}`,
      `Nivel y Curso para 2027: ${courseLevel} (Turno Tarde)`,
      `Nombre del padre, madre o tutor: ${cleanGuardian}`,
      `Celular de contacto: ${cleanPhone}`,
      `Fecha: ${formatDateDisplay(formDate)}`,
    ];

    if (cleanNotes) {
      lines.push(`Consultas / Observaciones: ${cleanNotes}`);
    }

    lines.push(`Confirmación: ${confirmationSentence}`);
    lines.push('');
    lines.push(`Sede oficial: ${INSTITUTION_INFO.address}`);

    const messageText = lines.join('\n');
    const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      messageText
    )}`;

    setFormError('');
    setCopied(false);
    setSubmittedPayload({
      studentName: cleanStudent,
      courseLevel,
      guardianName: cleanGuardian,
      phone: cleanPhone,
      modeLabel,
      messageText,
      whatsappHref,
    });

    window.open(whatsappHref, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.messageText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = submittedPayload.messageText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleResetForm = () => {
    setSubmittedPayload(null);
    setStudentName('');
    setGuardianName('');
    setPhone('');
    setNotes('');
    setConfirmed(false);
    setFormError('');
    setCopied(false);
    setFormDate(getTodayIsoLocal());
  };

  return (
    <section
      id="admisiones"
      aria-label="Cita institucional y Admisiones Gestión 2027"
      className="relative editorial-paper border-b border-[#E2DDD5]"
    >
      {/* Part 1: Walton Monumental Quote Spread [06] */}
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 pt-20 pb-16 border-b border-[#E2DDD5]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="font-heading text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#8C1D2F]">
              [06] · COMPROMISO Y ADMISIONES 2027
            </span>

            <div className="mt-6 pt-8 pb-8 border-y border-[#162644]/20">
              <blockquote className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.14] text-[#162644]">
                "Formamos estudiantes que{' '}
                <span className="italic text-[#8C1D2F]">asumen responsabilidades</span> con criterio
                ético, voz propia y base académica en Sucre."
              </blockquote>
              <p className="mt-5 font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#9A6810]">
                Colegio John C. Maxwell · Primaria y Secundaria · Turno Tarde
              </p>
            </div>
          </div>

          {/* Paired Staggered Real Student Photos */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 items-start">
            <figure className="bg-white p-1.5 border border-[#E2DDD5] shadow-md">
              <div className="aspect-[4/5] overflow-hidden bg-[#162644]">
                <img
                  src="/images/maxwell-2026/01-estudiantes/01-estudiantes-05.webp"
                  alt="Estudiante de Primaria del Colegio John C. Maxwell"
                  style={{ objectPosition: 'center 15%' }}
                  className="w-full h-full object-cover"
                />
              </div>
            </figure>
            <figure className="bg-white p-1.5 border border-[#E2DDD5] shadow-md translate-y-6">
              <div className="aspect-[4/5] overflow-hidden bg-[#162644]">
                <img
                  src="/images/maxwell-2026/12-gobierno-estudiantil/12-gobierno-estudiantil-03.webp"
                  alt="Entrega de credencial estudiantil en Colegio John C. Maxwell"
                  style={{ objectPosition: 'center 18%' }}
                  className="w-full h-full object-cover"
                />
              </div>
            </figure>
          </div>
        </div>
      </div>

      {/* Part 2: Complete Admisiones 2027 Workspace */}
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        {/* Admissions Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6">
            <span className="font-heading text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#8C1D2F]">
              PROCESO DE ADMISIÓN · GESTIÓN 2027
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#162644] leading-tight">
              Admisiones y Continuidad <span className="text-[#8C1D2F]">2027</span>
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs sm:text-sm text-[#2B303A] space-y-1">
              <p className="font-semibold text-[#162644]">
                {INSTITUTION_INFO.levelsSummary}
              </p>
              <p className="inline-flex items-center gap-2 text-[#4A5160]">
                <Phone className="w-3.5 h-3.5 text-[#8C1D2F]" />
                <span>
                  WhatsApp Directo:{' '}
                  <a
                    href={WHATSAPP_CONTACT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#8C1D2F] hover:underline tabular-nums"
                  >
                    {INSTITUTION_INFO.phone}
                  </a>
                </span>
              </p>
            </div>

            <a
              href={WHATSAPP_CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 shrink-0 bg-[#D99B26] hover:bg-[#c5891c] text-[#162644] font-heading text-xs font-extrabold uppercase tracking-[0.15em] px-6 rounded-full inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>CONTÁCTANOS</span>
            </a>
          </div>
        </div>

        {/* Left: Requisitos Accordion | Right: WhatsApp Form */}
        <div className="mt-12 pt-10 border-t border-[#E2DDD5] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Requisitos de Admisión 2027 */}
          <div id="requisitos-2027" className="lg:col-span-6 scroll-mt-28">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
              <div>
                <span className="font-heading text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#8C1D2F]">
                  DOCUMENTACIÓN Y PASOS · TURNO TARDE
                </span>
                <h3 className="mt-1 font-serif text-2xl sm:text-[28px] font-bold text-[#162644]">
                  Requisitos de Admisión 2027
                </h3>
              </div>
              <span className="font-heading text-[10px] font-bold uppercase tracking-[0.14em] text-[#162644] bg-white border border-[#E2DDD5] px-3 py-1.5">
                {INSTITUTION_INFO.streetShort}
              </span>
            </div>

            <div
              className="space-y-3"
              role="region"
              aria-label="Requisitos de Admisión Gestión 2027"
            >
              {ADMISSION_TRACKS_2027.map((track) => {
                const isOpen = openTrackId === track.id;
                return (
                  <div
                    key={track.id}
                    className={`border transition-colors duration-200 ${
                      isOpen ? 'border-[#162644]' : 'border-[#E2DDD5]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenTrackId(track.id)}
                      aria-expanded={isOpen}
                      aria-controls={`admission-panel-${track.id}`}
                      className={`w-full px-5 py-4 flex items-center justify-between gap-3 text-left transition-colors ${
                        isOpen
                          ? 'bg-[#162644] text-white'
                          : 'bg-white hover:bg-[#FAF8F5] text-[#162644]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          aria-hidden="true"
                          className={`w-6 h-6 inline-flex items-center justify-center shrink-0 ${
                            isOpen ? 'text-[#D99B26]' : 'text-[#8C1D2F]'
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="w-4 h-4" />
                          ) : (
                            <Plus className="w-4 h-4" />
                          )}
                        </span>
                        <span
                          className={`font-heading text-xs sm:text-[13px] font-bold uppercase tracking-[0.1em] ${
                            isOpen ? 'text-[#D99B26]' : 'text-[#162644]'
                          }`}
                        >
                          {track.label}
                        </span>
                      </div>

                      <span
                        className={`hidden sm:inline-block font-heading text-[10px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 shrink-0 ${
                          isOpen
                            ? 'bg-white/10 text-[#FAF8F5]'
                            : 'bg-[#FAF8F5] text-[#4A5160] border border-[#E2DDD5]'
                        }`}
                      >
                        {track.badge}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`admission-panel-${track.id}`}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden bg-white"
                        >
                          <div className="p-5 sm:p-6">
                            <p className="text-xs sm:text-sm text-[#4A5160] leading-relaxed mb-5 pb-4 border-b border-[#E2DDD5]">
                              {track.summary}
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {track.steps.map((step) => {
                                const StepIcon = STEP_ICON_MAP[step.icon];
                                return (
                                  <div
                                    key={step.stepNumber}
                                    className="bg-[#FAF8F5] border border-[#E2DDD5] p-4 flex flex-col"
                                  >
                                    <div className="flex items-center justify-between gap-2 mb-3">
                                      <span className="w-9 h-9 bg-[#162644] text-[#D99B26] inline-flex items-center justify-center">
                                        <StepIcon className="w-4 h-4" />
                                      </span>
                                      <span className="font-heading text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#8C1D2F] tabular-nums">
                                        PASO {step.stepNumber}
                                      </span>
                                    </div>
                                    <h4 className="font-heading text-xs sm:text-sm font-bold text-[#162644]">
                                      {step.title}
                                    </h4>
                                    <p className="mt-1.5 text-xs text-[#4A5160] leading-relaxed">
                                      {step.description}
                                    </p>
                                    {step.documents && (
                                      <ul className="mt-3 space-y-1.5 text-xs text-[#162644]">
                                        {step.documents.map((doc) => (
                                          <li key={doc} className="flex items-start gap-2">
                                            <span
                                              aria-hidden="true"
                                              className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#8C1D2F] shrink-0"
                                            />
                                            <span>{doc}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Formulario Gestión 2027 -> WhatsApp +591 75755339 */}
          <div
            id="formulario-gestion-2027"
            className="lg:col-span-6 scroll-mt-28 bg-white border border-[#E2DDD5] border-t-4 border-t-[#8C1D2F] p-6 sm:p-8 shadow-[0_14px_40px_rgba(22,38,68,0.06)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-heading text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#8C1D2F]">
                  UNIDAD EDUCATIVA COLEGIO JOHN C. MAXWELL
                </span>
                <h3 className="mt-1 font-serif text-2xl sm:text-[28px] font-bold text-[#162644]">
                  Formulario Gestión 2027
                </h3>
                <p className="mt-1 font-serif italic text-sm text-[#9A6810]">
                  "Formando Líderes Para El Futuro" · Primaria y Secundaria (Turno Tarde)
                </p>
              </div>
              <img
                src="/images/maxwell-shield.svg"
                alt="Escudo Colegio John C. Maxwell"
                className="w-11 h-auto hidden sm:block shrink-0"
              />
            </div>

            {/* Mode Switcher */}
            <div
              role="tablist"
              aria-label="Modalidad de inscripción 2027"
              className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 bg-[#FAF8F5] p-1.5 border border-[#E2DDD5]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={formMode === 'preinscripcion'}
                onClick={() => {
                  setFormMode('preinscripcion');
                  setSubmittedPayload(null);
                  setFormError('');
                }}
                className={`px-3.5 py-2.5 text-left transition-all ${
                  formMode === 'preinscripcion'
                    ? 'bg-[#8C1D2F] text-white'
                    : 'bg-transparent text-[#2B303A] hover:bg-white'
                }`}
              >
                <span className="block font-heading text-[11px] font-bold uppercase tracking-[0.12em]">
                  Preinscripción 2027
                </span>
                <span
                  className={`block text-[11px] mt-0.5 ${
                    formMode === 'preinscripcion' ? 'text-[#F7EBCE]' : 'text-[#4A5160]'
                  }`}
                >
                  Estudiante Nuevo o Traslado
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={formMode === 'continuidad'}
                onClick={() => {
                  setFormMode('continuidad');
                  setSubmittedPayload(null);
                  setFormError('');
                }}
                className={`px-3.5 py-2.5 text-left transition-all ${
                  formMode === 'continuidad'
                    ? 'bg-[#162644] text-white'
                    : 'bg-transparent text-[#2B303A] hover:bg-white'
                }`}
              >
                <span className="block font-heading text-[11px] font-bold uppercase tracking-[0.12em]">
                  Continuidad 2027
                </span>
                <span
                  className={`block text-[11px] mt-0.5 ${
                    formMode === 'continuidad' ? 'text-[#D99B26]' : 'text-[#4A5160]'
                  }`}
                >
                  Estudiante Regular
                </span>
              </button>
            </div>

            {submittedPayload ? (
              <div
                role="status"
                className="mt-6 bg-[#FAF8F5] border border-[#D99B26]/60 p-6 space-y-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#8C1D2F] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-lg font-bold text-[#162644]">
                      ¡Formulario Listo para WhatsApp!
                    </h4>
                    <p className="mt-1 text-xs sm:text-sm text-[#2B303A] leading-relaxed">
                      Datos preparados para <strong>{submittedPayload.studentName}</strong> (
                      <strong>{submittedPayload.courseLevel} · Turno Tarde</strong>) en modalidad{' '}
                      <strong>{submittedPayload.modeLabel}</strong> hacia el WhatsApp{' '}
                      <strong>{INSTITUTION_INFO.phone}</strong>.
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-[#E2DDD5] p-4">
                  <p className="font-heading text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#8C1D2F] mb-2">
                    Mensaje generado
                  </p>
                  <pre className="whitespace-pre-wrap font-sans text-xs text-[#162644] leading-relaxed">
                    {submittedPayload.messageText}
                  </pre>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={submittedPayload.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#D99B26] hover:bg-[#c5891c] text-[#162644] font-heading text-xs font-extrabold uppercase tracking-[0.14em] py-3.5 px-4 inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Abrir WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="flex-1 bg-white hover:bg-[#FAF8F5] text-[#162644] border border-[#162644] font-heading text-xs font-bold uppercase tracking-[0.14em] py-3.5 px-4 inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-[#8C1D2F]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                    <span>{copied ? '¡Texto Copiado!' : 'Copiar texto'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleResetForm}
                  className="w-full bg-[#162644] hover:bg-[#8C1D2F] text-white font-heading text-xs font-bold uppercase tracking-[0.14em] py-3.5 px-5 transition-colors"
                >
                  REALIZAR OTRO REGISTRO 2027
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="mt-5 space-y-4" noValidate>
                {formError && (
                  <div
                    role="alert"
                    className="p-3 bg-[#8C1D2F]/10 border border-[#8C1D2F] text-xs font-semibold text-[#8C1D2F]"
                  >
                    {formError}
                  </div>
                )}

                {formMode === 'preinscripcion' && (
                  <div>
                    <span className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#162644] mb-1.5">
                      Tipo de Postulación *
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(['Estudiante Nuevo', 'Estudiante de Traslado'] as const).map(
                        (kind) => (
                          <button
                            key={kind}
                            type="button"
                            onClick={() => setPreKind(kind)}
                            className={`py-2.5 px-3 border font-heading text-[11px] font-bold uppercase tracking-wider transition-colors ${
                              preKind === kind
                                ? 'bg-[#162644] text-[#D99B26] border-[#162644]'
                                : 'bg-[#FAF8F5] text-[#2B303A] border-[#E2DDD5] hover:border-[#8C1D2F]'
                            }`}
                          >
                            {kind}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="mx-student"
                    className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#162644] mb-1.5"
                  >
                    Nombre completo del estudiante *
                  </label>
                  <input
                    id="mx-student"
                    name="studentName"
                    type="text"
                    value={studentName}
                    onChange={(e) => {
                      setStudentName(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder="Ej. Mateo Vargas Quispe"
                    className="w-full h-11 px-3.5 bg-[#FAF8F5] border border-[#E2DDD5] text-sm text-[#162644] placeholder:text-[#4A5160]/65 focus:border-[#8C1D2F] focus:bg-white transition-colors"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="mx-course"
                    className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#162644] mb-1.5"
                  >
                    Nivel y Curso para 2027 (Turno Tarde) *
                  </label>
                  <select
                    id="mx-course"
                    name="courseLevel"
                    value={courseLevel}
                    onChange={(e) => setCourseLevel(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#FAF8F5] border border-[#E2DDD5] text-sm text-[#162644] focus:border-[#8C1D2F] focus:bg-white transition-colors"
                    required
                  >
                    {COURSE_OPTION_GROUPS_2027.map((group) => (
                      <optgroup key={group.groupLabel} label={group.groupLabel}>
                        {group.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="mx-guardian"
                    className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#162644] mb-1.5"
                  >
                    Nombre del padre, madre o tutor *
                  </label>
                  <input
                    id="mx-guardian"
                    name="guardianName"
                    type="text"
                    value={guardianName}
                    onChange={(e) => {
                      setGuardianName(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder="Ej. Ana María Quispe de Vargas"
                    className="w-full h-11 px-3.5 bg-[#FAF8F5] border border-[#E2DDD5] text-sm text-[#162644] placeholder:text-[#4A5160]/65 focus:border-[#8C1D2F] focus:bg-white transition-colors"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="mx-phone"
                      className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#162644] mb-1.5"
                    >
                      Celular de contacto *
                    </label>
                    <input
                      id="mx-phone"
                      name="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder="Ej. 75755339"
                      className="w-full h-11 px-3.5 bg-[#FAF8F5] border border-[#E2DDD5] text-sm text-[#162644] placeholder:text-[#4A5160]/65 focus:border-[#8C1D2F] focus:bg-white transition-colors tabular-nums"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="mx-date"
                      className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#162644] mb-1.5"
                    >
                      Fecha *
                    </label>
                    <input
                      id="mx-date"
                      name="formDate"
                      type="date"
                      value={formDate}
                      onChange={(e) => {
                        setFormDate(e.target.value);
                        if (formError) setFormError('');
                      }}
                      className="w-full h-11 px-3.5 bg-[#FAF8F5] border border-[#E2DDD5] text-sm text-[#162644] focus:border-[#8C1D2F] focus:bg-white transition-colors tabular-nums"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="mx-notes"
                    className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#162644] mb-1.5"
                  >
                    Consultas / Observaciones (Opcional)
                  </label>
                  <textarea
                    id="mx-notes"
                    name="notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Unidad educativa anterior (si es traslado) o consultas sobre el Turno Tarde..."
                    className="w-full p-3 bg-[#FAF8F5] border border-[#E2DDD5] text-sm text-[#162644] placeholder:text-[#4A5160]/65 focus:border-[#8C1D2F] focus:bg-white transition-colors resize-none"
                  />
                </div>

                <label className="flex items-start gap-3 p-3.5 bg-[#FAF8F5] border border-[#E2DDD5] cursor-pointer hover:border-[#8C1D2F] transition-colors">
                  <input
                    id="mx-confirm"
                    type="checkbox"
                    checked={confirmed}
                    onChange={(e) => {
                      setConfirmed(e.target.checked);
                      if (formError) setFormError('');
                    }}
                    className="mt-0.5 w-4 h-4 accent-[#8C1D2F] shrink-0"
                    required
                  />
                  <span className="text-xs text-[#162644] leading-relaxed">
                    {confirmationSentence}
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full bg-[#8C1D2F] hover:bg-[#6E1523] active:scale-[0.99] text-white font-heading text-xs font-extrabold uppercase tracking-[0.16em] py-4 px-5 inline-flex items-center justify-center gap-2.5 transition-all shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 text-[#D99B26]" />
                  <span>Enviar Postulación por WhatsApp ({INSTITUTION_INFO.phone})</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
