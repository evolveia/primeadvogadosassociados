export const BRAND_ASSETS = {
  logoTransparent: '/prime-logo-light.png',
  logoDark: '/assets/aistudio/IMG_20261229_120207_3f2450f0.png',
  monogram: '/prime-icon-light.png',
  monogramDark: '/assets/aistudio/IMG_20261229_120046_0a264a08.png',
  favicon: '/assets/aistudio/IMG_20261229_120046_0a264a08.png',
  ogImage: '/og-prime-advogados.jpg',
  institutionalBanner: '/assets/aistudio/1798556395146_916ed976.png',
} as const;

export const OFFICE_INFO = {
  name: 'PRIME',
  subtitle: 'Advogados Associados',
  fullName: 'Prime — Advogados Associados',
  address: 'Av. Governador José Malcher, 168 - Nazaré, Belém - PA',
  cep: '66035-065',
  fullAddress: 'Av. Governador José Malcher, 168 - Nazaré, Belém - PA, CEP 66035-065',
  phoneDisplay: '(91) 99615-6672',
  phoneHref: 'tel:+5591996156672',
  contactWhatsApp: '5591996156672',
  assistantWhatsApp: '5591996156672',
  assistantName: 'MarIA',
  coordinates: {
    lat: -1.451932,
    lng: -48.491568,
  },
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=-1.451932,-48.491568',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=-1.451932,-48.491568',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Av.+Governador+Jos%C3%A9+Malcher,+168+-+Nazar%C3%A9,+Bel%C3%A9m+-+PA,+66035-065&ll=-1.451932,-48.491568&z=17&hl=pt-BR&output=embed',
  hoursSummary: 'Segunda a sexta-feira, das 7h às 17h',
  hoursNote: 'Fechado aos sábados e domingos',
  serviceMode: 'Atendimento mediante agendamento prévio e suporte inicial ágil por mensagem.',
  googleRating: '5,0',
  googleRatingScale: '5,0',
  googleReviewsCount: 121,
  region: 'Belém, Ananindeua e todo o Estado do Pará',
  social: {
    x: 'https://x.com',
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
} as const;

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaTarget: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'estrategia',
    eyebrow: 'Belém · Ananindeua · Pará',
    title: 'Atendimento Jurídico Estratégico',
    subtitle:
      'Atuação completa, técnica e inteligente para pessoas físicas e empresas em Belém, Ananindeua e em todo o Pará.',
    image: '/src/assets/images/hero_client_consultation_1797943702629.jpg',
    imageAlt:
      'Advogada realizando atendimento estratégico a uma cliente em escritório de advocacia',
    ctaLabel: 'Solicitar Atendimento',
    ctaTarget: '#contato',
  },
  {
    id: 'previdenciario-trabalhista',
    eyebrow: 'Previdência e Relações de Trabalho',
    title: 'Direito Previdenciário e Trabalhista',
    subtitle:
      'Proteção dedicada de direitos, concessão e revisão de benefícios junto ao INSS e condução criteriosa de demandas trabalhistas.',
    image: '/src/assets/images/area_previdenciario_1797882947999.jpg',
    imageAlt: 'Consulta jurídica sóbria com análise documental sobre mesa de madeira escura',
    ctaLabel: 'Conhecer Áreas de Atuação',
    ctaTarget: '#areas',
  },
  {
    id: 'civel-administrativo-criminal',
    eyebrow: 'Contencioso e Defesa Técnica',
    title: 'Defesa Cível, Administrativa e Criminal',
    subtitle:
      'Rigor técnico, estratégia processual personalizada e acompanhamento próximo em cada etapa perante órgãos e tribunais.',
    image: '/src/assets/images/hero_scales_office_wide_1797943721547.jpg',
    imageAlt:
      'Mesa executiva de advocacia com notebook fechado, balança da justiça dourada, caderno e caneta diante de estante de livros jurídicos',
    ctaLabel: 'Falar com a Equipe',
    ctaTarget: '#contato',
  },
];

