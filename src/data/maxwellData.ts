import type {
  AdmissionTrack,
  AuthorityItem,
  ChapterItem,
  CourseOptionGroup,
  EducationalLevelItem,
  Event2026Item,
  FacultyGuideItem,
  PhotoRef,
  PillarItem,
  RadialIndicatorItem,
  SignatureProgramItem,
  SocialLinkItem,
} from '@/types/portal';

export const WHATSAPP_NUMBER = '59175755339';

export const WHATSAPP_CONTACT_URL =
  'https://wa.me/59175755339?text=' +
  encodeURIComponent(
    'Hola Colegio John C. Maxwell, quisiera recibir información sobre Admisiones 2027 (Nivel Primario y Secundario · Turno Tarde).'
  );

export const INSTITUTION_INFO = {
  name: 'Colegio John C. Maxwell',
  legalName: 'Unidad Educativa Colegio John C. Maxwell',
  motto: 'Formando Líderes Para El Futuro',
  heroSubtitle:
    'Primera institución educativa de Sucre que forma líderes · Primaria y Secundaria · Turno Tarde',
  address: 'Calle Arenales N° 210 (entre Loa y Destacamento 111), Sucre, Bolivia',
  streetShort: 'Calle Arenales N° 210',
  city: 'Sucre, Chuquisaca, Bolivia',
  phone: '+591 75755339',
  phoneHref: 'tel:+59175755339',
  email: 'colegiojohnmaxwellsucre@gmail.com',
  domain: 'colegiojohnmaxwell.com',
  schedule: 'Turno Tarde · Lunes a Viernes',
  levelsSummary: 'Nivel Primario (1° a 6°) y Nivel Secundario (1° a 6°) · Turno Tarde',
  academicYear: 'Gestión 2027',
  copyrightYear: 2026,
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Calle+Arenales+210+Sucre+Bolivia',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Calle+Arenales+210,+Sucre,+Bolivia&output=embed',
} as const;

export const OFFICIAL_SOCIAL_LINKS: readonly SocialLinkItem[] = [
  {
    id: 'facebook',
    label: 'Facebook',
    handle: '/ColegioJohnCMaxwell',
    url: 'https://www.facebook.com/ColegioJohnCMaxwell',
    ariaLabel: 'Visitar página oficial de Colegio John C. Maxwell en Facebook',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@colegiojohnmaxwell',
    url: 'https://www.instagram.com/colegiojohnmaxwell',
    ariaLabel: 'Visitar perfil oficial de Colegio John C. Maxwell en Instagram',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@colegiojohnmaxwell',
    url: 'https://www.tiktok.com/@colegiojohnmaxwell',
    ariaLabel: 'Visitar perfil oficial de Colegio John C. Maxwell en TikTok',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '@colegiojohncmaxwell',
    url: 'https://www.youtube.com/@colegiojohncmaxwell',
    ariaLabel: 'Visitar canal oficial de Colegio John C. Maxwell en YouTube',
  },
] as const;

export const OFFICIAL_EDUCATION_LINKS = [
  {
    id: 'minedu',
    label: 'Ministerio de Educación de Bolivia',
    url: 'https://www.minedu.gob.bo/',
  },
  {
    id: 'dde-chuquisaca',
    label: 'Dirección Departamental de Educación Chuquisaca',
    url: 'https://ddechuquisaca.gob.bo/',
  },
] as const;

export const CHAPTERS: readonly ChapterItem[] = [
  {
    number: '01',
    id: 'inicio',
    title: 'Formando Líderes Para El Futuro',
    subtitle: 'Inicio · Primera institución educativa de Sucre que forma líderes',
    shortLabel: 'Inicio',
  },
  {
    number: '02',
    id: 'identidad',
    title: 'Identidad, Misión y Pilares',
    subtitle: '¿Qué significa formar líderes hoy? · Valores y propósito Maxwell',
    shortLabel: 'Identidad y Pilares',
  },
  {
    number: '03',
    id: 'indicadores',
    title: 'Indicadores Maxwell',
    subtitle: 'Primaria, Secundaria, Turno Tarde y Liderazgo con Neurooratoria',
    shortLabel: 'Indicadores Maxwell',
  },
  {
    number: '04',
    id: 'propuesta',
    title: 'Propuesta Educativa',
    subtitle: 'Nivel Primario (1° a 6°) y Nivel Secundario (1° a 6°) en Turno Tarde',
    shortLabel: 'Propuesta Educativa',
  },
  {
    number: '05',
    id: 'eventos-2026',
    title: 'Vida Estudiantil 2026',
    subtitle: 'Archivo fotográfico interactivo de los 19 eventos reales Maxwell',
    shortLabel: 'Eventos 2026',
  },
  {
    number: '06',
    id: 'admisiones',
    title: 'Admisiones 2027',
    subtitle: 'Formulario WhatsApp, requisitos, autoridades y contacto oficial',
    shortLabel: 'Admisiones 2027',
  },
] as const;

export const HERO_FLOATING_PHOTOS: readonly PhotoRef[] = [
  {
    src: '/images/maxwell-2026/01-estudiantes/01-estudiantes-01.webp',
    alt: 'Estudiante de Primaria del Colegio John C. Maxwell con uniforme institucional',
    objectPosition: 'center 15%',
  },
  {
    src: '/images/maxwell-2026/05-club-oratoria/05-club-oratoria-01.webp',
    alt: 'Estudiante de Secundaria exponiendo en el Club de Oratoria Maxwell',
    objectPosition: 'center 20%',
  },
  {
    src: '/images/maxwell-2026/01-estudiantes/01-estudiantes-03.webp',
    alt: 'Estudiante de Primaria del Colegio John C. Maxwell',
    objectPosition: 'center 15%',
  },
  {
    src: '/images/maxwell-2026/12-gobierno-estudiantil/12-gobierno-estudiantil-02.webp',
    alt: 'Representante del Gobierno Estudiantil Maxwell 2026 con credencial oficial',
    objectPosition: 'center 18%',
  },
  {
    src: '/images/maxwell-2026/01-estudiantes/01-estudiantes-06.webp',
    alt: 'Estudiante de Secundaria del Colegio John C. Maxwell con uniforme oficial',
    objectPosition: 'center 15%',
  },
  {
    src: '/images/maxwell-2026/19-feria-ciencias-pri/19-feria-ciencias-pri-02.webp',
    alt: 'Estudiantes de Primaria en la Feria de Ciencias Maxwell 2026',
    objectPosition: 'center 20%',
  },
] as const;

export const HERO_PANORAMIC_PHOTO: PhotoRef = {
  src: '/images/maxwell-2026/09-desfile-25-mayo/09-desfile-25-mayo-01.webp',
  alt: 'Abanderados y delegación del Colegio John C. Maxwell en el Desfile del 25 de Mayo en Sucre',
  objectPosition: 'center 22%',
};

