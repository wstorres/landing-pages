/* ============================================================================
   CONFIGURAÇÃO CENTRALIZADA — LANDING PAGE IMPLANTE DENTÁRIO
   ----------------------------------------------------------------------------
   Edite este arquivo para atualizar nome da clínica, telefone do WhatsApp,
   endereço, textos, cores e imagens.
   ========================================================================== */

export const CLINIC_INFO = {
  name: 'OdontoImplante',
  tagline: 'Odontologia Especializada em Implantes',
  city: 'São Paulo — SP',
  address: 'Av. Paulista, 1000 — Bela Vista, São Paulo - SP (Endereço provisório)',
  phoneDisplay: '(11) 99999-9999',
  email: 'contato@odontoimplante.com.br',
  hours: 'Segunda a Sexta: 08h30 às 18h30 | Sábado: 08h30 às 13h00',
};

/**
 * Número do WhatsApp no formato internacional (somente dígitos):
 * 55 (Brasil) + DDD + Número. Ex: '5511999999999'
 */
export const WHATSAPP_NUMBER = '5511999999999';

export const WHATSAPP_MESSAGES = {
  default:
    'Olá! Gostaria de saber mais sobre os tratamentos com implantes dentários e agendar uma avaliação.',
  specialist:
    'Olá! Gostaria de falar com um especialista sobre implantes dentários.',
  treatment: (tratamento: string) =>
    `Olá! Tenho interesse em saber mais sobre ${tratamento} e gostaria de agendar uma avaliação.`,
};

export const COLORS = {
  primary: '#0F2942',     // Azul marinho clínico: confiança e sofisticação
  accent: '#0D9488',      // Teal saúde: limpeza, modernidade e acolhimento
  button: '#0D9488',      // Cor principal dos botões de conversão
  buttonHover: '#0F766E', // Hover dos botões
  dark: '#091A2B',        // Fundo escuro para rodapé e destaques
};

export const SEO = {
  title: `${CLINIC_INFO.name} — Especialistas em Implantes Dentários`,
  description:
    'Tratamentos especializados em implantes dentários, prótese protocolo e reabilitação oral com planejamento individualizado e atendimento humanizado. Agende sua avaliação.',
  image: '/img/dentista-especialista-em-implantes-marcos-hayashi-galeria-007.jpg',
};

export const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'A Clínica', href: '#clinica' },
  { label: 'Benefícios', href: '#beneficios' },
  { label: 'Tratamentos', href: '#tratamentos' },
  { label: 'Como Funciona', href: '#como-funciona' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'FAQ', href: '#faq' },
];

export const HERO_DATA = {
  badge: 'Implantodontia & Reabilitação Oral',
  headline: 'Volte a sorrir com confiança. Recupere seu sorriso com implantes dentários.',
  subheadline:
    'Tratamentos especializados em implantes dentários, com planejamento individualizado e acompanhamento profissional em todas as etapas.',
  primaryCta: 'Agende sua avaliação',
  secondaryCta: 'Fale com um especialista',
  image: '/img/dentista-especialista-em-implantes-marcos-hayashi-galeria-007.jpg',
  imageAlt: 'Especialista realizando atendimento odontológico em consultório moderno',
};

export const ABOUT_DATA = {
  eyebrow: 'Apresentação da Clínica',
  title: 'Cuidado humanizado e planejamento individualizado para o seu sorriso',
  description:
    'Nosso consultório é dedicado a oferecer tratamentos em implantodontia com foco no bem-estar, na segurança e na transparência em cada fase do atendimento.',
  highlights: [
    {
      title: 'Atendimento Humanizado',
      description: 'Escuta atenta e acolhimento desde a primeira consulta, respeitando o seu ritmo e suas necessidades.',
    },
    {
      title: 'Especialização em Implantodontia',
      description: 'Atuação focada em reabilitação oral e implantes dentários com protocolos clínicos atualizados.',
    },
    {
      title: 'Planejamento Personalizado',
      description: 'Cada sorriso é único. Avaliamos detalhadamente o seu caso para indicar a solução mais adequada.',
    },
    {
      title: 'Tecnologia e Precisão',
      description: 'Recursos modernos de diagnóstico e planejamento para maior conforto e previsibilidade no tratamento.',
    },
    {
      title: 'Acompanhamento Profissional',
      description: 'Suporte contínuo antes, durante e após o procedimento, garantindo segurança em todas as etapas.',
    },
  ],
  image: '/img/images (2).jpg',
  imageAlt: 'Paciente sorrindo em consultório odontológico',
};

export const BENEFITS_DATA = [
  {
    title: 'Recuperação da função mastigatória',
    description: 'Volte a mastigar alimentos com mais firmeza, conforto e segurança no dia a dia.',
  },
  {
    title: 'Estética e naturalidade do sorriso',
    description: 'Próteses planejadas para harmonizar com o formato do rosto e a cor natural dos dentes.',
  },
  {
    title: 'Mais segurança ao falar e sorrir',
    description: 'Estabilidade que elimina o desconforto de próteses móveis e devolve a espontaneidade.',
  },
  {
    title: 'Soluções personalizadas',
    description: 'Opções adaptadas para a perda de um dente, múltiplos dentes ou reabilitação completa.',
  },
  {
    title: 'Melhora da qualidade de vida',
    description: 'Mais autoestima, bem-estar social e conforto para aproveitar momentos importantes.',
  },
];

