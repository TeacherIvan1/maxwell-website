'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  INSTITUTION_INFO,
  OFFICIAL_EDUCATION_LINKS,
  OFFICIAL_SOCIAL_LINKS,
  WHATSAPP_CONTACT_URL,
} from '@/data/maxwellData';
import { SocialIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  const [showSubscribeForm, setShowSubscribeForm] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Ingresa un correo electrónico válido (ej. familia@correo.com).');
      return;
    }
    setEmailError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="contacto" className="w-full pb-16 sm:pb-20">
      {/* Top Crimson-Gold Accent Rule */}
      <div className="w-full h-1 bg-gradient-to-r from-[#8C1D2F] via-[#D99B26] to-[#162644]" />

      {/* Part 1: Boletín & Contact Strip */}
      <div className="bg-white border-b border-[#E2DDD5]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-4 lg:col-span-3 px-6 sm:px-8 py-12 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[#E2DDD5]">
            <img
              src="/images/maxwell-logo.svg"
              alt="Logotipo oficial del Colegio John C. Maxwell"
              className="h-24 w-auto object-contain"
            />
          </div>

          <div className="md:col-span-8 lg:col-span-9 px-6 sm:px-10 lg:px-14 py-12 flex flex-col justify-center">
            <span className="font-heading text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#8C1D2F]">
              BOLETÍN INSTITUCIONAL · SUCRE, BOLIVIA
            </span>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#162644] max-w-2xl">
              Mantente informado sobre Admisiones 2027 y la vida estudiantil Maxwell
            </h2>

            {!showSubscribeForm && !subscribed && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowSubscribeForm(true)}
                  className="h-11 bg-[#162644] hover:bg-[#8C1D2F] text-white font-heading text-xs font-bold uppercase tracking-[0.16em] px-7 rounded-full transition-colors"
                >
                  SUSCRIBIRSE AL BOLETÍN
                </button>
                <a
                  href={WHATSAPP_CONTACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 bg-[#D99B26] hover:bg-[#c5891c] text-[#162644] font-heading text-xs font-extrabold uppercase tracking-[0.16em] px-7 rounded-full inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WHATSAPP {INSTITUTION_INFO.phone}</span>
                </a>
              </div>
            )}

            {showSubscribeForm && !subscribed && (
              <form onSubmit={handleSubscribe} className="mt-6 max-w-xl" noValidate>
                <label htmlFor="maxwell-newsletter-email" className="sr-only">
                  Correo electrónico para boletín institucional
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    id="maxwell-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="familia@correo.com"
                    className="flex-1 h-11 px-4 bg-[#FAF8F5] border border-[#E2DDD5] text-sm text-[#162644] placeholder:text-[#4A5160]/65 focus:border-[#8C1D2F] focus:bg-white transition-colors"
                    required
                  />
                  <button
                    type="submit"
                    className="h-11 bg-[#8C1D2F] hover:bg-[#6E1523] text-white font-heading text-xs font-bold uppercase tracking-[0.16em] px-6 transition-colors shrink-0"
                  >
                    CONFIRMAR
                  </button>
                </div>
                {emailError && (
                  <p role="alert" className="mt-2 text-xs font-semibold text-[#8C1D2F]">
                    {emailError}
                  </p>
                )}
              </form>
            )}

            {subscribed && (
              <div
                role="status"
                className="mt-6 inline-flex items-center gap-3 bg-[#FAF8F5] border border-[#D99B26] px-5 py-3.5 text-sm text-[#162644] max-w-xl"
              >
                <CheckCircle2 className="w-5 h-5 text-[#8C1D2F] shrink-0" />
                <span>
                  <strong>¡Suscripción registrada!</strong> Recibirás novedades de{' '}
                  {INSTITUTION_INFO.name}.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Part 2: Deep Navy Main Footer */}
      <div className="bg-[#162644] text-[#FAF8F5]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            {/* Column 1: Negative Official Brand Logo & Identity */}
            <div className="sm:col-span-2 lg:col-span-4 space-y-4">
              <img
                src="/images/maxwell-logo-negative.svg"
                alt="Colegio John C. Maxwell — Escudo oficial en negativo"
                className="h-16 w-auto object-contain"
              />
              <p className="text-xs sm:text-[13px] text-[#FAF8F5]/85 leading-relaxed max-w-sm">
                <strong>{INSTITUTION_INFO.legalName}</strong> · “{INSTITUTION_INFO.motto}”.
                Primera institución educativa de Sucre que forma líderes en{' '}
                <strong>Nivel Primario</strong> y <strong>Nivel Secundario</strong> en{' '}
                <strong>Turno Tarde</strong>.
              </p>

              <div className="pt-2 flex items-center gap-2">
                {OFFICIAL_SOCIAL_LINKS.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.ariaLabel}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D99B26] text-white hover:text-[#162644] inline-flex items-center justify-center transition-colors"
                  >
                    <SocialIcon platform={soc.id} className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Navegación Editorial */}
            <div className="lg:col-span-2">
              <h3 className="font-heading text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#D99B26]">
                CAPÍTULOS
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px] text-[#FAF8F5]/85">
                <li>
                  <a href="#inicio" className="hover:text-[#D99B26] transition-colors">
                    01 · Inicio
                  </a>
                </li>
                <li>
                  <a href="#identidad" className="hover:text-[#D99B26] transition-colors">
                    02 · Identidad y Pilares
                  </a>
                </li>
                <li>
                  <a href="#indicadores" className="hover:text-[#D99B26] transition-colors">
                    03 · Indicadores Maxwell
                  </a>
                </li>
                <li>
                  <a href="#propuesta" className="hover:text-[#D99B26] transition-colors">
                    04 · Primaria y Secundaria
                  </a>
                </li>
                <li>
                  <a href="#eventos-2026" className="hover:text-[#D99B26] transition-colors">
                    05 · Eventos 2026
                  </a>
                </li>
                <li>
                  <a href="#admisiones" className="hover:text-[#D99B26] transition-colors">
                    06 · Admisiones 2027
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Contacto Directo */}
            <div className="lg:col-span-3">
              <h3 className="font-heading text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#D99B26]">
                CONTACTO OFICIAL
              </h3>
              <ul className="mt-4 space-y-3 text-xs sm:text-[13px] text-[#FAF8F5]/90">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D99B26] shrink-0 mt-0.5" />
                  <span>{INSTITUTION_INFO.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#D99B26] shrink-0" />
                  <span>{INSTITUTION_INFO.levelsSummary}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#D99B26] shrink-0" />
                  <a
                    href={WHATSAPP_CONTACT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#D99B26] hover:underline tabular-nums"
                  >
                    {INSTITUTION_INFO.phone} (WhatsApp)
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#D99B26] shrink-0" />
                  <a
                    href={`mailto:${INSTITUTION_INFO.email}`}
                    className="hover:text-[#D99B26] transition-colors break-all"
                  >
                    {INSTITUTION_INFO.email}
                  </a>
                </li>
              </ul>

              <div className="mt-5 pt-4 border-t border-white/10 space-y-2 text-xs">
                {OFFICIAL_EDUCATION_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-[#FAF8F5]/75 hover:text-[#D99B26] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                ))}
              </div>
            </div>

            {/* Column 4: Ubicación Google Maps Sucre */}
            <div className="lg:col-span-3">
              <h3 className="font-heading text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#D99B26]">
                UBICACIÓN EN SUCRE
              </h3>
              <div className="mt-4 overflow-hidden border border-[#D99B26]/35 bg-[#0E192E] h-40">
                <iframe
                  title="Mapa de ubicación del Colegio John C. Maxwell en Calle Arenales N° 210, Sucre"
                  src={INSTITUTION_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <a
                href={INSTITUTION_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D99B26] hover:underline"
              >
                <span>Abrir en Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#FAF8F5]/70">
            <p>
              © {INSTITUTION_INFO.copyrightYear} {INSTITUTION_INFO.legalName} · Sucre, Bolivia.
              Todos los derechos reservados.
            </p>
            <p className="font-heading uppercase tracking-[0.14em] text-[#D99B26]">
              Primaria y Secundaria · Turno Tarde
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