export const ORBITAL_IDENTITY_PHOTOS: readonly PhotoRef[] = [
  {
    src: '/images/maxwell-2026/01-estudiantes/01-estudiantes-02.webp',
    alt: 'Estudiante de Primaria con insignia Maxwell',
    objectPosition: 'center 15%',
  },
  {
    src: '/images/maxwell-2026/05-club-oratoria/05-club-oratoria-02.webp',
    alt: 'Práctica de oratoria y liderazgo estudiantil',
    objectPosition: 'center 20%',
  },
  {
    src: '/images/maxwell-2026/07-1er-aniversario/07-1er-aniversario-01.webp',
    alt: 'Comunidad docente y estudiantil en el 1er Aniversario Maxwell',
    objectPosition: 'center 25%',
  },
  {
    src: '/images/maxwell-2026/15-innovacion-tec/15-innovacion-tec-03.webp',
    alt: 'Estudiantes trabajando en robótica e innovación tecnológica',
    objectPosition: 'center 20%',
  },
  {
    src: '/images/maxwell-2026/16-romeo-julieta/16-romeo-julieta-01.webp',
    alt: 'Obra Romeo y Julieta del Teatro Maxwell',
    objectPosition: 'center 18%',
  },
  {
    src: '/images/maxwell-2026/17-proyecto-ayni/17-proyecto-ayni-01.webp',
    alt: 'Proyecto Social Institucional AYNI en Michkha Mayo',
    objectPosition: 'center 25%',
  },
  {
    src: '/images/maxwell-2026/01-estudiantes/01-estudiantes-04.webp',
    alt: 'Estudiante de Primaria en uniforme oficial Maxwell',
    objectPosition: 'center 15%',
  },
  {
    src: '/images/maxwell-2026/18-feria-ciencias-sec/18-feria-ciencias-sec-01.webp',
    alt: 'Estudiantes de Secundaria en Feria de Ciencias Maxwell',
    objectPosition: 'center 18%',
  },
] as const;

export const MISSION_VISION = {
  mission:
    'Formar estudiantes responsables con valores éticos, liderazgo positivo y base académica sólida, mediante una enseñanza cercana y práctica en Primaria y Secundaria.',
  vision:
    'Consolidarnos como un colegio de referencia en Sucre y Bolivia por la preparación académica y humana de nuestros estudiantes.',
} as const;

export const INSTITUTIONAL_PILLARS: readonly PillarItem[] = [
  {
    id: 'formacion-integral',
    number: '01',
    title: 'Formación Integral',
    subtitle: 'Estudio, carácter y expresión',
    description:
      'Trabajamos habilidades académicas, emocionales y de expresión oral a lo largo de la vida escolar.',
    accent: 'crimson',
  },
  {
    id: 'liderazgo-valores',
    number: '02',
    title: 'Liderazgo con Valores',
    subtitle: 'Ética y servicio',
    description:
      'Fomentamos el criterio ético, la disciplina diaria y el compromiso con la comunidad de Sucre.',
    accent: 'navy',
  },
  {
    id: 'excelencia-academica',
    number: '03',
    title: 'Excelencia Académica',
    subtitle: 'Rigor con guía docente',
    description:
      'Plan de estudios exigente con neurooratoria, prácticas científicas y profesores guías capacitados.',
    accent: 'gold',
  },
] as const;

export const RADIAL_INDICATORS: readonly RadialIndicatorItem[] = [
  {
    id: 'ind-primaria',
    code: '01',
    metric: '1° a 6°',
    title: 'Nivel Primario',
    subtitle: 'Bases sólidas en Turno Tarde',
    description:
      'De 1° a 6° de Primaria consolidamos lectura, escritura, matemática, ciencias y hábitos de estudio.',
    highlights: [
      'Comprensión lectora y matemática práctica',
      'Convivencia escolar basada en el respeto diario',
      'Seguimiento cercano por profesores guías',
    ],
    photo: {
      src: '/images/maxwell-2026/19-feria-ciencias-pri/19-feria-ciencias-pri-02.webp',
      alt: 'Estudiantes de Primaria durante la Feria de Ciencias Primaria Maxwell 2026',
      objectPosition: 'center 22%',
    },
    targetSection: 'propuesta',
    ctaLabel: 'Explorar Nivel Primario',
  },
  {
    id: 'ind-secundaria',
    code: '02',
    metric: '1° a 6°',
    title: 'Nivel Secundario',
    subtitle: 'Preparación universitaria y criterio',
    description:
      'De 1° a 6° de Secundaria fortalecemos análisis crítico, prácticas científicas, expresión oral y orientación vocacional.',
    highlights: [
      'Liderazgo estudiantil y toma de decisiones',
      'Rigor en ciencias, tecnología y humanidades',
      'Preparación para el ingreso universitario',
    ],
    photo: {
      src: '/images/maxwell-2026/18-feria-ciencias-sec/18-feria-ciencias-sec-02.webp',
      alt: 'Estudiantes de Secundaria presentando proyectos científicos en el Colegio John C. Maxwell',
      objectPosition: 'center 22%',
    },
    targetSection: 'propuesta',
    ctaLabel: 'Explorar Nivel Secundario',
  },
  {
    id: 'ind-turno-tarde',
    code: '03',
    metric: 'TARDE',
    title: 'Turno Tarde Exclusivo',
    subtitle: 'Primaria y Secundaria · Jornada dedicada',
    description:
      'Toda la actividad escolar funciona exclusivamente en Turno Tarde, lo que ordena el horario familiar y el trabajo en aula.',
    highlights: [
      'Atención exclusiva para Primaria y Secundaria',
      'Sede en Calle Arenales N° 210',
      'Clubes de oratoria, ciencias, teatro y servicio',
    ],
    photo: {
      src: '/images/maxwell-2026/07-1er-aniversario/07-1er-aniversario-01.webp',
      alt: 'Comunidad educativa del Colegio John C. Maxwell en el patio institucional',
      objectPosition: 'center 22%',
    },
    targetSection: 'admisiones',
    ctaLabel: 'Postular al Turno Tarde',
  },
  {
    id: 'ind-neurooratoria',
    code: '04',
    metric: 'LÍDER',
    title: 'Liderazgo y Neurooratoria',
    subtitle: 'Primera institución en Sucre que forma líderes',
    description:
      'Programa inspirado en John C. Maxwell que entrena seguridad al hablar en público, escucha activa y manejo emocional.',
    highlights: [
      'Club de Oratoria y debates intercolegiales',
      'Elección democrática de Gobierno Estudiantil',
      'Proyecto Social AYNI y servicio comunitario',
    ],
    photo: {
      src: '/images/maxwell-2026/05-club-oratoria/05-club-oratoria-01.webp',
      alt: 'Estudiante liderando una ponencia en el Club de Oratoria Maxwell',
      objectPosition: 'center 20%',
    },
    targetSection: 'eventos-2026',
    ctaLabel: 'Ver eventos de liderazgo',
  },
] as const;

