/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — MEXA SÓ AQUI
   ----------------------------------------------------------------------------
   Tudo que aparece na página vem deste arquivo: textos, cores, imagem,
   WhatsApp e para onde os leads são enviados.
   Depois de alterar, salve o arquivo e a página atualiza sozinha.
   ========================================================================== */

/* ------------------------------ 1. MARCA -------------------------------- */

// Nome da empresa que aparece no topo, no rodapé e na etiqueta do hero
export const BRAND_NAME = 'Regulariza SP';

// Cidade ou região que aparece ao lado do nome (deixe '' para esconder)
export const BRAND_CITY = 'São Paulo';

// Caminho da logo dentro da pasta "public" (ex.: '/logo.png').
// Deixe '' para usar o ícone de casinha padrão.
// Para trocar: copie sua logo para a pasta "public" e escreva '/nome-do-arquivo.png'
export const LOGO_PATH = '';

// Caminho do favicon (o ícone que aparece na aba do navegador).
// Troque o arquivo "public/favicon.png" pela sua imagem, ou mude o caminho aqui.
export const FAVICON_PATH = '/favicon.png';

/* ------------------------------ 2. CONTATO ------------------------------ */

// Número do WhatsApp no formato internacional, SOMENTE números:
// 55 (Brasil) + DDD + número. Ex.: 5511999999999
export const WHATSAPP_NUMBER = '5511999999999';

// Mensagem que já vai escrita quando a pessoa clica no WhatsApp.
// Use {nome} e {situacao} para o formulário preencher automaticamente.
export const WHATSAPP_MESSAGE_TEMPLATE =
  'Olá! Me chamo {nome}. Quero regularizar meu imóvel. Minha situação: {situacao}.';

// E-mail exibido na página (deixe '' para esconder)
export const CONTACT_EMAIL = '';

// Telefone de exibição na página (deixe '' para esconder)
export const CONTACT_PHONE = '';

/* ------------------------------ 3. CORES -------------------------------- */

// Troque os códigos de cor aqui e a página inteira muda.
// Escolha códigos em: https://coolors.co (código de 6 letras/números)
export const COLORS = {
  primary: '#0B1F3A',   // cor principal (fundo escuro, textos do card)
  accent: '#1FB8C9',    // cor de destaque (ícones, etiquetas)
  button: '#FBBF24',    // cor do botão principal
  buttonHover: '#fcd34d', // cor do botão quando o mouse passa por cima
  dark: '#071527',      // fundo escuro da faixa de confiança e rodapé
};

/* --------------------------- 4. IMAGEM DE FUNDO -------------------------- */

// Foto do fundo do hero. Pode ser um link da internet ou um arquivo
// dentro da pasta "public" (ex.: '/minha-foto.jpg')
export const HERO_IMAGE =
  'https://images.pexels.com/photos/4933643/pexels-photo-4933643.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1067&fit=crop';

// Cor e transparência da camada escura sobre a foto do hero (para o texto branco ficar legível)
export const overlayColor = '#0B1F3A';
export const overlayOpacity = 0.7;

/* ------------------------------- 5. TEXTOS ------------------------------- */

// Título grande do hero, em DUAS linhas.
// A segunda linha fica na cor do botão (destaque).
export const HERO_TITLE = {
  line1: 'Regularize seu',
  line2: 'imóvel',
};

// Etiqueta pequena acima do título (deixe '' para esconder)
export const HERO_BADGE = 'Regulariza SP · São Paulo';

// Subtítulo fixo abaixo das frases rotativas
export const HERO_SUBTITLE =
  'Cuidamos de todo o processo para você, com transparência e sem dor de cabeça.';

// Estilo do texto rotativo (cor, tamanho e sombra)
export const HERO_ROTATING_STYLE = {
  color: '#FFFFFF',
  fontSize: '1.25rem',
  textShadow: '0 2px 6px rgba(0, 0, 0, 0.45)',
};

// Frases que trocam sozinhas a cada 3,5 segundos
export const ROTATING_PHRASES = [
  'Seu imóvel pode estar irregular.',
  'Só tem contrato de compra e venda ou recibo?',
  'O imóvel ainda está no nome do antigo dono?',
  'Construiu ou ampliou sem registrar?',
  'A área real é diferente da que consta na matrícula?',
  'Quer vender ou financiar e o banco não aprova?',
  'Recebeu uma cobrança retroativa de IPTU?',
  'Regularize antes que o problema apareça.',
];

// Os 3 selos com "check" abaixo do subtítulo
export const HERO_SEALS = [
  'Segurança jurídica',
  'Valorização do patrimônio',
  'Facilidade para vender e financiar',
];

