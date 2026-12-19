// ============================================================
// CONFIGURAÇÃO CENTRAL — Landing Page Pro para Advogados
// Tudo que varia por negócio fica aqui. Nenhuma credencial
// privada deve ser colocada neste arquivo.
// ============================================================

export const LP_ID = 'lp-adv-landingpagepro-597-v1';

// ---- Empresa / Negócio ------------------------------------
export const EMPRESA = {
  nome: 'Landing Page Pro',
  slogan: 'Páginas de alta conversão para advogados',
  razaoSocial: 'PREENCHER — Razão social do responsável pelo serviço',
  cnpj: 'PREENCHER — CNPJ (XX.XXX.XXX/0001-XX)',
  email: 'PREENCHER — e-mail de contato',
  endereco: 'PREENCHER — cidade/UF ou endereço completo',
  redes: {
    // Preencha só as redes existentes. Vazio = ícone não aparece.
    facebook: '',
    instagram: '',
    linkedin: '',
    youtube: '',
  },
} as const;

// ---- WhatsApp ----------------------------------------------
// Único lugar com o número. Formato: código país + DDD + número, só dígitos.
export const WHATSAPP_NUMBER = '5511999999999'; // PREENCHER — número real de atendimento

export const WHATSAPP_MESSAGES = {
  ctaHero:
    'Olá! Quero minha Landing Page Pro para advogados por R$ 597 (pagamento único).',
  ctaFinal:
    'Olá! Vi a oferta da Landing Page Pro para advogados e quero começar.',
  ctaFaq:
    'Olá! Ainda tenho uma dúvida sobre a Landing Page Pro.',
  formSuccess:
    'Olá! Acabei de enviar o formulário no site e quero minha Landing Page Pro.',
} as const;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// ---- Hero ---------------------------------------------------
export const HERO = {
  tituloPrefixo: 'LANDING PAGE',
  tituloDestaque: 'PRO',
  tituloSufixo: 'PARA ADVOGADOS',
  subtitulo:
    'Atraia clientes qualificados todos os dias com uma página de alta conversão feita sob medida para a sua área de atuação.',
  precoValor: 'R$ 597',
  precoEtiqueta: 'VALOR FIXO',
  precoAviso: 'Sem surpresas • Pagamento único',
  ctaTexto: 'Quero Minha Landing Page',
  linhaConfianca: 'Entrega rápida • Responsiva • Respeita as normas da OAB',
  frasesRotativas: [
    'Alta Conversão para Advogados',
     'Atração de Leads Qualificados',
      'Indexação em Páginas de Busca',
      'Campanhas de Marketng Digital',
    
  ],
  // Estilo das frases rotativas: 'colorido' (texto azul), 'sublinhado' (traço sob o texto) ou 'simples'
  HERO_ROTATING_STYLE: 'sublinhado' as 'colorido' | 'sublinhado' | 'simples',
  mockupImagem:
    'https://images.pexels.com/photos/8112110/pexels-photo-8112110.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  mockupImagemAlt:
    'Advogado trabalhando em um notebook em escritório moderno, com estátua da Justiça ao lado',
};

// ---- Seção: Dor x Solução ----------------------------------
export const DOR_SOLUCAO = {
  titulo: 'Por que uma Landing Page específica para advogados?',
  subtitulo: 
    'Site institucional são lentos e pessado, isso desperdiça verba de tráfego, a Landing Page tem um único objetivo: fazer o cliente clicar no botão do WhatsApp ou preencher o formulário',
    

  
   
    
  colunas: [
    {
      icone: 'target',
      titulo: 'Foco 100% em Conversão',
      texto:
        'Uma única página com um único objetivo: levar o interessado direto ao seu WhatsApp, sem dispersão de menus e links.',
    },
    {
      icone: 'shield',
      titulo: 'Autoridade Imediata',
      texto:
        'Visual sério e profissional que passa confiança nos primeiros segundos — o cliente decide em menos de 10 segundos se continua.',
    },
    {
      icone: 'scale',
      titulo: 'Alinhamento com a OAB',
      texto:
        'Estrutura informativa e ética, pensada para o marketing jurídico dentro das regras do Código de Ética e Disciplina da OAB.',
    },
  ] as const,
};

