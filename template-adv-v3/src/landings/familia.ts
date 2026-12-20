import type { LandingConfig } from '@/types/landing';

export const familiaLanding: LandingConfig = {
  slug: 'familia',
  areaName: 'Direito de Família',
  eyebrow: 'Direito de Família e Sucessões',
  heroTitle: 'Precisa de orientação sobre divórcio, pensão, guarda ou inventário?',
  heroSubtitle:
    'Atendimento humanizado, sigiloso e objetivo para questões familiares e sucessórias.',
  trustBadges: [
    'Sigilo profissional',
    'Análise individual do seu caso',
    'Atendimento online e presencial',
  ],
  situationsTitle: 'Situações em que podemos orientar',
  situationsSubtitle: 'Selecione a situação para iniciar sua análise no formulário.',
  situations: [
    { title: 'Divórcio consensual ou litigioso', description: 'Orientação sobre partilha e documentação.' },
    { title: 'Pensão alimentícia', description: 'Pedido, revisão ou execução de alimentos.' },
    { title: 'Guarda e convivência', description: 'Definição ou ajuste de guarda e visitas.' },
    { title: 'Inventário e partilha', description: 'Inventário extrajudicial em cartório ou judicial.' },
    { title: 'União estável', description: 'Reconhecimento ou dissolução de união estável.' },
    { title: 'Partilha de bens', description: 'Divisão patrimonial com segurança jurídica.' },
    { title: 'Acordos familiares', description: 'Mediação para soluções consensuais.' },
    { title: 'Planejamento sucessório', description: 'Organização patrimonial e testamentos.' },
  ],
  urgency: {
    // TODO: Revisar com o advogado responsável antes de publicar.
    title: 'Atendimento sigiloso e acolhedor',
    description:
      'Questões familiares exigem cuidado, clareza e orientação jurídica segura desde o primeiro contato.',
    highlightNumber: '100%',
    highlightLabel: 'Sigilo profissional em todas as etapas',
    ctaText: 'Analisar meu caso agora',
  },
  howItWorksTitle: 'Como funciona o atendimento',
  howItWorks: [
    { number: '01', title: 'Questionário inicial', description: 'Informe sua necessidade com privacidade.' },
    { number: '02', title: 'Contato pelo WhatsApp', description: 'Retorno reservado em horário comercial.' },
    { number: '03', title: 'Avaliação do caso', description: 'Entendimento da situação familiar e documentos.' },
    { number: '04', title: 'Orientação jurídica', description: 'Explicação clara dos caminhos disponíveis.' },
  ],
  objectionsTitle: 'Mas e se...?',
  objections: [
    { question: 'O atendimento é sigiloso?', answer: 'Sim, protegido pelo sigilo profissional e pela LGPD.' },
    { question: 'Preciso ir presencialmente?', answer: 'Atendemos online e presencialmente.' },
    { question: 'Não tenho todos os documentos, e agora?', answer: 'Indicamos exatamente o que será necessário.' },
    { question: 'Como funciona a análise?', answer: 'O advogado avalia o cenário e orienta os próximos passos.' },
  ],
  documentsTitle: 'O que ajuda na análise (se você tiver)',
  documentsSubtitle: 'Documentos básicos para agilizar:',
  documents: [
    'Documento de identificação',
    'Certidão de casamento ou nascimento (quando aplicável)',
    'Documentos de bens ou acordos anteriores, se houver',
  ],
  faqTitle: 'Dúvidas frequentes',
  faq: [
    {
      question: 'Divórcio ou inventário pode ser feito em cartório?',
      answer: 'Quando há consenso e preenchimento dos requisitos legais, a via extrajudicial costuma ser possível.',
    },
  ],
  finalCta: {
    title: 'Precisa de orientação em Direito de Família?',
    subtitle: 'Responda ao questionário ou fale diretamente pelo WhatsApp.',
    quizButtonText: 'Analisar meu caso',
    whatsappButtonText: 'Falar no WhatsApp',
  },
  quiz: {
    title: 'Análise inicial do seu caso',
    subtitle: 'Responda 3 perguntas rápidas.',
    steps: [
      {
        question: 'Qual assunto melhor descreve sua necessidade?',
        options: [
          { label: 'Divórcio' },
          { label: 'Pensão alimentícia' },
          { label: 'Guarda e convivência' },
          { label: 'Inventário e partilha' },
          { label: 'União estável' },
          { label: 'Outro assunto de família' },
        ],
      },
      {
        question: 'Há consenso entre as partes envolvidas?',
        options: [
          { label: 'Sim, há acordo' },
          { label: 'Não há acordo' },
          { label: 'Ainda não conversamos sobre isso' },
        ],
      },
      {
        question: 'Como prefere o atendimento?',
        options: [
          { label: 'Online (WhatsApp / vídeo)' },
          { label: 'Presencial com agendamento' },
          { label: 'Indiferente' },
        ],
      },
    ],
    submitText: 'Enviar e falar com advogado',
    consentText: 'Ao enviar, concordo com o tratamento dos meus dados conforme a LGPD.',
  },
  seo: {
    title: 'Advogado de Família | Divórcio, Pensão, Guarda e Inventário',
    description: 'Orientação jurídica em Direito de Família: divórcio, pensão alimentícia, guarda e inventário.',
    canonical: '',
    ogImage: '/img/logo-justica-verde.svg',
    noindex: false,
  },
};
