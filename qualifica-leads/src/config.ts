import type { AppConfig } from './types';

/**
 * ============================================================================
 * ARQUIVO DE CONFIGURAÇÃO PRINCIPAL (config.ts)
 * ============================================================================
 * Você pode adaptar este projeto para QUALQUER negócio editando apenas este
 * arquivo. Não é necessário alterar nenhum componente visual.
 */
export const config: AppConfig = {
  // 1. IDENTIDADE VISUAL DA MARCA
  marca: {
    nome: 'Regulariza SP',
    // Se tiver uma imagem de logo, coloque o link em logoUrl (ex: '/logo.svg').
    // Se deixar vazio, será exibido o texto abaixo no canto superior esquerdo.
    logoTexto: 'Regulariza SP',
    logoUrl: '',
    corPrimaria: '#2563eb',
    corPrimariaHover: '#1d4ed8',
    corTextoBotaoPrimario: '#ffffff',
    fundoDegradeInicio: '#0d2155ff',
    fundoDegradeFim: '#111827',
    fonte: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    // Tamanho da fonte dos botões de opção (ex: '0.875rem', '0.9375rem', '1rem')
    tamanhoFonteOpcoes: '0.9175rem',
  },

  // 2. TEXTOS DA PÁGINA
  textos: {
    botaoVoltar: '← Voltar',
    contatoTitulo: 'Onde enviamos os detalhes do seu atendimento?',
    contatoSubtitulo: 'Prometemos não enviar spam. Usamos seu WhatsApp apenas para confirmar o horário.',
    contatoLabelNome: 'Seu nome completo',
    contatoPlaceholderNome: 'Ex: Maria Silva',
    contatoLabelWhatsapp: 'Seu WhatsApp com DDD',
    contatoPlaceholderWhatsapp: '(11) 99999-9999',
    contatoBotaoContinuar: 'Continuar para horários',
    lgpdAviso: 'Seus dados estão protegidos pela LGPD e serão usados exclusivamente para este atendimento.',
    agendaTitulo: 'Escolha o melhor dia e horário',
    agendaSubtitulo: 'Selecione uma das opções disponíveis abaixo:',
    agendaCarregando: 'Buscando horários disponíveis...',
    agendaErro: 'Não foi possível carregar os horários agora. Você pode falar direto conosco pelo WhatsApp.',
    agendaSemVagas: 'No momento não há horários livres nos próximos dias. Fale conosco pelo WhatsApp.',
    agendaResumoTitulo: 'Resumo do agendamento',
    agendaBotaoConfirmar: 'Confirmar agendamento',
    agendaConfirmando: 'Confirmando...',
    finalTitulo: 'Agendamento confirmado!',
    finalSubtitulo: 'Reservamos o horário abaixo para conversar com você.',
    finalAgradecimento: 'Obrigado pelo seu contato! Nossa equipe entrará em contato em breve.',
    finalBotaoWhatsapp: 'Confirmar pelo WhatsApp',
    finalBotaoEncerrar: 'Encerrar atendimento',
    // Variáveis disponíveis: {nome}, {data}, {hora}, {empresa}
    finalMensagemWhatsapp:
      'Olá! Me chamo {nome} e acabei de agendar meu atendimento na {empresa} para o dia {data} às {hora}.',
    erroBotaoWhatsapp: 'Falar no WhatsApp agora',
  },

  // 3. PERGUNTAS DE QUALIFICAÇÃO (apenas botões, uma por vez)
  // Você pode adicionar, remover ou reordenar livremente.
  // Dica: use "mostrarSe" para perguntas condicionais, ex:
  // mostrarSe: { perguntaId: 'tipo_imovel', valores: ['terreno'] }
  perguntas: [
    {
      id: 'servico',
      titulo: 'O que você precisa resolver?',
      opcoes: [
        { label: 'IPTU', valor: 'iptu', pontos: 10 },
        { label: 'Escritura', valor: 'escritura', pontos: 20 },
        { label: 'Usucapião', valor: 'usucapiao', pontos: 25 },
        { label: 'Desmembramento', valor: 'desmembramento', pontos: 20 },
        { label: 'Inventário', valor: 'inventario', pontos: 20 },
        { label: 'Habite-se / Anistia', valor: 'habite_se_anistia', pontos: 25 },
        { label: 'Preciso de Orientação', valor: 'nao_sei', pontos: 5 },
      ],
    },
    {
      id: 'tipo_imovel',
      titulo: 'Qual o tipo de imóvel?',
      opcoes: [
        { label: 'Casa', valor: 'casa', pontos: 15 },
        { label: 'Apartamento', valor: 'apartamento', pontos: 15 },
        { label: 'Terreno', valor: 'terreno', pontos: 20 },
        { label: 'Comercial', valor: 'comercial', pontos: 25 },
      ],
    },
    {
      id: 'localizacao',
      titulo: 'Onde fica?',
      opcoes: [
        { label: 'Zona Norte', valor: 'zona_norte', pontos: 15 },
        { label: 'Zona Sul', valor: 'zona_sul', pontos: 15 },
        { label: 'Zona Leste', valor: 'zona_leste', pontos: 15 },
        { label: 'Zona Oeste', valor: 'zona_oeste', pontos: 15 },
        { label: 'Centro', valor: 'centro', pontos: 15 },
        { label: 'Fora da capital', valor: 'fora_capital', pontos: 5 },
      ],
    },
    {
      id: 'documento',
      titulo: 'Que documento você tem?',
      opcoes: [
        { label: 'Escritura registrada', valor: 'escritura_registrada', pontos: 20 },
        { label: 'Contrato de gaveta', valor: 'contrato_gaveta', pontos: 15 },
        { label: 'Só IPTU', valor: 'so_iptu', pontos: 10 },
        { label: 'Nenhum', valor: 'nenhum', pontos: 5 },
      ],
    },
    {
      id: 'urgencia',
      titulo: 'Quando quer resolver?',
      opcoes: [
        { label: 'Urgente', valor: 'urgente', pontos: 25 },
        { label: 'Até 3 meses', valor: 'ate_3_meses', pontos: 15 },
        { label: 'Sem pressa', valor: 'sem_pressa', pontos: 5 },
      ],
    },
    {
      id: 'decisor',
      titulo: 'Quem decide sobre o imóvel?',
      opcoes: [
        { label: 'Eu', valor: 'eu', pontos: 20 },
        { label: 'Eu e outra pessoa', valor: 'eu_e_outra', pontos: 15 },
        { label: 'Outra pessoa', valor: 'outra_pessoa', pontos: 5 },
      ],
    },
  ],

  // 4. FAIXAS DE QUALIFICAÇÃO (o lead não vê a pontuação)
  qualificacao: [
    { nome: 'quente', minPontos: 80, maxPontos: 999 },
    { nome: 'morno', minPontos: 50, maxPontos: 79 },
    { nome: 'frio', minPontos: 0, maxPontos: 49 },
  ],

  // 5. CONFIGURAÇÃO DA AGENDA (Google Agenda)
  agenda: {
    // Use 'primary' para a agenda principal da conta Google ou o ID específico da agenda
    calendarId: '1ef7d11f231af13c3c9852cd93e2718e9f781d96ed46965926a6adb8a804ee96@group.calendar.google.com',
    duracaoMinutos: 30,
    intervaloMinutos: 15,
    // 1 = Segunda, 2 = Terça, 3 = Quarta, 4 = Quinta, 5 = Sexta
    diasAtendimento: [1, 2, 3, 4, 5],
    horarioInicio: '09:00',
    horarioFim: '18:00',
    antecedenciaMinimaHoras: 2,
    diasAFrente: 14,
    // Feriados no formato AAAA-MM-DD (ex: '2026-12-25')
    feriados: ['2026-12-25', '2027-01-01'],
    fusoHorario: 'America/Sao_Paulo',
    // Variável {nome} será substituída pelo nome do lead
    tituloEvento: 'Atendimento Regulariza SP - {nome}',
  },

  // 6. INTEGRAÇÕES
  integracoes: {
    // Cole aqui a URL do Web App gerado ao publicar o Google Apps Script
    appsScriptUrl: 'https://script.google.com/macros/s/AKfycbxAKhdzh5qlznr88ku0fi_i1GgxzGJaKntb6RR2yMOQjc6C6q5J6vjhvrfuDI4au52mjA/exec',
    // Número com DDI + DDD, apenas dígitos (ex: 5511999999999)
    whatsappEmpresa: '5511999999999',
    // Opcional: URL de webhook para enviar o lead ao seu CRM
    webhookUrl: '',
  },
};