// ---- Seção: O que está incluso ------------------------------
export const INCLUI = {
  titulo: 'Tudo o que você precisa, sem taxas escondidas',
  observacao:
    'Domínio e hospedagem ficam por conta do escritório — nós orientamos toda a configuração, passo a passo, sem custo extra de consultoria.',
  itens: [
    {
      icone: 'palette',
      titulo: 'Layout com a sua identidade',
      texto: 'Visual alinhado às cores, logo e estilo do seu escritório.',
    },
    {
      icone: 'pen',
      titulo: 'Copy persuasiva jurídica',
      texto: 'Textos voltados à captação de leads, na linguagem da sua área.',
    },
    {
      icone: 'message',
      titulo: 'CTAs integrados ao WhatsApp',
      texto: 'Botões de ação diretos para o seu número de atendimento.',
    },
    {
      icone: 'phone',
      titulo: 'Responsividade total',
      texto: 'Perfeita no celular, onde a maioria dos seus cliques vai chegar.',
    },
    {
      icone: 'zap',
      titulo: 'Performance para anúncios',
      texto: 'Página leve e rápida, pronta para campanhas de Google Ads e Meta Ads.',
    },
    {
      icone: 'compass',
      titulo: 'Orientação de configuração',
      texto: 'Ajuda para colocar domínio e hospedagem no ar, sem burocracia.',
    },
  ] as const,
  precoSessao: 'R$ 597',
  precoAvisoSessao: 'Valor fixo, pagamento único',
};

// ---- Seção: Como funciona ----------------------------------
export const COMO_FUNCIONA = {
  titulo: 'Como funciona',
  passos: [
    {
      titulo: 'Chama no WhatsApp',
      texto: 'Você me chama no WhatsApp e definimos juntos a sua área de atuação e o foco da página.',
    },
    {
      titulo: 'Envia os dados básicos',
      texto: 'Logo, número da OAB, fotos e contato do escritório. Simples, sem formulários longos.',
    },
    {
      titulo: 'Recebe a página pronta',
      texto: 'Você valida a Landing Page e já pode colocar no ar para rodar seus anúncios.',
    },
  ] as const,
};

// ---- FAQ ----------------------------------------------------
export const FAQ = {
  titulo: 'Perguntas frequentes',
  itens: [
    {
      pergunta: 'O valor de R$ 597 é mesmo único?',
      resposta:
        'Sim. É um pagamento único pela criação da sua Landing Page. Não há mensalidade cobrada por este serviço. Lembre que domínio e hospedagem são contratados pelo escritório direto ao provedor, e esses sim podem ter custo anual do próprio provedor.',
    },
    {
      pergunta: 'Em quanto tempo a página fica pronta?',
      resposta:
        'A entrega é rápida. Assim que você envia logo, dados da OAB, fotos e contato, a página entra em produção e fica pronta para validação em poucos dias úteis. O prazo exato combinamos no WhatsApp no início do trabalho.',
    },
    {
      pergunta: 'Preciso já ter domínio e hospedagem?',
      resposta:
        'Não precisa ter ainda. Domínio e hospedagem ficam por conta do escritório, mas você recebe orientação completa de como contratar e configurar. Se já tiver, é só informar na conversa que a página é publicada neles.',
    },
    {
      pergunta: 'A página segue as regras do Código de Ética da OAB?',
      resposta:
        'A estrutura é informativa e ética, pensada para o marketing jurídico: sem promessa de resultados, sem captação sensacionalista e com foco em informar o cliente sobre seus direitos e serviços. A validação final do conteúdo com o seu nome e OAB é sempre do advogado responsável.',
    },
    {
      pergunta: 'Serve para qualquer área do Direito?',
      resposta:
        'Sim. A página é feita sob medida para a sua área de atuação: família, trabalhista, previdenciário, penal, consumidor, imobiliário e outras. Você define o foco na primeira conversa no WhatsApp.',
    },
  ] as const,
};

