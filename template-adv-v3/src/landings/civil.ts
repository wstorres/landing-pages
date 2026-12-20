import type { LandingConfig } from '@/types/landing';

export const civilLanding: LandingConfig = {
  slug: 'civil',
  areaName: 'Direito Civil',
  eyebrow: 'Direito Civil · Contratos e Indenizações',
  heroTitle: 'Está enfrentando problemas com contratos, cobranças ou indenizações?',
  heroSubtitle:
    'Orientação jurídica objetiva em Direito Civil para proteger seus direitos e buscar soluções seguras.',
  trustBadges: [
    'Sigilo profissional',
    'Análise individual do seu caso',
    'Atendimento online e presencial',
  ],
  situationsTitle: 'Situações em que podemos orientar',
  situationsSubtitle: 'Selecione a situação para iniciar sua análise no formulário.',
  situations: [
    { title: 'Descumprimento de contrato', description: 'Acordos não cumpridos ou cláusulas abusivas.' },
    { title: 'Cobranças indevidas', description: 'Negativação irregular ou valores contestados.' },
    { title: 'Indenização por danos', description: 'Danos materiais ou morais em relações civis.' },
    { title: 'Direito do consumidor', description: 'Problemas com serviços, compras ou planos.' },
    { title: 'Questões imobiliárias', description: 'Locação, compra e venda ou distrato.' },
    { title: 'Responsabilidade civil', description: 'Reparação de prejuízos causados por terceiros.' },
    { title: 'Elaboração de contratos', description: 'Revisão preventiva antes de assinar.' },
    { title: 'Notificações extrajudiciais', description: 'Tentativa formal de resolução amigável.' },
  ],
  urgency: {
    // TODO: Revisar com o advogado responsável antes de publicar.
    title: 'Avalie seu caso antes de tomar decisões',
    description:
      'Uma orientação jurídica prévia ajuda a preservar provas e escolher o melhor caminho.',
    highlightNumber: '100%',
    highlightLabel: 'Atendimento sigiloso e personalizado',
    ctaText: 'Analisar meu caso agora',
  },
  howItWorksTitle: 'Como funciona o atendimento',
  howItWorks: [
    { number: '01', title: 'Questionário rápido', description: 'Informe sua situação em poucas etapas.' },
    { number: '02', title: 'Contato pelo WhatsApp', description: 'Retorno inicial com sigilo.' },
    { number: '03', title: 'Análise documental', description: 'Leitura de contratos, comprovantes e mensagens.' },
    { number: '04', title: 'Direcionamento claro', description: 'Explicação dos caminhos possíveis.' },
  ],
  objectionsTitle: 'Mas e se...?',
  objections: [
    { question: 'O escritório mantém sigilo?', answer: 'Sim, sigilo profissional garantido e conformidade com a LGPD.' },
    { question: 'Preciso ir ao escritório?', answer: 'Atendemos online e presencialmente.' },
    { question: 'Não tenho todos os documentos, e agora?', answer: 'Orientamos quais comprovantes são úteis para o seu caso.' },
    { question: 'Como funciona a análise?', answer: 'Avaliamos os fatos e documentos antes de indicar qualquer medida.' },
  ],
  documentsTitle: 'O que ajuda na análise (se você tiver)',
  documentsSubtitle: 'Documentos que facilitam a compreensão do caso:',
  documents: [
    'Documento de identificação',
    'Contrato ou acordo firmado',
    'Comprovantes de pagamento e conversas relevantes',
  ],
  faqTitle: 'Dúvidas frequentes',
  faq: [
    {
      question: 'É possível tentar acordo antes de processo judicial?',
      answer: 'Sim, frequentemente avaliamos notificações e negociação extrajudicial primeiro.',
    },
  ],
  finalCta: {
    title: 'Precisa de orientação em Direito Civil?',
    subtitle: 'Envie suas respostas ou fale pelo WhatsApp.',
    quizButtonText: 'Analisar meu caso',
    whatsappButtonText: 'Falar no WhatsApp',
  },
  quiz: {
    title: 'Análise inicial do seu caso',
    subtitle: 'Responda 3 perguntas rápidas.',
    steps: [
      {
        question: 'Qual é o tema principal do seu caso?',
        options: [
          { label: 'Descumprimento de contrato' },
          { label: 'Cobranças indevidas' },
          { label: 'Indenização por danos' },
          { label: 'Direito do consumidor' },
          { label: 'Questões imobiliárias' },
          { label: 'Outro assunto cível' },
        ],
      },
      {
        question: 'Já existe processo judicial em andamento?',
        options: [
          { label: 'Não, ainda não' },
          { label: 'Sim, já existe processo' },
          { label: 'Recebi uma notificação ou citação' },
        ],
      },
      {
        question: 'Você possui contratos ou comprovantes do ocorrido?',
        options: [
          { label: 'Sim, tenho os documentos' },
          { label: 'Tenho parte deles' },
          { label: 'Ainda não reuni' },
        ],
      },
    ],
    submitText: 'Enviar e falar com advogado',
    consentText: 'Ao enviar, concordo com o tratamento dos meus dados conforme a LGPD.',
  },
  seo: {
    title: 'Advogado Cível | Contratos, Cobranças e Indenizações',
    description: 'Orientação jurídica em Direito Civil: contratos, cobranças indevidas e indenizações.',
    canonical: '',
    ogImage: '/img/logo-justica-verde.svg',
    noindex: false,
  },
};
