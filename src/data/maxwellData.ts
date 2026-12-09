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
    subtitle: 'Nivel Primario (1°–6°) y Nivel Secundario (1°–6°) · Turno Tarde',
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
    'Formar estudiantes íntegros y comprometidos con la sociedad, fomentando habilidades de liderazgo positivo basado en valores éticos y responsabilidad social, mediante una educación innovadora y personalizada que impulse su potencial académico y humano.',
  vision:
    'Ser una institución educativa de referencia nacional e internacional, reconocida por la formación de líderes transformadores que impulsen un cambio positivo en la sociedad.',
} as const;

export const INSTITUTIONAL_PILLARS: readonly PillarItem[] = [
  {
    id: 'formacion-integral',
    number: '01',
    title: 'Formación Integral',
    subtitle: 'Mente, carácter y expresión',
    description:
      'Desarrollamos habilidades académicas, emocionales, expresivas y sociales para la vida, cultivando equilibrio y propósito en cada etapa escolar.',
    accent: 'crimson',
  },
  {
    id: 'liderazgo-valores',
    number: '02',
    title: 'Liderazgo con Valores',
    subtitle: 'Ética, servicio y criterio',
    description:
      'Inspiramos a nuestros estudiantes a ser líderes con criterio ético, responsabilidad social, disciplina y compromiso comunitario en Sucre.',
    accent: 'navy',
  },
  {
    id: 'excelencia-academica',
    number: '03',
    title: 'Excelencia Académica',
    subtitle: 'Rigor con acompañamiento',
    description:
      'Currículo exigente con metodologías innovadoras, neurooratoria, investigación científica y profesores guías en capacitación constante.',
    accent: 'gold',
  },
] as const;