// ---- Formulário ---------------------------------------------
export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'tel' | 'email' | 'select' | 'textarea';
  required: boolean;
  placeholder: string;
  options?: string[];
  errorMessage: string;
}

export const FORM_CONFIG = {
  titulo: 'Receba uma proposta em minutos',
  subtitulo: 'Preencha em 30 segundos. Retornamos pelo WhatsApp.',
  // Campos coletados: mínimos necessários. Sem CPF, sem dado sensível.
  campos: [
    {
      name: 'nome',
      label: 'Nome do Advogado',
      type: 'text',
      required: true,
      placeholder: 'Seu nome completo',
      errorMessage: 'Informe seu nome completo.',
    },
    {
      name: 'area',
      label: 'Selecione',
      type: 'select',
      required: true,
      placeholder: 'Seu Interesse',
      options: [
        'Quero um Orçamento',
        'Quero Otimizar Minha Pagina',
        'Quero Criar uma Campanha',
        'Tenho Dúvidas',
      ],
      errorMessage: 'Selecione sua área de atuação.',
    },
    {
      name: 'whatsapp',
      label: 'WhatsApp (com DDD)',
      type: 'tel',
      required: true,
      placeholder: '(11) 99999-9999',
      errorMessage: 'Informe um WhatsApp válido com DDD.',
    },
  ] as FormField[],
};

// ---- CTA final ----------------------------------------------
export const CTA_FINAL = {
  titulo: 'Pronto para transformar cliques em clientes no seu WhatsApp?',
  subtitulo:
    'Fale agora e garanta sua Landing Page Pro por R$ 597 — valor fixo, pagamento único, sem taxas escondidas.',
  botaoWhats: 'Chamar no WhatsApp agora',
};

// ---- Privacidade / LGPD -------------------------------------
export const PRIVACY_CONFIG = {
  lgpdSelo: 'Seus dados protegidos • LGPD',
  avisoPrivacidade:
    'Ao enviar, você concorda com o uso dos seus dados apenas para retorno comercial sobre este serviço, conforme a LGPD. Não compartilhamos seus dados com terceiros.',
  politicaTexto:
    'Coletamos apenas os dados que você informa neste formulário (nome, área de atuação e WhatsApp), com a finalidade exclusiva de retorno comercial sobre o serviço de Landing Page. Base legal: consentimento (art. 7º, I, da Lei 13.709/2018). Você pode solicitar correção ou exclusão dos seus dados a qualquer momento pelo mesmo canal de contato.',
  retencaoMeses: 12,
};

// ---- SEO ----------------------------------------------------
export const SEO = {
  title: 'Landing Page Pro para Advogados | R$ 597 valor fixo',
  description:
    'Landing page de alta conversão feita sob medida para advogados e escritórios. Valor fixo de R$ 597, pagamento único, entrega rápida e alinhada às normas da OAB. Fale no WhatsApp.',
  keywords:
    'landing page para advogados, site para escritório de advocacia, página de conversão advocacia, marketing jurídico, landing page OAB',
  ogImage: HERO.mockupImagem,
};

// ---- Integração central de leads (API) -----------------------
// URL do backend central de gravação de leads. Enquanto não existir,
// o formulário NÃO simula sucesso: mostra aviso e oferece o WhatsApp.
export const LEAD_API_URL = ''; // PREENCHER — endpoint seguro que grava o lead (ex.: https://api.exemplo.com/leads)

// ---- Tracking / Remarketing ---------------------------------
// IDs públicos de tracking. Vazio = scripts não são injetados.
export const TRACKING = {
  gtagId: '', // Google Ads / GA4 — ex.: AW-XXXXXXXXX ou G-XXXXXXXXX
  metaPixelId: '', // Meta Pixel — ex.: 123456789012345
} as const;