export const TREATMENTS_DATA = [
  {
    title: 'Implante Dentário Unitário',
    description:
      'Indicado para repor a perda de um único dente, preservando os dentes vizinhos e devolvendo função e estética.',
  },
  {
    title: 'Implantes Múltiplos',
    description:
      'Solução planejada para substituir dois ou mais dentes ausentes com estabilidade e conforto.',
  },
  {
    title: 'Prótese Protocolo',
    description:
      'Prótese fixa sobre implantes para reabilitação de arcada completa, oferecendo mais firmeza ao mastigar e falar.',
  },
  {
    title: 'Reabilitação Oral com Implantes',
    description:
      'Abordagem integrada para restaurar a saúde bucal, a oclusão e a harmonia do sorriso de forma global.',
  },
  {
    title: 'Avaliação e Planejamento',
    description:
      'Consulta inicial completa com análise clínica e solicitação de exames de imagem para definir o melhor plano.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Avaliação inicial',
    description: 'Conversa detalhada sobre suas expectativas, histórico de saúde e exame clínico.',
  },
  {
    step: '02',
    title: 'Exames e planejamento',
    description: 'Análise de exames de imagem para planejar o posicionamento ideal dos implantes.',
  },
  {
    step: '03',
    title: 'Procedimento de implantação',
    description: 'Instalação do implante com técnicas modernas e foco no conforto do paciente.',
  },
  {
    step: '04',
    title: 'Cicatrização e acompanhamento',
    description: 'Período de osseointegração com acompanhamento próximo da equipe profissional.',
  },
  {
    step: '05',
    title: 'Reabilitação protética',
    description: 'Confecção e instalação da prótese definitiva, devolvendo estética e função ao sorriso.',
  },
];

export const DIFFERENTIALS_DATA = [
  'Atendimento com hora marcada e sem pressa',
  'Explicação clara de todas as etapas e opções de tratamento',
  'Ambiente clínico moderno, limpo e acolhedor',
  'Protocolos rigorosos de biossegurança e esterilização',
  'Comunicação transparente sobre prazos e cuidados',
  'Acompanhamento pós-operatório dedicado',
];

export const GALLERY_IMAGES = [
  {
    src: '/img/dentista-especialista-em-implantes-marcos-hayashi-galeria-007.jpg',
    alt: 'Atendimento clínico especializado em implantodontia',
    caption: 'Atendimento clínico com precisão e cuidado',
  },
  {
    src: '/img/images (2).jpg',
    alt: 'Paciente satisfeito em consulta odontológica',
    caption: 'Conforto e acolhimento em cada consulta',
  },
  {
    src: '/img/images (3).jpg',
    alt: 'Recepção moderna da clínica odontológica',
    caption: 'Ambiente planejado para o seu bem-estar',
  },
  {
    src: '/img/images (5).jpg',
    alt: 'Procedimento de implantes dentários e prótese protocolo',
    caption: 'Foco em implantes dentários e sorriso natural',
  },
  {
    src: '/img/images.jpg',
    alt: 'Especialista em implantodontia',
    caption: 'Dedicação à reabilitação oral',
  },
  {
    src: '/img/images (4).jpg',
    alt: 'Equipe odontológica durante atendimento',
    caption: 'Equipe preparada para acompanhar seu tratamento',
  },
];

export const FAQ_DATA = [
  {
    question: 'O que é um implante dentário?',
    answer:
      'O implante dentário é uma estrutura de titânio posicionada no osso maxilar ou mandibular para substituir a raiz de um dente perdido, servindo de suporte seguro para uma prótese dentária.',
  },
  {
    question: 'Quem pode fazer implantes?',
    answer:
      'A maioria dos adultos com boa saúde geral e estrutura óssea adequada pode realizar o tratamento. A indicação definitiva é feita somente após avaliação clínica e exames de imagem individuais.',
  },
  {
    question: 'O procedimento dói?',
    answer:
      'O procedimento é realizado com anestesia local para proporcionar conforto durante o atendimento. No pós-operatório, são prescritas orientações e medicações adequadas para controle de eventuais desconfortos.',
  },
  {
    question: 'Quanto tempo demora o tratamento?',
    answer:
      'O prazo varia conforme cada caso, dependendo da necessidade de enxertos, da cicatrização óssea (osseointegração) e do tipo de prótese planejada. Tudo é explicado detalhadamente na avaliação.',
  },
  {
    question: 'Qual a durabilidade de um implante?',
    answer:
      'Com higienização bucal adequada, visitas periódicas ao dentista e cuidados com a saúde geral, os implantes dentários apresentam excelente longevidade. A durabilidade também depende dos hábitos individuais de cada paciente.',
  },
  {
    question: 'Como funciona a avaliação?',
    answer:
      'Na avaliação inicial, o profissional realiza o exame clínico, ouve suas queixas e objetivos, solicita os exames necessários e apresenta as possibilidades de tratamento de forma clara e personalizada.',
  },
  {
    question: 'Qual o investimento necessário?',
    answer:
      'O valor depende do número de implantes, do tipo de prótese e das particularidades clínicas de cada paciente. Por isso, o orçamento é apresentado de maneira transparente após a avaliação individual.',
  },
];