export const EDUCATIONAL_LEVELS: readonly EducationalLevelItem[] = [
  {
    id: 'primaria',
    badge: 'NIVEL 01 · TURNO TARDE',
    title: 'Nivel Primario',
    grades: '1° a 6° de Primaria · Turno Tarde',
    shift: 'Turno Tarde',
    lead: 'En Primaria asentamos bases firmes en lectura, escritura, cálculo, ciencias y expresión oral dentro de un grupo cercano.',
    pillars: [
      {
        title: 'Base académica sólida',
        description:
          'Trabajamos comprensión lectora, escritura, matemática, ciencias e inglés con clases ordenadas y prácticas progresivas.',
      },
      {
        title: 'Formación en valores',
        description:
          'Respeto, puntualidad, empatía y responsabilidad se practican todos los días dentro del aula.',
      },
      {
        title: 'Acompañamiento personalizado',
        description:
          'Cada grado tiene un profesor guía que sigue de cerca el avance y las dudas de sus estudiantes.',
      },
    ],
    photos: [
      {
        src: '/images/maxwell-2026/19-feria-ciencias-pri/19-feria-ciencias-pri-01.webp',
        alt: 'Estudiantes de Primaria exponiendo en Feria de Ciencias Primaria Maxwell',
        objectPosition: 'center 20%',
      },
      {
        src: '/images/maxwell-2026/02-feria-nativa/02-feria-nativa-02.webp',
        alt: 'Estudiante de Primaria en la Feria Nativa Maxwell',
        objectPosition: 'center 18%',
      },
      {
        src: '/images/maxwell-2026/03-dia-del-nino/03-dia-del-nino-02.webp',
        alt: 'Celebración estudiantil del Día del Niño en Colegio John C. Maxwell',
        objectPosition: 'center 20%',
      },
    ],
  },
  {
    id: 'secundaria',
    badge: 'NIVEL 02 · TURNO TARDE',
    title: 'Nivel Secundario',
    grades: '1° a 6° de Secundaria · Turno Tarde',
    shift: 'Turno Tarde',
    lead: 'En Secundaria profundizamos la exigencia académica, la neurooratoria y el criterio personal para que cada estudiante llegue bien preparado a la universidad.',
    pillars: [
      {
        title: 'Liderazgo y toma de decisiones',
        description:
          'Los estudiantes coordinan equipos de trabajo, practican neurooratoria y participan en su representación estudiantil.',
      },
      {
        title: 'Exigencia académica con acompañamiento',
        description:
          'Mantenemos nivel alto en ciencias y humanidades con seguimiento directo del profesor guía.',
      },
      {
        title: 'Visión de futuro',
        description:
          'Visitas a facultades universitarias y charlas vocacionales ayudan a definir la carrera profesional.',
      },
    ],
    photos: [
      {
        src: '/images/maxwell-2026/18-feria-ciencias-sec/18-feria-ciencias-sec-01.webp',
        alt: 'Estudiantes de Secundaria en la Feria de Ciencias Secundaria Maxwell',
        objectPosition: 'center 18%',
      },
      {
        src: '/images/maxwell-2026/11-industrias-alim/11-industrias-alim-02.webp',
        alt: 'Visita académica de Secundaria a la Carrera de Ingeniería en Industrias Alimentarias',
        objectPosition: 'center 20%',
      },
      {
        src: '/images/maxwell-2026/15-innovacion-tec/15-innovacion-tec-01.webp',
        alt: 'Equipo de Secundaria en campeonato de electricidad, electrónica y tecnología',
        objectPosition: 'center 22%',
      },
    ],
  },
] as const;

export const SIGNATURE_PROGRAMS: readonly SignatureProgramItem[] = [
  {
    number: '01',
    title: 'Liderazgo y Neurooratoria',
    category: 'Programa Insignia',
    description:
      'Prácticas de seguridad escénica, comunicación clara, escucha activa y manejo emocional.',
  },
  {
    number: '02',
    title: 'Club de Oratoria',
    category: 'Expresión y Debate',
    description:
      'Sesiones semanales de discurso argumentativo y participación en debates intercolegiales de Sucre.',
  },
  {
    number: '03',
    title: 'Ferias de Ciencias Primaria y Secundaria',
    category: 'Investigación',
    description:
      'Experimentos de biología, matemática y ciencias naturales presentados por ambos niveles.',
  },
  {
    number: '04',
    title: 'Innovación, Tecnología y Robótica',
    category: 'Futuro Digital',
    description:
      'Talleres de electrónica y prototipos con participación en campeonatos distritales.',
  },
  {
    number: '05',
    title: 'Teatro y Artes Escénicas Maxwell',
    category: 'Cultura y Arte',
    description:
      'Obras como "Romeo y Julieta", danza folclórica y exposiciones de artes plásticas para las familias.',
  },
  {
    number: '06',
    title: 'Proyecto Social Institucional AYNI',
    category: 'Compromiso Social',
    description:
      'Visitas solidarias a comunidades de Chuquisaca donde los estudiantes colaboran directamente.',
  },
] as const;

export const EVENT_CATEGORIES_2026 = [
  'Todos',
  'Liderazgo y Oratoria',
  'Ciencia y Tecnología',
  'Arte y Teatro',
  'Comunidad y Desfiles',
] as const;