export const RADIAL_INDICATORS: readonly RadialIndicatorItem[] = [
  {
    id: 'ind-primaria',
    code: '01',
    metric: '1°–6°',
    title: 'Nivel Primario',
    subtitle: 'Bases sólidas en Turno Tarde',
    description:
      'Acompañamos de 1° a 6° de Primaria consolidando lectura, escritura, pensamiento lógico, ciencias y hábitos de liderazgo desde temprana edad.',
    highlights: [
      'Comprensión lectora y matemática activa',
      'Convivencia diaria basada en respeto y empatía',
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
    metric: '1°–6°',
    title: 'Nivel Secundario',
    subtitle: 'Proyección universitaria y criterio',
    description:
      'De 1° a 6° de Secundaria potenciamos pensamiento analítico, investigación científica, expresión oral avanzada y orientación vocacional.',
    highlights: [
      'Liderazgo estudiantil y toma de decisiones',
      'Rigor científico, tecnológico y humanístico',
      'Preparación sólida para la educación superior',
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
      'Toda nuestra propuesta formativa funciona exclusivamente en Turno Tarde, optimizando la atención docente, el ritmo familiar y las actividades académicas.',
    highlights: [
      'Atención exclusiva para Primaria y Secundaria',
      'Sede patrimonial en Calle Arenales N° 210',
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
      'Programa estructurado inspirado en los principios de John C. Maxwell que entrena seguridad escénica, comunicación persuasiva e inteligencia emocional.',
    highlights: [
      'Club de Oratoria y debates intercolegiales',
      'Gobierno Estudiantil con ejercicio democrático',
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
    lead: 'Acompañamos a nuestros estudiantes en una etapa clave de descubrimiento, creando bases firmes en lectura, escritura, pensamiento lógico, ciencias y expresión oral en un entorno seguro y motivador.',
    pillars: [
      {
        title: 'Base académica sólida',
        description:
          'Fortalecemos comprensión lectora, producción escrita, matemática, ciencias e inglés mediante metodologías claras, activas y progresivas.',
      },
      {
        title: 'Formación en valores',
        description:
          'Promovemos respeto, disciplina, empatía y responsabilidad como parte viva de la convivencia escolar diaria.',
      },
      {
        title: 'Acompañamiento personalizado',
        description:
          'Seguimiento cercano junto a profesores guías de cada grado para potenciar fortalezas y atender oportunamente cada necesidad.',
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
    lead: 'Consolidamos competencias académicas, pensamiento analítico, neurooratoria y madurez personal para formar jóvenes seguros que asumen retos y se proyectan con solidez hacia la universidad.',
    pillars: [
      {
        title: 'Liderazgo y toma de decisiones',
        description:
          'Fomentamos iniciativa, comunicación efectiva, neurooratoria y conducción de equipos en proyectos reales y representación estudiantil.',
      },
      {
        title: 'Exigencia académica con acompañamiento',
        description:
          'Preparamos a cada estudiante con alto nivel científico y humanístico sin perder la cercanía humana del docente guía.',
      },
      {
        title: 'Visión de futuro',
        description:
          'Orientación vocacional, visitas universitarias y articulación con carreras profesionales para construir un proyecto de vida claro.',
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
      'Formación sistemática en seguridad escénica, comunicación persuasiva, escucha activa e inteligencia emocional.',
  },
  {
    number: '02',
    title: 'Club de Oratoria',
    category: 'Expresión y Debate',
    description:
      'Espacio permanente de discurso argumentativo, liderazgo comunicacional y encuentros intercolegiales en Sucre.',
  },
  {
    number: '03',
    title: 'Ferias de Ciencias Primaria y Secundaria',
    category: 'Investigación',
    description:
      'Experimentación creativa, biología, matemática y divulgación científica liderada por ambos niveles.',
  },
  {
    number: '04',
    title: 'Innovación, Tecnología y Robótica',
    category: 'Futuro Digital',
    description:
      'Talleres de electrónica, prototipos y participación en torneos distritales de innovación tecnológica.',
  },
  {
    number: '05',
    title: 'Teatro y Artes Escénicas Maxwell',
    category: 'Cultura y Arte',
    description:
      'Puestas en escena como «Romeo y Julieta», danza folclórica y exposiciones de artes plásticas abiertas a las familias.',
  },
  {
    number: '06',
    title: 'Proyecto Social Institucional AYNI',
    category: 'Compromiso Social',
    description:
      'Acciones solidarias comunitarias en Chuquisaca que traducen los valores éticos Maxwell en servicio real.',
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
      'Estudiantes ejercitan oratoria, voz propia y seguridad escénica en el atril oficial Maxwell.',
    description:
      'Sesiones y presentaciones del Club de Oratoria del Colegio John C. Maxwell donde nuestros estudiantes desarrollan dominio escénico, argumentación clara y expresión artística.',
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
      'Entrega de credenciales oficiales del Tribunal Electoral a nuestros representantes estudiantiles.',
    description:
      'Acto protocolar de acreditación y posesión del Gobierno Estudiantil del Colegio John C. Maxwell con respaldo del Órgano Electoral Plurinacional.',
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
      'Estudiantes de Secundaria compartieron su voz y experiencia educativa en cabina radial.',
    description:
      'Delegación estudiantil del Colegio John C. Maxwell visitando los estudios de Radio SOLANA en Sucre, aplicando sus competencias de comunicación y neurooratoria al aire.',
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
      'Estudiantes Maxwell participaron en el Campeonato Distrital de Electricidad, Electrónica y Tecnología.',
    description:
      'Jóvenes innovadores del Colegio John C. Maxwell presentando prototipos electrónicos, circuitos y soluciones prácticas en competencia distrital.',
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
      'Proyectos de Biología, Ciencias Sociales y experimentación liderados por Secundaria.',
    description:
      'Exposición anual de proyectos científicos de Nivel Secundario en el patio patrimonial del Colegio John C. Maxwell, demostrando método científico y exposición clara.',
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
      'Estudiantes de Primaria exploran matemática, naturaleza y el cuidado del medio ambiente.',
    description:
      'Muestra científica creativa de 1° a 6° de Primaria en Turno Tarde, integrando razonamiento lógico matemático, ecología y expresión oral desde pequeños.',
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
      'Estudiantes de Secundaria conocieron laboratorios universitarios y procesos productivos reales.',
    description:
      'Jornada de orientación vocacional e inmersión universitaria para Secundaria en laboratorios de la Carrera de Ingeniería en Industrias Alimentarias.',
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
    title: '«Romeo y Julieta» · Teatro Maxwell',
    category: 'Arte y Teatro',
    eventType: 'Artes Escénicas',
    dateLabel: 'Gestión 2026',
    excerpt:
      'Puesta en escena clásica protagonizada por estudiantes del Colegio John C. Maxwell.',
    description:
      'Representación teatral de «Romeo y Julieta» a través del Teatro Maxwell, fortaleciendo expresión corporal, memorización literaria, dicción y trabajo en equipo.',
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
      'Trajes típicos, tradición regional y exposición estudiantil de nuestras raíces bolivianas.',
    description:
      'Celebración de la diversidad cultural de Bolivia con vestimentas tradicionales, reseñas históricas y participación entusiasta de Primaria y Secundaria.',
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
      'Noche y jornada de elegancia, protocolo y presencia escénica de la juventud Maxwell.',
    description:
      'Certamen estudiantil de presentación en traje de gala donde los participantes demostraron porte, oratoria y valores de respeto comunitario.',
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
      'Integración estudiantil con temáticas deportivas, artísticas y presentación de talentos.',
    description:
      'Encuentro de confraternización y presentación creativa de candidatos a Rey y Reina Maxwell 2026 con participación de las familias.',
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
      'El estandarte del Colegio John C. Maxwell recorrió el centro histórico de Sucre con orgullo cívico.',
    description:
      'Participación solemne de abanderados, escoltas, docentes y estudiantes de Primaria y Secundaria en homenaje al Primer Grito Libertario de América en Sucre.',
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
      'Celebración comunitaria del primer aniversario junto a autoridades, docentes y estudiantes.',
    description:
      'Acto conmemorativo del Primer Aniversario del Colegio John C. Maxwell en Sucre, celebrando el crecimiento de nuestra familia educativa en Primaria y Secundaria.',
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
      'Jornada solidaria y encuentro cultural en la comunidad de Michkha Mayo junto a nuestros estudiantes.',
    description:
      'El Proyecto Social AYNI traduce los valores de servicio, reciprocidad y liderazgo ético del Colegio John C. Maxwell en acompañamiento comunitario directo.',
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
      'Alegría de Primaria, estandarte institucional y danzas tradicionales en nuestras calles.',
    description:
      'Desfile escolar de confraternización y acto folclórico en el patio de nuestra sede en Calle Arenales N° 210.',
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
      'Juegos, compartir fraterno y alegría para todos nuestros estudiantes de Primaria.',
    description:
      'Jornada especial dedicada a nuestros niños de 1° a 6° de Primaria en Turno Tarde, celebrando su creatividad, amistad y espíritu escolar.',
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
      'Homenaje estudiantil al liderazgo femenino, respeto mutuo y equidad en nuestra comunidad.',
    description:
      'Actividad conmemorativa liderada por estudiantes de Secundaria destacando el aporte de la mujer en la educación, la ciencia y el liderazgo social.',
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
      'Gratitud y reconocimientos oficiales a nuestros profesores guías de Primaria y Secundaria.',
    description:
      'Acto de reconocimiento a la vocación, entrega pedagógica y guía cercana de nuestro plantel docente en Sucre.',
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
      'Nuestros estudiantes de Primaria y Secundaria vistiendo con orgullo el uniforme oficial.',
    description:
      'Retratos reales de nuestros estudiantes de Turno Tarde en Primaria y Secundaria portando el escudo heráldico del Colegio John C. Maxwell.',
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
    groupLabel: 'Nivel Primario — Turno Tarde',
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
    groupLabel: 'Nivel Secundario — Turno Tarde',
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
        title: 'Entrevista y orientación académica',
        description:
          'Conversación cercana con Dirección Académica para acompañar una adaptación fluida al Turno Tarde y al programa de liderazgo.',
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
    bio: 'Líder institucional con visión estratégica, comprometido con la excelencia educativa y una trayectoria enfocada en la formación de estudiantes con valores, disciplina y propósito. Su dirección impulsa una cultura escolar basada en la mejora continua, la confianza y el liderazgo transformador.',
  },
  {
    name: 'Lynda Alejandra López',
    role: 'Directora Académica',
    bio: 'Responsable de acompañar y fortalecer la calidad pedagógica del colegio, velando por una enseñanza rigurosa, actual y centrada en el desarrollo integral del estudiante. Su labor asegura coherencia académica, innovación metodológica y seguimiento cercano al proceso formativo.',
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
