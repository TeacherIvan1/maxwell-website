import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Colegio John C. Maxwell · Formando Líderes Para El Futuro | Sucre, Bolivia',
  description:
    'Portal institucional oficial de la Unidad Educativa Colegio John C. Maxwell en Sucre, Bolivia. Nivel Primario (1° a 6°) y Nivel Secundario (1° a 6°) en Turno Tarde. Admisiones Gestión 2027.',
  keywords: [
    'Colegio John C. Maxwell',
    'Sucre Bolivia',
    'Primaria Turno Tarde',
    'Secundaria Turno Tarde',
    'Liderazgo y Neurooratoria',
    'Admisiones 2027 Sucre',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Open+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#FAF8F5] text-[#2B303A] font-sans antialiased selection:bg-[#D99B26]/30 selection:text-[#162644]">
        {children}
      </body>
    </html>
  );
}