export const EVENTS_2026: readonly Event2026Item[] = [
  {
    id: 'club-oratoria',
    slug: '05-club-oratoria',
    title: 'Club de Oratoria y Neurooratoria',
    category: 'Liderazgo y Oratoria',
    eventType: 'Liderazgo Estudiantil',
    dateLabel: 'Gestión 2026',
    excerpt:
      'Estudiantes practican oratoria, postura y seguridad escénica en el atril oficial Maxwell.',
    description:
      'Reuniones y presentaciones del Club de Oratoria del Colegio John C. Maxwell donde los estudiantes practican dominio escénico y argumentación clara.',
    leadPhoto: {
      src: '/images/maxwell-2026/05-club-oratoria/05-club-oratoria-01.webp',
      alt: 'Estudiante exponiendo en el Club de Oratoria del Colegio John C. Maxwell',
      objectPosition: 'center 20%',
    },
    gallery: [
      {
        src: '/images/maxwell-2026/05-club-oratoria/05-club-oratoria-01.webp',
        alt: 'Estudiante frente al micrófono en el Club de Oratoria',
        objectPosition: 'center 20%',
      },
      {
        src: '/images/maxwell-2026/05-club-oratoria/05-club-oratoria-02.webp',
        alt: 'Discurso estudiantil en jornada de oratoria Maxwell',
        objectPosition: 'center 20%',
      },
      {
        src: '/images/maxwell-2026/05-club-oratoria/05-club-oratoria-03.webp',
        alt: 'Presentación escénica y expresión artística en evento de oratoria',
        objectPosition: 'center 18%',
      },
    ],
  },
  {
    id: 'gobierno-estudiantil',
    slug: '12-gobierno-estudiantil',
    title: 'Gobierno Estudiantil Maxwell 2026',
    category: 'Liderazgo y Oratoria',
    eventType: 'Democracia Escolar',
    dateLabel: 'Gestión 2026',
    excerpt:
      'El Tribunal Electoral entregó credenciales oficiales a los representantes estudiantiles.',
    description:
      'Acto de acreditación y posesión del Gobierno Estudiantil del Colegio John C. Maxwell junto al Órgano Electoral Plurinacional.',
    leadPhoto: {
      src: '/images/maxwell-2026/12-gobierno-estudiantil/12-gobierno-estudiantil-02.webp',
      alt: 'Representante del Gobierno Estudiantil Maxwell mostrando su credencial oficial',
      objectPosition: 'center 18%',
    },
    gallery: [
      {
        src: '/images/maxwell-2026/12-gobierno-estudiantil/12-gobierno-estudiantil-02.webp',
        alt: 'Estudiante acreditada como parte del Gobierno Estudiantil Maxwell 2026',
        objectPosition: 'center 18%',
      },
      {
        src: '/images/maxwell-2026/12-gobierno-estudiantil/12-gobierno-estudiantil-03.webp',
        alt: 'Entrega de credencial electoral estudiantil en el Colegio John C. Maxwell',
        objectPosition: 'center 18%',
      },
    ],
  },
  {
    id: 'radio-solana',
    slug: '08-radio-solana',
    title: 'Visita a Radio SOLANA',
    category: 'Liderazgo y Oratoria',
    eventType: 'Comunicación y Medios',
    dateLabel: 'Gestión 2026',
    excerpt:
      'Estudiantes de Secundaria contaron su experiencia escolar en una entrevista radial en vivo.',
    description:
      'Una delegación de Secundaria visitó los estudios de Radio SOLANA en Sucre y aplicó al aire sus prácticas de comunicación y neurooratoria.',
    leadPhoto: {
      src: '/images/maxwell-2026/08-radio-solana/08-radio-solana-01.webp',
      alt: 'Estudiantes del Colegio John C. Maxwell en los estudios de Radio SOLANA',
      objectPosition: 'center 20%',
    },
    gallery: [
      {
        src: '/images/maxwell-2026/08-radio-solana/08-radio-solana-01.webp',
        alt: 'Delegación Maxwell en la cabina principal de Radio SOLANA',
        objectPosition: 'center 20%',
      },
      {
        src: '/images/maxwell-2026/08-radio-solana/08-radio-solana-02.webp',
        alt: 'Equipo estudiantil y docente guía durante la visita a Radio SOLANA',
        objectPosition: 'center 20%',
      },
    ],
  },
  {
    id: 'innovacion-tec',
    slug: '15-innovacion-tec',
    title: 'Innovación, Tecnología y Liderazgo',
    category: 'Ciencia y Tecnología',
    eventType: 'Campeonato Distrital',
    dateLabel: 'Gestión 2026',
    excerpt:
      'Equipos del colegio compitieron en el Campeonato Distrital de Electricidad, Electrónica y Tecnología.',
    description:
      'Estudiantes del Colegio John C. Maxwell armaron y calibraron prototipos electrónicos y circuitos para la competencia distrital.',
    leadPhoto: {
      src: '/images/maxwell-2026/15-innovacion-tec/15-innovacion-tec-01.webp',
      alt: 'Estudiantes con certificados en campeonato de electricidad y electrónica',
      objectPosition: 'center 22%',
    },
    gallery: [
      {
        src: '/images/maxwell-2026/15-innovacion-tec/15-innovacion-tec-01.webp',
        alt: 'Equipo Maxwell premiado en el campeonato de electricidad y electrónica',
        objectPosition: 'center 22%',
      },
      {
        src: '/images/maxwell-2026/15-innovacion-tec/15-innovacion-tec-02.webp',
        alt: 'Delegación completa junto a docentes en el escenario del certamen',
        objectPosition: 'center 20%',
      },
      {
        src: '/images/maxwell-2026/15-innovacion-tec/15-innovacion-tec-03.webp',
        alt: 'Estudiantes calibrando dispositivos electrónicos durante el torneo',
        objectPosition: 'center 20%',
      },
    ],
  },
  {
    id: 'feria-ciencias-sec',
    slug: '18-feria-ciencias-sec',
    title: 'Feria de Ciencias · Nivel Secundario',
    category: 'Ciencia y Tecnología',
    eventType: 'Divulgación Científica',
    dateLabel: 'Gestión 2026',
    excerpt:
      'Cursos de Secundaria expusieron trabajos de Biología y Ciencias Sociales en el patio del colegio.',
    description:
      'Muestra anual de proyectos de Nivel Secundario en el patio de Calle Arenales N° 210 con experimentos y exposiciones abiertas al público.',
    leadPhoto: {
      src: '/images/maxwell-2026/18-feria-ciencias-sec/18-feria-ciencias-sec-02.webp',
      alt: 'Estudiantes de Secundaria presentando proyectos del Área de Biología',
      objectPosition: 'center 22%',
    },
    gallery: [
      {
        src: '/images/maxwell-2026/18-feria-ciencias-sec/18-feria-ciencias-sec-02.webp',
        alt: 'Equipo estudiantil en el stand del Área de Biología',
        objectPosition: 'center 22%',
      },
      {
        src: '/images/maxwell-2026/18-feria-ciencias-sec/18-feria-ciencias-sec-01.webp',
        alt: 'Estudiantes expositores de Secundaria en Feria de Ciencias',
        objectPosition: 'center 18%',
      },
      {
        src: '/images/maxwell-2026/18-feria-ciencias-sec/18-feria-ciencias-sec-03.webp',
        alt: 'Presentación histórica y científica ante visitantes y familias',
        objectPosition: 'center 20%',
      },
    ],
  },
  {
    id: 'feria-ciencias-pri',
    slug: '19-feria-ciencias-pri',
    title: 'Feria de Ciencias · Nivel Primario',
    category: 'Ciencia y Tecnología',
    eventType: 'Ciencia Creativa',
    dateLabel: 'Gestión 2026',
    excerpt:
      'Estudiantes de Primaria presentaron experimentos de matemática y cuidado del medio ambiente.',
    description:
      'Muestra científica de 1° a 6° de Primaria en Turno Tarde con juegos de matemática, ecología y presentaciones orales.',
    leadPhoto: {
      src: '/images/maxwell-2026/19-feria-ciencias-pri/19-feria-ciencias-pri-02.webp',
      alt: 'Estudiantes de Primaria junto a sus docentes en la Feria de Ciencias Maxwell',
      objectPosition: 'center 20%',
    },
    gallery: [
      {
        src: '/images/maxwell-2026/19-feria-ciencias-pri/19-feria-ciencias-pri-02.webp',
        alt: 'Estudiantes de Primaria y autoridades en el stand científico',
        objectPosition: 'center 20%',
      },
      {
        src: '/images/maxwell-2026/19-feria-ciencias-pri/19-feria-ciencias-pri-01.webp',
        alt: 'Presentación ambiental y bosque creativo en Primaria',
        objectPosition: 'center 20%',
      },
      {
        src: '/images/maxwell-2026/19-feria-ciencias-pri/19-feria-ciencias-pri-03.webp',
        alt: 'Área de Matemática y Razonamiento Lógico en Feria de Primaria',
        objectPosition: 'center 20%',
      },
    ],
  },
  {
    id: 'industrias-alim',
    slug: '11-industrias-alim',
    title: 'Visita a Ingeniería en Industrias Alimentarias',
    category: 'Ciencia y Tecnología',
    eventType: 'Orientación Vocacional',
    dateLabel: 'Gestión 2026',
    excerpt:
      'Estudiantes de Secundaria recorrieron laboratorios universitarios y vieron procesos industriales reales.',
    description:
      'Visita de orientación vocacional para Secundaria a los laboratorios de la Carrera de Ingeniería en Industrias Alimentarias.',
    leadPhoto: {
      src: '/images/maxwell-2026/11-industrias-alim/11-industrias-alim-02.webp',
      alt: 'Estudiantes Maxwell observando práctica de laboratorio universitario',
      objectPosition: 'center 20%',
    },
    gallery: [
      {
        src: '/images/maxwell-2026/11-industrias-alim/11-industrias-alim-02.webp',
        alt: 'Demostración práctica en laboratorio universitario',
        objectPosition: 'center 20%',
      },
      {
        src: '/images/maxwell-2026/11-industrias-alim/11-industrias-alim-01.webp',
        alt: 'Grupo estudiantil de Secundaria en el campus universitario',
        objectPosition: 'center 22%',
      },
    ],
  },
  {
    id: 'romeo-julieta',
    slug: '16-romeo-julieta',
    title: '"Romeo y Julieta" · Teatro Maxwell',
    category: 'Arte y Teatro',
    eventType: 'Artes Escénicas',
    dateLabel: 'Gestión 2026',
    excerpt:
      'Obra teatral clásica interpretada por estudiantes del Colegio John C. Maxwell.',
    description:
      'Puesta en escena de "Romeo y Julieta" por el elenco de Teatro Maxwell, con trabajo en dicción, expresión corporal y montaje colectivo.',
    leadPhoto: {
      src: '/images/maxwell-2026/16-romeo-julieta/16-romeo-julieta-01.webp',
      alt: 'Escena principal de la obra teatral Romeo y Julieta del Colegio John C. Maxwell',
      objectPosition: 'center 18%',
    },
    gallery: [
      {
        src: '/images/maxwell-2026/16-romeo-julieta/16-romeo-julieta-01.webp',
        alt: 'Actores estudiantiles en escena de Romeo y Julieta',
        objectPosition: 'center 18%',
      },
      {
        src: '/images/maxwell-2026/16-romeo-julieta/16-romeo-julieta-03.webp',
        alt: 'Diálogo dramático con vestuario de época en Teatro Maxwell',
        objectPosition: 'center 18%',
      },
      {
        src: '/images/maxwell-2026/16-romeo-julieta/16-romeo-julieta-02.webp',
        alt: 'Monólogo escénico sobre tablas Maxwell',
        objectPosition: 'center 16%',
      },
    ],
  },
  {
    id: 'feria-nativa',
    slug: '02-feria-nativa',
    title: 'Feria Nativa e Identidad Cultural',
    category: 'Arte y Teatro',
    eventType: 'Cultura Viva',
    dateLabel: 'Gestión 2026',
    excerpt:
      'Trajes típicos, bailes regionales y exposiciones sobre las costumbres de Bolivia.',
    description:
      'Actividad cultural de Primaria y Secundaria con vestimentas tradicionales y reseñas históricas sobre las regiones del país.',
    leadPhoto: {
      src: '/images/maxwell-2026/02-feria-nativa/02-feria-nativa-01.webp',
      alt: 'Estudiantes con trajes típicos en el patio patrimonial durante la Feria Nativa',
      objectPosition: 'center 25%',
    },
    gallery: [
      {
        src: '/images/maxwell-2026/02-feria-nativa/02-feria-nativa-01.webp',
        alt: 'Grupo estudiantil luciendo trajes típicos regionales',
        objectPosition: 'center 25%',
      },
      {
        src: '/images/maxwell-2026/02-feria-nativa/02-feria-nativa-02.webp',
        alt: 'Estudiante exponiendo sobre cultura chuquisaqueña en Feria Nativa',
        objectPosition: 'center 18%',
      },
      {
        src: '/images/maxwell-2026/02-feria-nativa/02-feria-nativa-03.webp',
        alt: 'Muestra cultural de Oruro y tradiciones andinas en aula',
        objectPosition: 'center 20%',
      },
    ],
  },
  {
    id: 'traje-gala',
    slug: '13-traje-gala',
    title: 'Presentación y Elección en Traje de Gala',
    category: 'Arte y Teatro',
    eventType: 'Gala Estudiantil',
    dateLabel: 'Gestión 2026',
    excerpt:
      'Jornada estudiantil de protocolo, discurso y pasarela en traje formal.',
    description:
      'Certamen escolar donde los representantes de cada curso demostraron desenvolvimiento escénico y oratoria.',
    leadPhoto: {
      src: '/images/maxwell-2026/13-traje-gala/13-traje-gala-01.webp',
      alt: 'Estudiantes galardonados en la presentación y elección en Traje de Gala 2026',
      objectPosition: 'center 18%',
    },
    gallery: [
      {
        src: '/images/maxwell-2026/13-traje-gala/13-traje-gala-01.webp',
        alt: 'Estudiantes portando bandas oficiales en la Gala Maxwell 2026',
        objectPosition: 'center 18%',
      },
      {
        src: '/images/maxwell-2026/13-traje-gala/13-traje-gala-03.webp',
        alt: 'Desfile en pasarela en el patio del Colegio John C. Maxwell',
        objectPosition: 'center 15%',
      },
    ],
  },
  {
    id: 'rey-reina-2026',
    slug: '14-rey-reina-2026',
    title: 'Rey y Reina Maxwell 2026',
    category: 'Arte y Teatro',
    eventType: 'Tradición Escolar',
    dateLabel: 'Gestión 2026',
    excerpt:
      'Encuentro estudiantil con números artísticos, deportes y elección de representantes.',
    description:
      'Jornada de convivencia junto a las familias con presentaciones temáticas preparadas por los cursos.',
    leadPhoto: {
      src: '/images/maxwell-2026/14-rey-reina-2026/14-rey-reina-2026-01.webp',
      alt: 'Estudiantes presentando disciplinas y talentos en Rey y Reina Maxwell 2026',
      objectPosition: 'center 20%',
    },
    gallery: [
      {
        src: '/images/maxwell-2026/14-rey-reina-2026/14-rey-reina-2026-01.webp',
        alt: 'Presentación temática estudiantil en el patio institucional',
        objectPosition: 'center 20%',
      },
      {
        src: '/images/maxwell-2026/14-rey-reina-2026/14-rey-reina-2026-02.webp',
        alt: 'Reconocimiento oficial durante la jornada estudiantil Maxwell 2026',
        objectPosition: 'center 15%',
      },
    ],
  },
  {
    id: 'desfile-25-mayo',
    slug: '09-desfile-25-mayo',
    title: 'Desfile Cívico 25 de Mayo · Sucre',
    category: 'Comunidad y Desfiles',
    eventType: 'Civismo Chuquisaqueño',
    dateLabel: 'Mayo 2026',
    excerpt:
      'El estandarte del Colegio John C. Maxwell recorrió el centro histórico de Sucre el 25 de Mayo.',
    description:
      'Abanderados, escoltas, docentes y estudiantes de Primaria y Secundaria participaron en el desfile cívico de Sucre.',
    leadPhoto: {
      src: '/images/maxwell-2026/09-desfile-25-mayo/09-desfile-25-mayo-01.webp',
      alt: 'Estandarte y abanderados del Colegio John C. Maxwell en el Desfile 25 de Mayo',
      objectPosition: 'center 22%',
    },
    gallery: [
      {
        src: '/images/maxwell-2026/09-desfile-25-mayo/09-desfile-25-mayo-01.webp',
        alt: 'Estudiantes portando el estandarte institucional y tricolor boliviana',
        objectPosition: 'center 22%',
      },
      {
        src: '/images/maxwell-2026/09-desfile-25-mayo/09-desfile-25-mayo-02.webp',
        alt: 'Delegación estudiantil marchando por el centro histórico de Sucre',
        objectPosition: 'center 22%',
      },
      {
        src: '/images/maxwell-2026/09-desfile-25-mayo/09-desfile-25-mayo-03.webp',
        alt: 'Plantel docente acompañando el paso marcial de los estudiantes',
        objectPosition: 'center 20%',
      },
    ],
  },
  {
    id: '1er-aniversario',
    slug: '07-1er-aniversario',
    title: '1er Aniversario Colegio John C. Maxwell',
    category: 'Comunidad y Desfiles',
    eventType: 'Hito Institucional',
    dateLabel: 'Gestión 2026',
    excerpt:
      'Acto conmemorativo del primer aniversario junto a autoridades, docentes y estudiantes.',
    description:
      'Celebración del Primer Aniversario del Colegio John C. Maxwell en Sucre con la presencia de Primaria y Secundaria.',
    leadPhoto: {
      src: '/images/maxwell-2026/07-1er-aniversario/07-1er-aniversario-01.webp',
      alt: 'Autoridades y plantel docente celebrando el 1er Aniversario Maxwell',
      objectPosition: 'center 22%',
    },
    gallery: [
      {
        src: '/images/maxwell-2026/07-1er-aniversario/07-1er-aniversario-01.webp',
        alt: 'Equipo directivo y docentes en el 1er Aniversario institucional',
        objectPosition: 'center 22%',
      },
      {
        src: '/images/maxwell-2026/07-1er-aniversario/07-1er-aniversario-02.webp',
        alt: 'Estudiantes de Primaria participando en el festejo de aniversario',
        objectPosition: 'center 20%',
      },
      {
        src: '/images/maxwell-2026/07-1er-aniversario/07-1er-aniversario-03.webp',
        alt: 'Compartir estudiantil con la torta institucional Maxwell',
        objectPosition: 'center 22%',
      },
    ],
  },
  {
    id: 'proyecto-ayni',
    slug: '17-proyecto-ayni',
    title: 'Proyecto Social Institucional AYNI',
    category: 'Comunidad y Desfiles',
    eventType: 'Proyección Social',
    dateLabel: 'Gestión 2026',
    excerpt:
      'Jornada solidaria y encuentro en la comunidad de Michkha Mayo junto a estudiantes del colegio.',
    description:
      'El Proyecto Social AYNI llevó donaciones y actividades culturales de servicio directo a la comunidad de Michkha Mayo.',
    leadPhoto: {
      src: '/images/maxwell-2026/17-proyecto-ayni/17-proyecto-ayni-01.webp',
      alt: 'Estudiantes Maxwell con el pasacalle del Proyecto Social AYNI en Michkha Mayo',
      objectPosition: 'center 22%',
    },
    gallery: [
      {
        src: '/images/maxwell-2026/17-proyecto-ayni/17-proyecto-ayni-01.webp',
        alt: 'Encuentro comunitario en Michkha Mayo durante el Proyecto AYNI',
        objectPosition: 'center 22%',
      },
      {
        src: '/images/maxwell-2026/17-proyecto-ayni/17-proyecto-ayni-02.webp',
        alt: 'Presentación musical y solidaridad estudiantil en Michkha Mayo',
        objectPosition: 'center 22%',
      },
    ],
  },
  {
    id: 'desfile-institucional',
    slug: '06-desfile',
    title: 'Desfile Institucional y Danza Folclórica',
    category: 'Comunidad y Desfiles',
    eventType: 'Celebración Estudiantil',
    dateLabel: 'Gestión 2026',
    excerpt:
      'Danzas tradicionales y recorrido de estudiantes de Primaria con el estandarte escolar.',
    description:
      'Desfile escolar y acto folclórico realizado en el patio de nuestra sede en Calle Arenales N° 210.',
    leadPhoto: {
      src: '/images/maxwell-2026/06-desfile/06-desfile-01.webp',
      alt: 'Estudiantes de Primaria y docentes encabezando el desfile institucional',
      objectPosition: 'center 22%',
    },
    gallery: [
      {
        src: '/images/maxwell-2026/06-desfile/06-desfile-01.webp',
        alt: 'Desfile de la familia Maxwell con el estandarte oficial',
        objectPosition: 'center 22%',
      },
      {
        src: '/images/maxwell-2026/06-desfile/06-desfile-02.webp',
        alt: 'Comparsa folclórica estudiantil en el patio institucional',
        objectPosition: 'center 24%',
      },
      {
        src: '/images/maxwell-2026/06-desfile/06-desfile-03.webp',
        alt: 'Niños de Nivel Primario disfrutando el recorrido festivo',
        objectPosition: 'center 20%',
      },
    ],
  },
  {
    id: 'dia-del-nino',
    slug: '03-dia-del-nino',
    title: 'Celebración del Día del Niño',
    category: 'Comunidad y Desfiles',
    eventType: 'Convivencia Primaria',
    dateLabel: 'Abril 2026',
    excerpt:
      'Juegos, convivencia y obsequios para los cursos de Nivel Primario.',
    description:
      'Jornada recreativa para estudiantes de 1° a 6° de Primaria en Turno Tarde.',
    leadPhoto: {
      src: '/images/maxwell-2026/03-dia-del-nino/03-dia-del-nino-02.webp',
      alt: 'Estudiante de Primaria celebrando el Día del Niño en Colegio John C. Maxwell',
      objectPosition: 'center 20%',
    },
    gallery: [
      {
        src: '/images/maxwell-2026/03-dia-del-nino/03-dia-del-nino-02.webp',
        alt: 'Estudiante con su obsequio del Día del Niño',
        objectPosition: 'center 20%',
      },
      {
        src: '/images/maxwell-2026/03-dia-del-nino/03-dia-del-nino-01.webp',
        alt: 'Mesa festiva y decoración preparada para Nivel Primario',
        objectPosition: 'center 35%',
      },
      {
        src: '/images/maxwell-2026/03-dia-del-nino/03-dia-del-nino-03.webp',
        alt: 'Compartir alegre entre compañeros de aula',
        objectPosition: 'center 20%',
      },
    ],
  },
  {
    id: 'dia-mujer',
    slug: '04-dia-mujer',
    title: 'Día Internacional de la Mujer',
    category: 'Comunidad y Desfiles',
    eventType: 'Reflexión y Valores',
    dateLabel: 'Marzo 2026',
    excerpt:
      'Homenaje organizado por estudiantes para reconocer a mujeres docentes y madres.',
    description:
      'Actividad de Secundaria dedicada a reflexionar sobre el papel de la mujer en la educación, las ciencias y la vida comunitaria.',
    leadPhoto: {
      src: '/images/maxwell-2026/04-dia-mujer/04-dia-mujer-01.webp',
      alt: 'Estudiantes sosteniendo cartel conmemorativo del Día Internacional de la Mujer',
      objectPosition: 'center 25%',
    },
    gallery: [
      {
        src: '/images/maxwell-2026/04-dia-mujer/04-dia-mujer-01.webp',
        alt: 'Grupo de Secundaria en actividad conmemorativa',
        objectPosition: 'center 25%',
      },
      {
        src: '/images/maxwell-2026/04-dia-mujer/04-dia-mujer-02.webp',
        alt: 'Entrega de reconocimiento institucional a docente',
        objectPosition: 'center 20%',
      },
    ],
  },
  {
    id: 'dia-maestro',
    slug: '10-dia-maestro',
    title: 'Homenaje al Día del Maestro',
    category: 'Comunidad y Desfiles',
    eventType: 'Reconocimiento Docente',
    dateLabel: 'Junio 2026',
    excerpt:
      'Entrega de reconocimientos a los profesores guías de Primaria y Secundaria.',
    description:
      'Acto escolar en Sucre para agradecer el trabajo diario del plantel docente.',
    leadPhoto: {
      src: '/images/maxwell-2026/10-dia-maestro/10-dia-maestro-01.webp',
      alt: 'Entrega de certificado de reconocimiento por el Día del Maestro en Maxwell',
      objectPosition: 'center 20%',
    },
    gallery: [
      {
        src: '/images/maxwell-2026/10-dia-maestro/10-dia-maestro-01.webp',
        alt: 'Reconocimiento institucional a docente Maxwell',
        objectPosition: 'center 20%',
      },
      {
        src: '/images/maxwell-2026/10-dia-maestro/10-dia-maestro-02.webp',
        alt: 'Celebración del Día del Maestro en el Colegio John C. Maxwell',
        objectPosition: 'center 20%',
      },
    ],
  },
  {
    id: 'estudiantes-maxwell',
    slug: '01-estudiantes',
    title: 'Identidad y Orgullo Estudiantil 2026',
    category: 'Liderazgo y Oratoria',
    eventType: 'Comunidad Maxwell',
    dateLabel: 'Gestión 2026',
    excerpt:
      'Retratos de estudiantes de Primaria y Secundaria con el uniforme del colegio.',
    description:
      'Fotografías de estudiantes de Turno Tarde en Primaria y Secundaria con el uniforme y escudo del Colegio John C. Maxwell.',
    leadPhoto: {
      src: '/images/maxwell-2026/01-estudiantes/01-estudiantes-02.webp',
      alt: 'Estudiante del Colegio John C. Maxwell con uniforme oficial',
      objectPosition: 'center 15%',
    },
    gallery: [
      {
        src: '/images/maxwell-2026/01-estudiantes/01-estudiantes-01.webp',
        alt: 'Estudiante de Primaria con insignia Maxwell',
        objectPosition: 'center 15%',
      },
      {
        src: '/images/maxwell-2026/01-estudiantes/01-estudiantes-02.webp',
        alt: 'Estudiante de Primaria en retrato institucional',
        objectPosition: 'center 15%',
      },
      {
        src: '/images/maxwell-2026/01-estudiantes/01-estudiantes-03.webp',
        alt: 'Estudiante de Primaria con chamarra oficial Maxwell',
        objectPosition: 'center 15%',
      },
      {
        src: '/images/maxwell-2026/01-estudiantes/01-estudiantes-05.webp',
        alt: 'Estudiante con uniforme oficial del Colegio John C. Maxwell',
        objectPosition: 'center 15%',
      },
      {
        src: '/images/maxwell-2026/01-estudiantes/01-estudiantes-06.webp',
        alt: 'Estudiante de Secundaria en retrato oficial 2026',
        objectPosition: 'center 15%',
      },
    ],
  },
] as const;

