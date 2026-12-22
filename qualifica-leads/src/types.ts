export interface CondicaoMostrar {
  perguntaId: string;
  valores: string[];
}

export interface OpcaoPergunta {
  label: string;
  valor: string;
  pontos: number;
}

export interface Pergunta {
  id: string;
  titulo: string;
  subtitulo?: string;
  opcoes: OpcaoPergunta[];
  mostrarSe?: CondicaoMostrar;
}

export interface FaixaQualificacao {
  nome: 'quente' | 'morno' | 'frio';
  minPontos: number;
  maxPontos: number;
}

export interface ConfigMarca {
  nome: string;
  logoTexto?: string;
  logoUrl?: string;
  corPrimaria: string;
  corPrimariaHover: string;
  corTextoBotaoPrimario: string;
  fundoDegradeInicio: string;
  fundoDegradeFim: string;
  fonte: string;
  tamanhoFonteOpcoes?: string;
}

export interface ConfigTextos {
  botaoVoltar: string;
  contatoTitulo: string;
  contatoSubtitulo: string;
  contatoLabelNome: string;
  contatoPlaceholderNome: string;
  contatoLabelWhatsapp: string;
  contatoPlaceholderWhatsapp: string;
  contatoBotaoContinuar: string;
  lgpdAviso: string;
  agendaTitulo: string;
  agendaSubtitulo: string;
  agendaCarregando: string;
  agendaErro: string;
  agendaSemVagas: string;
  agendaResumoTitulo: string;
  agendaBotaoConfirmar: string;
  agendaConfirmando: string;
  finalTitulo: string;
  finalSubtitulo: string;
  finalAgradecimento?: string;
  finalBotaoWhatsapp: string;
  finalBotaoEncerrar?: string;
  finalMensagemWhatsapp: string;
  erroBotaoWhatsapp: string;
}

export interface ConfigAgenda {
  calendarId: string;
  duracaoMinutos: number;
  intervaloMinutos: number;
  /** 0 = Domingo, 1 = Segunda, ..., 6 = Sábado */
  diasAtendimento: number[];
  horarioInicio: string;
  horarioFim: string;
  antecedenciaMinimaHoras: number;
  diasAFrente: number;
  /** Datas no formato YYYY-MM-DD */
  feriados: string[];
  fusoHorario: string;
  tituloEvento: string;
}

export interface ConfigIntegracoes {
  appsScriptUrl: string;
  whatsappEmpresa: string;
  webhookUrl?: string;
}

export interface AppConfig {
  marca: ConfigMarca;
  textos: ConfigTextos;
  perguntas: Pergunta[];
  qualificacao: FaixaQualificacao[];
  agenda: ConfigAgenda;
  integracoes: ConfigIntegracoes;
}

export type RespostasMap = Record<string, { label: string; valor: string; pontos: number }>;

export interface HorarioDisponivel {
  inicio: string; // ISO string
  fim: string;    // ISO string
  horaFormatada: string; // Ex: "09:00"
}

export interface DiaDisponivel {
  dataIso: string; // YYYY-MM-DD
  label: string;   // Ex: "Qua, 23/12"
  horarios: HorarioDisponivel[];
}
