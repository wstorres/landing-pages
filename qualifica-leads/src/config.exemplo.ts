import type { AppConfig } from './types';

/**
 * EXEMPLO DE CONFIGURAÇÃO PARA OUTRO SEGMENTO (Clínica Odontológica)
 * Para usar este exemplo, copie o conteúdo para src/config.ts.
 */
export const configExemploClinica: AppConfig = {
  marca: {
    nome: 'Odonto Prime',
    logoTexto: 'Odonto Prime',
    logoUrl: '',
    corPrimaria: '#0d9488',
    corPrimariaHover: '#0f766e',
    corTextoBotaoPrimario: '#ffffff',
    fundoDegradeInicio: '#042f2e',
    fundoDegradeFim: '#0f172a',
    fonte: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    tamanhoFonteOpcoes: '0.9375rem',
  },
  textos: {
    botaoVoltar: '← Voltar',
    contatoTitulo: 'Para quem devemos reservar a avaliação?',
    contatoSubtitulo: 'Enviaremos a confirmação apenas pelo WhatsApp.',
    contatoLabelNome: 'Seu nome completo',
    contatoPlaceholderNome: 'Ex: João Pereira',
    contatoLabelWhatsapp: 'Seu WhatsApp com DDD',
    contatoPlaceholderWhatsapp: '(11) 99999-9999',
    contatoBotaoContinuar: 'Ver horários disponíveis',
    lgpdAviso: 'Seus dados são confidenciais e usados apenas para agendar sua avaliação.',
    agendaTitulo: 'Escolha o melhor dia e horário',
    agendaSubtitulo: 'Selecione um horário para sua avaliação presencial:',
    agendaCarregando: 'Consultando agenda da clínica...',
    agendaErro: 'Erro ao carregar horários. Fale conosco pelo WhatsApp.',
    agendaSemVagas: 'Sem vagas nos próximos dias. Chame no WhatsApp para encaixe.',
    agendaResumoTitulo: 'Resumo da avaliação',
    agendaBotaoConfirmar: 'Confirmar avaliação',
    agendaConfirmando: 'Confirmando...',
    finalTitulo: 'Avaliação agendada!',
    finalSubtitulo: 'Esperamos você no dia e horário abaixo.',
    finalAgradecimento: 'Obrigado pelo seu contato! Entraremos em contato em breve.',
    finalBotaoWhatsapp: 'Confirmar pelo WhatsApp',
    finalBotaoEncerrar: 'Encerrar atendimento',
    finalMensagemWhatsapp:
      'Olá! Sou {nome} e agendei minha avaliação na {empresa} para {data} às {hora}.',
    erroBotaoWhatsapp: 'Falar no WhatsApp',
  },
  perguntas: [
    {
      id: 'tratamento',
      titulo: 'Qual tratamento você procura?',
      opcoes: [
        { label: 'Implante dentário', valor: 'implante', pontos: 30 },
        { label: 'Lentes / Estética', valor: 'estetica', pontos: 25 },
        { label: 'Aparelho / Alinhadores', valor: 'ortodontia', pontos: 20 },
        { label: 'Limpeza / Rotina', valor: 'rotina', pontos: 10 },
      ],
    },
    {
      id: 'dor',
      titulo: 'Você sente dor ou desconforto hoje?',
      opcoes: [
        { label: 'Sim, preciso de atenção rápida', valor: 'sim', pontos: 25 },
        { label: 'Não, é preventivo/estético', valor: 'nao', pontos: 10 },
      ],
    },
  ],
  qualificacao: [
    { nome: 'quente', minPontos: 45, maxPontos: 999 },
    { nome: 'morno', minPontos: 25, maxPontos: 44 },
    { nome: 'frio', minPontos: 0, maxPontos: 24 },
  ],
  agenda: {
    calendarId: 'primary',
    duracaoMinutos: 40,
    intervaloMinutos: 10,
    diasAtendimento: [1, 2, 3, 4, 5, 6],
    horarioInicio: '08:30',
    horarioFim: '19:00',
    antecedenciaMinimaHoras: 3,
    diasAFrente: 10,
    feriados: [],
    fusoHorario: 'America/Sao_Paulo',
    tituloEvento: 'Avaliação Odonto Prime - {nome}',
  },
  integracoes: {
    appsScriptUrl: 'https://script.google.com/macros/s/SEU_SCRIPT_ID/exec',
    whatsappEmpresa: '5511999999999',
    webhookUrl: '',
  },
};
