import type { LandingConfig } from '@/types/landing';

export const previdenciarioLanding: LandingConfig = {
  slug: 'previdenciario',
  areaName: 'Direito Previdenciário',
  eyebrow: 'Direito Previdenciário · INSS',
  heroTitle: 'Seu benefício do INSS foi negado, reduzido ou está demorando?',
  heroSubtitle:
    'Orientação jurídica clara sobre aposentadoria, auxílio-doença, BPC/LOAS, pensão por morte e revisão de benefícios.',
  trustBadges: [
    'Sigilo profissional',
    'Análise individual do seu caso',
    'Atendimento online e presencial',
  ],
  situationsTitle: 'Situações em que você pode ter direito',
  situationsSubtitle:
    'Clique na situação mais parecida com a sua para iniciar a análise no formulário acima.',
  situations: [
    {
      title: 'Benefício negado pelo INSS',
      description:
        'Pedido indeferido mesmo com documentos médicos ou tempo de contribuição.',
    },
    {
      title: 'Auxílio-doença ou incapacidade',
      description:
        'Afastamento por problema de saúde, acidente ou perícia médica desfavorável.',
    },
    {
      title: 'Aposentadoria por idade ou tempo',
      description:
        'Dúvidas sobre regras de transição, tempo rural, especial ou contribuições.',
    },
    {
      title: 'BPC / LOAS',
      description:
        'Benefício assistencial para idosos acima de 65 anos ou pessoas com deficiência.',
    },
    {
      title: 'Pensão por morte',
      description:
        'Pedido negado ou dúvida sobre qualidade de dependente e data de início.',
    },
    {
      title: 'Demora na análise do pedido',
      description:
        'Processo parado no Meu INSS além do prazo esperado sem resposta.',
    },
    {
      title: 'Revisão do valor recebido',
      description:
        'Suspeita de erro no cálculo da renda mensal ou períodos não computados.',
    },
    {
      title: 'Planejamento previdenciário',
      description:
        'Organização do histórico contributivo antes de protocolar o pedido no INSS.',
    },
  ],
  urgency: {
    // TODO: Revisar com o advogado responsável antes de publicar para adequar ao perfil do escritório.
    title: 'Não deixe seu pedido parado sem orientação',
    description:
      'Em questões previdenciárias, a organização correta dos documentos e o acompanhamento adequado fazem diferença no andamento do pedido administrativo ou judicial.',
    highlightNumber: '100%',
    highlightLabel: 'Análise individualizada e sigilosa do seu histórico no INSS',
    ctaText: 'Analisar meu caso agora',
  },
  howItWorksTitle: 'Como funciona o atendimento',
  howItWorks: [
    {
      number: '01',
      title: 'Você responde ao questionário',
      description:
        'Em menos de 1 minuto, você informa sua situação atual e seus dados de contato.',
    },
    {
      number: '02',
      title: 'Triagem inicial pelo WhatsApp',
      description:
        'Nossa equipe recebe suas respostas e inicia o atendimento com sigilo profissional.',
    },
    {
      number: '03',
      title: 'Análise dos documentos',
      description:
        'Verificamos CNIS, cartas do INSS e laudos para entender as possibilidades do caso.',
    },
    {
      number: '04',
      title: 'Orientação sobre os próximos passos',
      description:
        'Explicamos em linguagem simples quais caminhos existem, sem promessas irreais.',
    },
  ],
  objectionsTitle: 'Mas e se...?',
  objections: [
    {
      question: 'O escritório mantém sigilo das minhas informações?',
      answer:
        'Sim. Todo contato e documento enviado é protegido pelo sigilo profissional da advocacia e tratado conforme a LGPD.',
    },
    {
      question: 'Preciso ir presencialmente até o escritório?',
      answer:
        'Não necessariamente. Realizamos atendimento online para todo o Brasil e também presencial com agendamento.',
    },
    {
      question: 'Não tenho todos os documentos agora, e agora?',
      answer:
        'Não tem problema. Você pode iniciar o atendimento mesmo assim e orientamos como obter o CNIS e os documentos no Meu INSS.',
    },
    {
      question: 'Como funciona a análise do meu caso?',
      answer:
        'Após o envio do questionário, um advogado analisa as informações iniciais e entra em contato pelo WhatsApp para orientar os próximos passos.',
    },
  ],
  documentsTitle: 'O que ajuda na análise (se você tiver)',
  documentsSubtitle:
    'Não se preocupe se não tiver tudo em mãos agora. Estes itens agilizam a verificação:',
  documents: [
    'Documento de identificação com foto (RG ou CNH)',
    'Extrato CNIS (disponível no aplicativo ou site Meu INSS)',
    'Carta de concessão ou de indeferimento do INSS',
    'Laudos, exames e receitas médicas atualizadas (para casos de saúde)',
    'Carteiras de trabalho e carnês de contribuição antigos',
  ],
  faqTitle: 'Dúvidas frequentes',
  faq: [
    {
      question: 'Posso dar entrada ou recorrer mesmo após uma negativa do INSS?',
      answer:
        'Sim. Cada negativa tem um motivo específico. Analisamos a carta de indeferimento para avaliar se cabe recurso administrativo, novo pedido ou ação judicial.',
    },
    {
      question: 'Preciso ter senha do Meu INSS para a análise?',
      answer:
        'Se você já tiver acesso ao Meu INSS, facilita baixar o CNIS e o histórico de pedidos. Caso não tenha, orientamos como recuperar.',
    },
    {
      question: 'O atendimento online funciona da mesma forma que o presencial?',
      answer:
        'Sim. Hoje os processos no INSS e na Justiça são digitais, permitindo atendimento completo à distância com segurança.',
    },
    {
      question: 'Quanto tempo leva para receber retorno?',
      answer:
        'Após enviar o questionário, o contato pelo WhatsApp ocorre em horário comercial de forma ágil.',
    },
  ],
  finalCta: {
    title: 'Pronto para entender sua situação no INSS?',
    subtitle:
      'Responda às 4 etapas acima ou fale diretamente pelo WhatsApp com sigilo profissional.',
    quizButtonText: 'Analisar meu caso',
    whatsappButtonText: 'Falar no WhatsApp',
  },
  quiz: {
    title: 'Análise inicial do seu caso',
    subtitle: 'Responda 3 perguntas rápidas para direcionar seu atendimento.',
    steps: [
      {
        question: 'Qual situação melhor descreve o seu caso?',
        options: [
          { label: 'Benefício negado pelo INSS' },
          { label: 'Auxílio-doença ou incapacidade' },
          { label: 'Aposentadoria por idade ou tempo' },
          { label: 'BPC / LOAS' },
          { label: 'Pensão por morte' },
          { label: 'Demora na análise do pedido' },
          { label: 'Revisão do valor recebido' },
          { label: 'Planejamento previdenciário' },
        ],
      },
      {
        question: 'Você já fez algum pedido no INSS?',
        options: [
          {
            label: 'Sim, foi negado',
            notice:
              'Guarde a carta ou print da negativa do Meu INSS: ela ajuda a identificar o motivo exato.',
          },
          { label: 'Sim, está em análise / demorando' },
          { label: 'Sim, já recebo, mas quero revisar' },
          { label: 'Ainda não fiz o pedido' },
        ],
      },
      {
        question: 'Você já possui documentos básicos (CNIS ou laudos)?',
        options: [
          { label: 'Sim, tenho os documentos principais' },
          { label: 'Tenho apenas parte deles' },
          { label: 'Ainda não reuni os documentos' },
        ],
      },
    ],
    submitText: 'Enviar e falar com advogado',
    consentText:
      'Ao enviar, concordo com o tratamento dos meus dados para retorno sobre este atendimento, conforme a LGPD.',
  },
  seo: {
    title: 'Advogado Previdenciário | Orientação sobre INSS e Aposentadoria',
    description:
      'Orientação jurídica em Direito Previdenciário (INSS): benefício negado, auxílio-doença, aposentadoria e BPC/LOAS. Atendimento online e presencial.',
    canonical: '',
    ogImage: '/img/logo-justica-verde.svg',
    noindex: false,
  },
};