export const COURSE_OPTION_GROUPS_2027: readonly CourseOptionGroup[] = [
  {
    groupLabel: 'Nivel Primario (Turno Tarde)',
    options: [
      '1° de Primaria',
      '2° de Primaria',
      '3° de Primaria',
      '4° de Primaria',
      '5° de Primaria',
      '6° de Primaria',
    ],
  },
  {
    groupLabel: 'Nivel Secundario (Turno Tarde)',
    options: [
      '1° de Secundaria',
      '2° de Secundaria',
      '3° de Secundaria',
      '4° de Secundaria',
      '5° de Secundaria',
      '6° de Secundaria',
    ],
  },
] as const;

export const ADMISSION_TRACKS_2027: readonly AdmissionTrack[] = [
  {
    id: 'nuevo',
    label: 'ESTUDIANTE NUEVO (Preinscripción 2027)',
    badge: 'Primaria y Secundaria · Tarde',
    summary:
      'Para estudiantes que postulan por primera vez a Nivel Primario (1° a 6°) o Nivel Secundario (1° a 6°) en el Turno Tarde.',
    steps: [
      {
        stepNumber: 1,
        title: 'Registro en línea vía WhatsApp',
        description:
          'Completa el Formulario Gestión 2027 en modalidad "Preinscripción" y envíalo directamente al WhatsApp oficial (+591 75755339).',
        icon: 'form',
      },
      {
        stepNumber: 2,
        title: 'Documentación requerida',
        description:
          'Presentar en Secretaría (Calle Arenales N° 210, Sucre) la carpeta con los documentos oficiales:',
        documents: [
          'Certificado de Nacimiento original',
          'Fotocopia de Cédula de Identidad del estudiante',
          'Fotocopia de Cédula de Identidad del padre, madre o tutor',
          'Libreta de calificaciones original del curso anterior',
          'Carnet de vacunas vigente (Nivel Primario)',
        ],
        icon: 'docs',
      },
      {
        stepNumber: 3,
        title: 'Entrevista familiar con Dirección',
        description:
          'Reunión de bienvenida con Dirección General y Dirección Académica para conocer al estudiante y presentar la propuesta Turno Tarde.',
        icon: 'interview',
      },
      {
        stepNumber: 4,
        title: 'Confirmación de vacante 2027',
        description:
          'Formalización administrativa en Secretaría y asignación oficial de curso y profesor guía.',
        icon: 'payment',
      },
    ],
  },
  {
    id: 'traslado',
    label: 'ESTUDIANTE TRASLADO (Transferencia RUDE)',
    badge: 'Cambio de Unidad Educativa',
    summary:
      'Para estudiantes provenientes de otra unidad educativa que desean incorporarse a Primaria o Secundaria en el Colegio John C. Maxwell.',
    steps: [
      {
        stepNumber: 1,
        title: 'Solicitud de Preinscripción 2027',
        description:
          'Enviar el Formulario Gestión 2027 indicando "Estudiante de Traslado" y la unidad educativa de procedencia.',
        icon: 'form',
      },
      {
        stepNumber: 2,
        title: 'Carpeta de traslado RUDE',
        description:
          'Entregar en Calle Arenales N° 210 los requisitos para validación de código RUDE:',
        documents: [
          'Formulario de transferencia / código RUDE emitido por colegio de origen',
          'Libreta original de calificaciones de la gestión anterior',
          'Certificado de Nacimiento original',
          'Fotocopias de CI del estudiante y de padres o tutores',
        ],
        icon: 'docs',
      },
      {
        stepNumber: 3,
        title: 'Entrevista y adaptación al curso',
        description:
          'Reunión con Dirección Académica para organizar la incorporación al Turno Tarde y a las prácticas de liderazgo.',
        icon: 'interview',
      },
      {
        stepNumber: 4,
        title: 'Registro administrativo definitivo',
        description:
          'Validación en Secretaría y reserva de plaza para la Gestión 2027.',
        icon: 'payment',
      },
    ],
  },
  {
    id: 'regular',
    label: 'ESTUDIANTE REGULAR (Continuidad 2027)',
    badge: 'Confirmación Rápida',
    summary:
      'Para estudiantes actualmente inscritos en el Colegio John C. Maxwell que confirman su continuidad en Primaria o Secundaria para la Gestión 2027.',
    steps: [
      {
        stepNumber: 1,
        title: 'Confirmación de Continuidad 2027',
        description:
          'Selecciona "Confirmación de Continuidad 2027" en el formulario, indica el curso correspondiente y envía tus datos al +591 75755339.',
        icon: 'form',
      },
      {
        stepNumber: 2,
        title: 'Actualización de datos en Secretaría',
        description:
          'Ratifica la inscripción en Calle Arenales N° 210 durante el horario de Turno Tarde o coordina por WhatsApp.',
        icon: 'docs',
      },
    ],
  },
] as const;

