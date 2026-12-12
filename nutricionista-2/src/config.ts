/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — MEXA SÓ AQUI
   ----------------------------------------------------------------------------
   Tudo que aparece na página vem deste arquivo: textos, cores, imagem,
   WhatsApp e para onde os leads são enviados.
   Depois de alterar, salve o arquivo e a página atualiza sozinha.

   >>> MODO DE TESTE: valores do exemplo da nutricionista
   (config.exemplo-nutricionista.ts). Para voltar ao nicho original,
   consulte o histórico de versões do projeto.
   ========================================================================== */

/* ------------------------------ 1. MARCA -------------------------------- */

// Nome da empresa que aparece no topo, no rodapé e na etiqueta do hero
export const BRAND_NAME = 'Ana Nutrição';

// Cidade ou região que aparece ao lado do nome (deixe '' para esconder)
export const BRAND_CITY = 'Campinas';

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
export const WHATSAPP_NUMBER = '5519999998888';

// Mensagem que já vai escrita quando a pessoa clica no WhatsApp.
// Use {nome} e {situacao} para o formulário preencher automaticamente.
export const WHATSAPP_MESSAGE_TEMPLATE =
  'Olá! Me chamo {nome}. Quero agendar uma avaliação. Meu objetivo: {situacao}.';

// E-mail exibido na página (deixe '' para esconder)
export const CONTACT_EMAIL = 'contato@ananutricao.com.br';

// Telefone de exibição na página (deixe '' para esconder)
export const CONTACT_PHONE = '(19) 99999-8888';

/* ------------------------------ 3. CORES -------------------------------- */

// Troque os códigos de cor aqui e a página inteira muda.
// Escolha códigos em: https://coolors.co (código de 6 letras/números)
export const COLORS = {
  primary: '#14532D',   // cor principal (fundo escuro, textos do card)
  accent: '#4ADE80',    // cor de destaque (ícones, etiquetas)
  button: '#FACC15',    // cor do botão principal
  buttonHover: '#FDE047', // cor do botão quando o mouse passa por cima
  dark: '#052E16',      // fundo escuro da faixa de confiança e rodapé
};

/* --------------------------- 4. IMAGEM DE FUNDO -------------------------- */

// Foto do fundo do hero. Pode ser um link da internet ou um arquivo
// dentro da pasta "public" (ex.: '/minha-foto.jpg')
export const HERO_IMAGE =
  'https://images.pexels.com/photos/15319038/pexels-photo-15319038.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1067&fit=crop';

/* ------------------------------- 5. TEXTOS ------------------------------- */

// Título grande do hero, em DUAS linhas.
// A segunda linha fica na cor do botão (destaque).
export const HERO_TITLE = {
  line1: 'Emagreça com',
  line2: 'saúde',
};

// Etiqueta pequena acima do título (deixe '' para esconder)
export const HERO_BADGE = 'Ana Nutrição · Campinas';

// Subtítulo fixo abaixo das frases rotativas
export const HERO_SUBTITLE =
  'Plano alimentar personalizado, sem dieta maluca e com acompanhamento de verdade.';

// Frases que trocam sozinhas a cada 3,5 segundos
export const ROTATING_PHRASES = [
  'Já tentou de tudo e não emagrece?',
  'Seu peso volta sempre que você para a dieta?',
  'Falta de tempo para comer bem?',
  'Diabetes ou colesterol altos?',
  'Quer mais energia no dia a dia?',
  'Emagreça de vez — com acompanhamento profissional.',
];

// Os 3 selos com "check" abaixo do subtítulo
export const HERO_SEALS = [
  'Plano personalizado',
  'Acompanhamento mensal',
  'Sem dieta restritiva',
];

// Faixa de confiança: exatamente 4 itens, na ordem
export const TRUST_ITEMS = [
  'Agendamento rápido',
  'Avaliação completa',
  'Plano personalizado',
  'Acompanhamento contínuo',
];

// Título e subtítulo do formulário
export const FORM_TITLE = 'Agende sua avaliação';
export const FORM_SUBTITLE = 'Preencha em 30 segundos. A primeira conversa é grátis.';

// Texto do botão de envio
export const FORM_BUTTON_TEXT = 'Quero agendar minha avaliação';

// Mensagem de sucesso depois de enviar
export const SUCCESS_MESSAGE = {
  title: 'Recebemos seu contato!',
  text: 'Vamos falar com você em breve para agendar.',
  whatsappButton: 'Continuar no WhatsApp',
};

// Rodapé (o nome da marca e o ano entram automaticamente)
export const FOOTER_TEXT =
  'Seus dados são tratados conforme a LGPD e usados apenas para contato sobre atendimento nutricional.';

/* ----------------------------- 6. FORMULÁRIO ----------------------------- */

// Opções da lista suspensa
export const SITUACOES = [
  'Emagrecer com saúde',
  'Ganhar massa muscular',
  'Controlar diabetes ou colesterol',
  'Ter mais energia',
  'Nutrição esportiva',
  'Nutrição infantil',
  'Não sei, preciso de orientação',
];

// Pergunta da lista suspensa
export const FORM_SELECT_LABEL = 'Qual é o seu objetivo?';

// Mostrar o campo de e-mail? true = mostra, false = esconde
export const EMAIL_ENABLED = true;

// Quais campos são obrigatórios? true = obrigatório, false = opcional
export const REQUIRED_FIELDS = {
  nome: true,
  telefone: true,
  situacao: true,
};

/* -------------------------------- 7. SEO --------------------------------- */

// O que aparece no Google e quando alguém compartilha o link
export const SEO = {
  title: 'Ana Nutrição — Nutricionista em Campinas',
  description:
    'Emagreça com saúde com acompanhamento nutricional personalizado em Campinas. Agende sua avaliação, a primeira conversa é grátis.',
  image: 'https://images.pexels.com/photos/15319038/pexels-photo-15319038.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop',
};

/* ----------------------------- 8. RASTREAMENTO ---------------------------- */

// Cole aqui o número do seu Meta Pixel (Facebook/Instagram). '' = desligado
export const META_PIXEL_ID = '';

// Cole aqui o id do Google Tag (GA4/Google Ads), ex.: 'G-XXXXXXX'. '' = desligado
export const GOOGLE_TAG_ID = '';

/* --------------------------- 9. DESTINO DOS LEADS ------------------------ */

// Para onde vai o lead quando alguém envia o formulário.
// Opções: 'webhook' | 'googleSheets' | 'hubspot' | 'whatsappOnly'
// Veja o passo a passo de cada um no arquivo GUIA-DE-CONFIGURACAO.md
export const LEAD_DESTINATION = {
  type: 'googleSheets' as 'webhook' | 'googleSheets' | 'hubspot' | 'whatsappOnly',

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
