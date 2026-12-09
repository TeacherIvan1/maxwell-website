'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { OFFICIAL_SOCIAL_LINKS, WHATSAPP_CONTACT_URL } from '@/data/maxwellData';
import { SocialIcon } from './SocialIcons';

export const FloatingSocialRail: React.FC = () => {
  return (
    <aside
      aria-label="Redes sociales oficiales del Colegio John C. Maxwell"
      className="hidden lg:flex fixed left-3.5 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-1 bg-[#162644]/95 backdrop-blur-sm border border-[#D99B26]/35 p-1.5 rounded-full shadow-[0_12px_28px_rgba(14,25,46,0.22)]"
    >
      {OFFICIAL_SOCIAL_LINKS.map((social) => (
        <a
          key={social.id}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.ariaLabel}
          title={`${social.label} · ${social.handle}`}
          className="group relative w-9 h-9 rounded-full inline-flex items-center justify-center text-[#FAF8F5] hover:bg-[#D99B26] hover:text-[#162644] transition-colors duration-200"
        >
          <SocialIcon platform={social.id} className="w-4 h-4" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-full ml-3 whitespace-nowrap bg-[#162644] text-[#FAF8F5] font-heading text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1.5 rounded border border-[#D99B26]/45 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-md"
          >
            {social.label}
          </span>
        </a>
      ))}

      <span className="w-5 h-px bg-white/20 my-0.5" aria-hidden="true" />

      <a
        href={WHATSAPP_CONTACT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp al Colegio John C. Maxwell (+591 75755339)"
        title="WhatsApp +591 75755339"
        className="group relative w-9 h-9 rounded-full inline-flex items-center justify-center bg-[#D99B26] text-[#162644] hover:bg-[#e5aa36] transition-colors duration-200"
      >
        <MessageCircle className="w-4 h-4" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-full ml-3 whitespace-nowrap bg-[#162644] text-[#D99B26] font-heading text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1.5 rounded border border-[#D99B26]/45 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-md"
        >
          WhatsApp
        </span>
      </a>
    </aside>
  );
};