export const AUTHORITIES: readonly AuthorityItem[] = [
  {
    name: 'Juan José García Cruz',
    role: 'Director General',
    bio: 'Dirige la gestión institucional del colegio, orientando las normas de convivencia, los objetivos de liderazgo estudiantil y la relación con las familias.',
  },
  {
    name: 'Lynda Alejandra López',
    role: 'Directora Académica',
    bio: 'Coordina los planes de estudio, el desempeño docente y el seguimiento académico de Primaria y Secundaria en el Turno Tarde.',
  },
] as const;

export const PRIMARY_FACULTY_GUIDES: readonly FacultyGuideItem[] = [
  { grade: 'Primero de Primaria', teachers: 'Prof. Alejandra Lezano / Prof. Vanessa Mendoza' },
  { grade: 'Segundo de Primaria', teachers: 'Prof. Celfa Campos' },
  { grade: 'Tercero de Primaria', teachers: 'Prof. Patricia Mamani' },
  { grade: 'Cuarto de Primaria', teachers: 'Prof. Juan José Arce' },
  { grade: 'Quinto de Primaria', teachers: 'Prof. Yamil Bustillos' },
  { grade: 'Sexto de Primaria', teachers: 'Prof. Allexnader Ayllón' },
] as const;

export const SECONDARY_FACULTY_GUIDES: readonly FacultyGuideItem[] = [
  { grade: 'Primero de Secundaria', teachers: 'Prof. Eduardo Ruiz / Prof. Jaqueline Campos' },
  { grade: 'Segundo de Secundaria', teachers: 'Prof. Rocío Calvimontes' },
  { grade: 'Tercero de Secundaria', teachers: 'Prof. Saúl Flores / Prof. Rumi Baspineiro' },
  { grade: 'Cuarto de Secundaria', teachers: 'Prof. Edelmira Galván / Prof. Álvaro Sandoval' },
  { grade: 'Quinto de Secundaria', teachers: 'Prof. Gabriela Saavedra / Prof. Freddy López' },
  { grade: 'Sexto de Secundaria', teachers: 'Prof. Daniela Palenque' },
] as const;