export const ABOUT_SECTION = {
  eyebrow: 'O Escritório',
  title: 'Rigor técnico e proximidade em cada causa',
  backgroundImage: '/src/assets/images/area_civel_1797882948819.jpg',
  institutionalBanner: BRAND_ASSETS.institutionalBanner,
  institutionalBannerAlt:
    'Prime — Advogados Associados, átrio arquitetônico corporativo em vidro e mármore',
  paragraphs: [
    'Fundado sobre pilares de ética, estudo aprofundado e lealdade processual, o escritório Prime — Advogados Associados atua em Belém, Ananindeua e em todo o Pará oferecendo soluções jurídicas claras, responsáveis e estruturadas.',
    'Cada demanda é analisada de forma individualizada, unindo visão estratégica contemporânea à atenção direta dos advogados. Do atendimento inicial ao desfecho judicial ou administrativo, priorizamos transparência, previsibilidade e proteção efetiva dos interesses de quem confia em nosso trabalho.',
  ],
  pillars: [
    {
      index: '01',
      title: 'Análise Estratégica',
      description:
        'Estudo documental criterioso para definir o caminho jurídico mais seguro e eficiente antes de cada medida.',
    },
    {
      index: '02',
      title: 'Comunicação Clara',
      description:
        'Acompanhamento transparente e linguagem objetiva para que o cliente compreenda cada etapa do seu processo.',
    },
    {
      index: '03',
      title: 'Atendimento Humanizado',
      description:
        'Escuta atenta e horários organizados mediante agendamento prévio, com suporte inicial ágil por mensagem.',
    },
  ],
} as const;

export interface PracticeArea {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'previdenciario',
    index: '01',
    title: 'Direito Previdenciário',
    shortDescription: 'Aposentadorias, auxílios, revisões e benefícios junto ao INSS.',
    fullDescription:
      'Assessoria completa nas esferas administrativa e judicial para assegurar o reconhecimento e a manutenção de benefícios previdenciários e assistenciais, com conferência detalhada de tempo de contribuição e documentação.',
    highlights: [
      'Planejamento e concessão de aposentadorias',
      'Auxílio por incapacidade temporária e permanente',
      'Revisões de benefícios e cálculo de tempo especial',
      'Benefício de Prestação Continuada (BPC/LOAS) e pensão por morte',
    ],
    image: '/src/assets/images/area_previdenciario_1797882947999.jpg',
    imageAlt: 'Análise de documentos previdenciários em escritório escuro com luminária dourada',
  },
  {
    id: 'trabalhista',
    index: '02',
    title: 'Direito Trabalhista',
    shortDescription: 'Defesa de direitos, rescisões, reclamações e consultoria preventiva.',
    fullDescription:
      'Atuação equilibrada e rigorosa nas relações de trabalho, tanto no contencioso quanto na orientação preventiva, buscando segurança jurídica e reparação adequada de verbas e direitos.',
    highlights: [
      'Reclamações trabalhistas e análise de verbas rescisórias',
      'Horas extras, adicionais, vínculos e equiparação salarial',
      'Consultoria trabalhista preventiva e elaboração de contratos',
      'Acompanhamento em audiências, acordos e recursos',
    ],
    image: '/src/assets/images/area_trabalhista_1797882948233.jpg',
    imageAlt: 'Reunião executiva de análise contratual trabalhista ao entardecer',
  },
  {
    id: 'civel-consumidor',
    index: '03',
    title: 'Direito Cível e Consumidor',
    shortDescription: 'Contratos, indenizações, causas bancárias e plataformas digitais.',
    fullDescription:
      'Condução estratégica de litígios patrimoniais, obrigações contratuais e relações de consumo, incluindo demandas envolvendo instituições financeiras e serviços digitais.',
    highlights: [
      'Elaboração, revisão e rescisão de contratos cíveis',
      'Ações de indenização por danos materiais e morais',
      'Revisão de cobranças, fraudes e litígios bancários',
      'Proteção ao consumidor em plataformas digitais e e-commerce',
    ],
    image: '/src/assets/images/area_civel_1797882948819.jpg',
    imageAlt: 'Balança da justiça em bronze sobre mesa de mármore escuro',
  },
  {
    id: 'administrativo',
    index: '04',
    title: 'Direito Administrativo',
    shortDescription: 'Processos administrativos, licitações e demandas junto a órgãos públicos.',
    fullDescription:
      'Representação técnica de servidores públicos, cidadãos e empresas perante a administração pública direta e indireta, pautada pela legalidade e eficiência processual.',
    highlights: [
      'Defesa em processos administrativos disciplinares (PAD)',
      'Assessoria em licitações, contratos e impugnações',
      'Mandados de segurança e ações contra atos administrativos',
      'Direitos de servidores públicos e concursos',
    ],
    image: '/src/assets/images/area_administrativo_1797882948833.jpg',
    imageAlt: 'Arquitetura clássica de instituição pública iluminada em dourado à noite',
  },
  {
    id: 'criminal',
    index: '05',
    title: 'Direito Criminal',
    shortDescription: 'Defesa técnica, recursos, acompanhamento em inquéritos e atuação em tribunais.',
    fullDescription:
      'Defesa penal firme, discreta e garantista em todas as fases da persecução penal, assegurando o devido processo legal, o contraditório e a preservação dos direitos fundamentais.',
    highlights: [
      'Acompanhamento técnico em inquéritos e diligências policiais',
      'Defesa processual em ações penais de primeiro grau',
      'Habeas corpus, pedidos de liberdade e medidas cautelares',
      'Elaboração de recursos e atuação em tribunais superiores',
    ],
    image: '/src/assets/images/area_criminal_1797882948782.jpg',
    imageAlt: 'Interior solene de sala de audiência em madeira escura com feixe de luz dourada',
  },
];