// Faixa de confiança: exatamente 4 itens, na ordem
export const TRUST_ITEMS = [
  'Atendimento rápido',
  'Análise do seu caso',
  'Cuidamos de todo o processo',
  'Segurança jurídica',
];

// Título e subtítulo do formulário
export const FORM_TITLE = 'Fale com um especialista';
export const FORM_SUBTITLE = 'Preencha em 30 segundos. É grátis.';

// Texto do botão de envio
export const FORM_BUTTON_TEXT = 'Quero regularizar meu imóvel';

// Mensagem de sucesso depois de enviar
export const SUCCESS_MESSAGE = {
  title: 'Recebemos seu contato!',
  text: 'Vamos falar com você em breve.',
  whatsappButton: 'Continuar no WhatsApp',
};

// Rodapé (o nome da marca e o ano entram automaticamente)
export const FOOTER_TEXT =
  'Seus dados são tratados conforme a Lei Geral de Proteção de Dados (LGPD). Ao enviar o formulário, você concorda com o uso das informações apenas para contato sobre o seu caso.';

/* ----------------------------- 6. FORMULÁRIO ----------------------------- */

// Opções da lista suspensa
export const SITUACOES = [
  'Só tenho contrato de compra e venda ou recibo',
  'O imóvel está no nome de outra pessoa',
  'Construção ou ampliação sem registro/averbação',
  'A área é diferente da matrícula',
  'Usucapião',
  'Pendências na prefeitura ou no cartório',
  'Quero vender ou financiar e não consigo',
  'Não sei, preciso de orientação',
];

// Pergunta da lista suspensa
export const FORM_SELECT_LABEL = 'Qual é a sua situação?';

// Mostrar o campo de e-mail? true = mostra, false = esconde
export const EMAIL_ENABLED = true;

// Quais campos são obrigatórios? true = obrigatório, false = opcional
export const REQUIRED_FIELDS = {
  nome: true,
  telefone: true,
  situacao: true,
};

// Efeitos visuais no card do formulário (tremor único ao abrir e brilho na borda)
// enabled: true liga os efeitos, false desliga tudo
// shakeOnLoad: true faz o card tremer de leve 1 vez ao carregar a página
// glowEveryMs: tempo em milissegundos entre cada brilho na borda (8000 = 8 segundos)
export const formEffects = {
  enabled: true,
  shakeOnLoad: true,
  glowEveryMs: 8000,
};

/* -------------------------------- 7. SEO --------------------------------- */

// O que aparece no Google e quando alguém compartilha o link
export const SEO = {
  title: 'Regulariza SP — Regularização de Imóveis em São Paulo',
  description:
    'Regularize seu imóvel em São Paulo: contrato de compra e venda, escritura, usucapião, averbação e pendências no cartório ou prefeitura. Fale com um especialista, é grátis.',
  image: 'https://images.pexels.com/photos/4933643/pexels-photo-4933643.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop',
};

/* ----------------------------- 8. RASTREAMENTO ---------------------------- */

// Cole aqui o número do seu Meta Pixel (Facebook/Instagram). '' = desligado
export const META_PIXEL_ID = '';

// Cole aqui o id do Google Tag (GA4/Google Ads), ex.: 'G-XXXXXXX'. '' = desligado
export const GOOGLE_TAG_ID = '';

export const tracking = {
  enableCookieBanner: true,
  requireConsent: true,
  enableRemarketing: true,
  cookieBannerText: 'Usamos cookies para melhorar sua experiência e medir campanhas.',
  cookiesPolicyUrl: '/privacidade',
  ga4Id: GOOGLE_TAG_ID,
  gtmId: '',
  googleAdsId: '',
  metaPixelId: META_PIXEL_ID,
};

/* --------------------------- 9. DESTINO DOS LEADS ------------------------ */

// Para onde vai o lead quando alguém envia o formulário.
// Opções: 'webhook' | 'googleSheets' | 'hubspot' | 'whatsappOnly'
// Veja o passo a passo de cada um no arquivo GUIA-DE-CONFIGURACAO.md
export const LEAD_DESTINATION = {
  type: 'webhook' as 'webhook' | 'googleSheets' | 'hubspot' | 'whatsappOnly',

  // type: 'webhook' — cole a URL do webhook (Make, Zapier, n8n…)
  webhookUrl: '',

  // type: 'googleSheets' — cole a URL do Apps Script (guia no GUIA-DE-CONFIGURACAO.md)
  googleSheetsUrl: '',

  // type: 'hubspot' — portalId e formGuid do formulário do HubSpot
  hubspotPortalId: '',
  hubspotFormGuid: '',
};

/* --------------------------- 10. LINK PRIVACIDADE ------------------------ */

// Link do aviso de privacidade (LGPD). Troque pela sua página quando tiver.
export const PRIVACY_URL = '/privacidade';