export const OTHER_SERVICE_OPTION = 'Outra demanda';

export const SERVICE_OPTIONS: string[] = [
  ...PRACTICE_AREAS.map((area) => area.title),
  OTHER_SERVICE_OPTION,
];

export interface LawyerProfile {
  id: string;
  name: string;
  oab: string;
  role: string;
  focus: string;
  initials: string;
  photo: string;
  photoAlt: string;
}

export const TEAM_MEMBERS: LawyerProfile[] = [
  {
    id: 'beatriz-monteiro-alencar',
    name: 'Dra. Beatriz Monteiro Alencar',
    oab: 'OAB/PA 22.418',
    role: 'Sócia Fundadora',
    focus: 'Direito Previdenciário e Cível',
    initials: 'BA',
    photo: '/src/assets/images/lawyer_beatriz_alencar_1798558451814.jpg',
    photoAlt: 'Retrato editorial de Dra. Beatriz Monteiro Alencar, Sócia Fundadora da Prime Advogados Associados',
  },
  {
    id: 'rafael-nogueira-tavares',
    name: 'Dr. Rafael Nogueira Tavares',
    oab: 'OAB/PA 26.835',
    role: 'Sócio Associado',
    focus: 'Direito Trabalhista e Administrativo',
    initials: 'RT',
    photo: '/src/assets/images/lawyer_rafael_tavares_1798558451836.jpg',
    photoAlt: 'Retrato editorial de Dr. Rafael Nogueira Tavares, Sócio Associado da Prime Advogados Associados',
  },
  {
    id: 'henrique-vasconcelos-dias',
    name: 'Dr. Henrique Vasconcelos Dias',
    oab: 'OAB/PA 31.104',
    role: 'Advogado Associado',
    focus: 'Direito Criminal e Contencioso Estratégico',
    initials: 'HD',
    photo: '/src/assets/images/lawyer_henrique_dias_1798558456182.jpg',
    photoAlt: 'Retrato editorial de Dr. Henrique Vasconcelos Dias, Advogado Associado da Prime Advogados Associados',
  },
];

export const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Escritório', href: '#escritorio' },
  { label: 'Áreas de Atuação', href: '#areas' },
  { label: 'Equipe', href: '#equipe' },
  { label: 'Contato', href: '#contato' },
] as const;
