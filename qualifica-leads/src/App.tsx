import { useEffect, useMemo, useState } from 'react';
import { config } from './config';
import type { DiaDisponivel, HorarioDisponivel, Pergunta, RespostasMap } from './types';
import { validateConfig } from './utils/validateConfig';
import { buildWhatsappUrl, formatPhoneMask, getUtmParams } from './utils/formatters';
import { fetchAvailableDays, postToAppsScript } from './services/api';

type Etapa = 'perguntas' | 'contato' | 'agenda' | 'final';

export function App() {
  const configErrors = useMemo(() => validateConfig(config), []);

  const [etapa, setEtapa] = useState<Etapa>('perguntas');
  const [perguntaIndex, setPerguntaIndex] = useState(0);
  const [respostas, setRespostas] = useState<RespostasMap>({});

  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [contatoErro, setContatoErro] = useState('');

  const [leadId] = useState(() => `lead_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`);
  const utms = useMemo(() => getUtmParams(), []);

  const [dias, setDias] = useState<DiaDisponivel[]>([]);
  const [diaSelecionado, setDiaSelecionado] = useState<DiaDisponivel | null>(null);
  const [horarioSelecionado, setHorarioSelecionado] = useState<HorarioDisponivel | null>(null);
  const [carregandoAgenda, setCarregandoAgenda] = useState(false);
  const [agendaErro, setAgendaErro] = useState('');
  const [confirmando, setConfirmando] = useState(false);

  // Aplica tokens da marca dinamicamente no CSS
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--brand-primary', config.marca.corPrimaria);
    root.style.setProperty('--brand-primary-hover', config.marca.corPrimariaHover);
    root.style.setProperty('--brand-primary-text', config.marca.corTextoBotaoPrimario);
    root.style.setProperty('--bg-gradient-start', config.marca.fundoDegradeInicio);
    root.style.setProperty('--bg-gradient-end', config.marca.fundoDegradeFim);
    root.style.setProperty('--font-family-base', config.marca.fonte);
    root.style.setProperty('--option-font-size', config.marca.tamanhoFonteOpcoes || '0.9375rem');
    document.title = config.marca.nome;
  }, []);

  const perguntasVisiveis: Pergunta[] = useMemo(() => {
    return config.perguntas.filter((p) => {
      if (!p.mostrarSe) return true;
      const resp = respostas[p.mostrarSe.perguntaId];
      return resp ? p.mostrarSe.valores.includes(resp.valor) : false;
    });
  }, [respostas]);

  const pontuacaoTotal = useMemo(() => {
    return Object.values(respostas).reduce((acc, item) => acc + item.pontos, 0);
  }, [respostas]);

  const classificacao = useMemo(() => {
    const faixa = config.qualificacao.find(
      (f) => pontuacaoTotal >= f.minPontos && pontuacaoTotal <= f.maxPontos
    );
    return faixa ? faixa.nome : 'frio';
  }, [pontuacaoTotal]);

  const totalPassos = perguntasVisiveis.length + 2; // perguntas + contato + agenda
  const passoAtual =
    etapa === 'perguntas'
      ? perguntaIndex + 1
      : etapa === 'contato'
        ? perguntasVisiveis.length + 1
        : etapa === 'agenda'
          ? perguntasVisiveis.length + 2
          : totalPassos;
  const progressoPercent = Math.min(100, Math.round((passoAtual / totalPassos) * 100));

  if (configErrors.length > 0) {
    return (
      <main className="main-container">
        <div className="error-box">
          <strong>Erro de configuração em src/config.ts:</strong>
          <ul style={{ marginTop: '0.5rem', paddingLeft: '1.25rem' }}>
            {configErrors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        </div>
      </main>
    );
  }

  const perguntaAtual = perguntasVisiveis[perguntaIndex];

  function handleSelectOption(pergunta: Pergunta, valor: string, label: string, pontos: number) {
    const novasRespostas = {
      ...respostas,
      [pergunta.id]: { valor, label, pontos },
    };
    setRespostas(novasRespostas);

    // Recalcula visíveis com a nova resposta
    const proximasVisiveis = config.perguntas.filter((p) => {
      if (!p.mostrarSe) return true;
      const resp = novasRespostas[p.mostrarSe.perguntaId];
      return resp ? p.mostrarSe.valores.includes(resp.valor) : false;
    });

    if (perguntaIndex + 1 < proximasVisiveis.length) {
      setPerguntaIndex(perguntaIndex + 1);
    } else {
      setEtapa('contato');
    }
  }

  function handleVoltar() {
    if (etapa === 'contato') {
      setEtapa('perguntas');
      setPerguntaIndex(Math.max(0, perguntasVisiveis.length - 1));
    } else if (etapa === 'agenda') {
      setEtapa('contato');
    } else if (etapa === 'perguntas' && perguntaIndex > 0) {
      setPerguntaIndex(perguntaIndex - 1);
    }
  }

  async function carregarAgenda() {
    setCarregandoAgenda(true);
    setAgendaErro('');
    setDiaSelecionado(null);
    setHorarioSelecionado(null);
    try {
      const listaDias = await fetchAvailableDays();
      setDias(listaDias);
      if (listaDias.length > 0) {
        setDiaSelecionado(listaDias[0]);
      }
    } catch {
      setAgendaErro(config.textos.agendaErro);
    } finally {
      setCarregandoAgenda(false);
    }
  }

  async function handleContatoSubmit(e: React.FormEvent) {
    e.preventDefault();
    setContatoErro('');

    if (honeypot.trim() !== '') {
      return; // Bloqueio silencioso de spam
    }

    const digits = whatsapp.replace(/\D/g, '');
    if (nome.trim().length < 2) {
      setContatoErro('Por favor, informe seu nome.');
      return;
    }
    if (digits.length < 10 || digits.length > 11) {
      setContatoErro('Informe um WhatsApp válido com DDD.');
      return;
    }

    // Salva o lead em segundo plano e avança para a agenda
    postToAppsScript({
      action: 'save_lead',
      leadId,
      nome: nome.trim(),
      whatsapp: digits,
      honeypot,
      respostas,
      pontuacao: pontuacaoTotal,
      classificacao,
      utms,
      webhookUrl: config.integracoes.webhookUrl,
    }).catch(() => {
      // Não bloqueia o usuário se o registro inicial falhar
    });

    setEtapa('agenda');
    await carregarAgenda();
  }

  async function handleConfirmarAgendamento() {
    if (!diaSelecionado || !horarioSelecionado) return;
    setConfirmando(true);
    setAgendaErro('');

    try {
      const tituloEvento = config.agenda.tituloEvento.replace('{nome}', nome.trim());
      const res = await postToAppsScript({
        action: 'book_slot',
        leadId,
        nome: nome.trim(),
        whatsapp: whatsapp.replace(/\D/g, ''),
        honeypot,
        respostas,
        pontuacao: pontuacaoTotal,
        classificacao,
        utms,
        agenda: {
          calendarId: config.agenda.calendarId,
          inicioIso: horarioSelecionado.inicio,
          fimIso: horarioSelecionado.fim,
          tituloEvento,
          fusoHorario: config.agenda.fusoHorario,
        },
        webhookUrl: config.integracoes.webhookUrl,
      });

      if (!res.ok) {
        if (res.conflict) {
          setAgendaErro('Esse horário acabou de ser reservado. Por favor, escolha outro.');
          await carregarAgenda();
          return;
        }
        throw new Error(res.error || 'Erro ao confirmar.');
      }

      setEtapa('final');
    } catch {
      setAgendaErro(config.textos.agendaErro);
    } finally {
      setConfirmando(false);
    }
  }

  const whatsappFallbackUrl = buildWhatsappUrl(
    config.integracoes.whatsappEmpresa,
    `Olá! Me chamo ${nome || 'visitante'} e gostaria de agendar um atendimento na ${config.marca.nome}.`
  );

  const mensagemFinal = config.textos.finalMensagemWhatsapp
    .replace('{nome}', nome.trim())
    .replace('{data}', diaSelecionado?.label || '')
    .replace('{hora}', horarioSelecionado?.horaFormatada || '')
    .replace('{empresa}', config.marca.nome);

  const whatsappFinalUrl = buildWhatsappUrl(config.integracoes.whatsappEmpresa, mensagemFinal);

  return (
    <div className="app-shell">
      <div className="progress-track" role="progressbar" aria-valuenow={progressoPercent} aria-valuemin={0} aria-valuemax={100}>
        <div className="progress-fill" style={{ width: `${progressoPercent}%` }} />
      </div>

      <header className="top-header">
        {config.marca.logoUrl ? (
          <img src={config.marca.logoUrl} alt={config.marca.nome} className="brand-logo-img" />
        ) : (
          <span className="brand-logo">{config.marca.logoTexto || config.marca.nome}</span>
        )}
      </header>

      <main className="main-container">
        {etapa === 'perguntas' && perguntaAtual && (
          <section className="step-card" key={perguntaAtual.id}>
            {perguntaIndex > 0 && (
              <button type="button" className="back-link" onClick={handleVoltar}>
                {config.textos.botaoVoltar}
              </button>
            )}
            <h1 className="step-title">{perguntaAtual.titulo}</h1>
            {perguntaAtual.subtitulo && <p className="step-subtitle">{perguntaAtual.subtitulo}</p>}

            <div className="options-list">
              {perguntaAtual.opcoes.map((op) => {
                const selecionada = respostas[perguntaAtual.id]?.valor === op.valor;
                return (
                  <button
                    key={op.valor}
                    type="button"
                    className={`option-btn ${selecionada ? 'selected' : ''}`}
                    onClick={() => handleSelectOption(perguntaAtual, op.valor, op.label, op.pontos)}
                  >
                    <span>{op.label}</span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {etapa === 'contato' && (
          <section className="step-card">
            <button type="button" className="back-link" onClick={handleVoltar}>
              {config.textos.botaoVoltar}
            </button>
            <h1 className="step-title">{config.textos.contatoTitulo}</h1>
            <p className="step-subtitle">{config.textos.contatoSubtitulo}</p>

            {contatoErro && <div className="error-box">{contatoErro}</div>}

            <form onSubmit={handleContatoSubmit} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="lead-nome">
                  {config.textos.contatoLabelNome}
                </label>
                <input
                  id="lead-nome"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="form-input"
                  placeholder={config.textos.contatoPlaceholderNome}
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="lead-whatsapp">
                  {config.textos.contatoLabelWhatsapp}
                </label>
                <input
                  id="lead-whatsapp"
                  name="tel"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  required
                  className="form-input"
                  placeholder={config.textos.contatoPlaceholderWhatsapp}
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(formatPhoneMask(e.target.value))}
                />
              </div>

              {/* Campo honeypot invisível para proteção contra spam */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="hp-field"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />

              <p className="lgpd-note">{config.textos.lgpdAviso}</p>

              <button type="submit" className="primary-btn">
                {config.textos.contatoBotaoContinuar}
              </button>
            </form>
          </section>
        )}

        {etapa === 'agenda' && (
          <section className="step-card">
            <button type="button" className="back-link" onClick={handleVoltar}>
              {config.textos.botaoVoltar}
            </button>
            <h1 className="step-title">{config.textos.agendaTitulo}</h1>
            <p className="step-subtitle">{config.textos.agendaSubtitulo}</p>

            {carregandoAgenda && <div className="loading-box">{config.textos.agendaCarregando}</div>}

            {!carregandoAgenda && agendaErro && (
              <div>
                <div className="error-box">{agendaErro}</div>
                <a href={whatsappFallbackUrl} target="_blank" rel="noopener noreferrer" className="whatsapp-btn">
                  {config.textos.erroBotaoWhatsapp}
                </a>
              </div>
            )}

            {!carregandoAgenda && !agendaErro && dias.length === 0 && (
              <div>
                <div className="error-box">{config.textos.agendaSemVagas}</div>
                <a href={whatsappFallbackUrl} target="_blank" rel="noopener noreferrer" className="whatsapp-btn">
                  {config.textos.erroBotaoWhatsapp}
                </a>
              </div>
            )}

            {!carregandoAgenda && dias.length > 0 && (
              <>
                <div className="days-grid" role="group" aria-label="Dias disponíveis">
                  {dias.map((dia) => (
                    <button
                      key={dia.dataIso}
                      type="button"
                      className={`day-btn ${diaSelecionado?.dataIso === dia.dataIso ? 'active' : ''}`}
                      onClick={() => {
                        setDiaSelecionado(dia);
                        setHorarioSelecionado(null);
                      }}
                    >
                      {dia.label}
                    </button>
                  ))}
                </div>

                {diaSelecionado && (
                  <div className="slots-grid" role="group" aria-label="Horários disponíveis">
                    {diaSelecionado.horarios.map((slot) => (
                      <button
                        key={slot.inicio}
                        type="button"
                        className={`slot-btn ${horarioSelecionado?.inicio === slot.inicio ? 'active' : ''}`}
                        onClick={() => setHorarioSelecionado(slot)}
                      >
                        {slot.horaFormatada}
                      </button>
                    ))}
                  </div>
                )}

                {diaSelecionado && horarioSelecionado && (
                  <div className="summary-box">
                    <div className="summary-title">{config.textos.agendaResumoTitulo}</div>
                    <div className="summary-value">
                      {diaSelecionado.label} às {horarioSelecionado.horaFormatada} ({config.agenda.duracaoMinutos} min)
                    </div>
                  </div>
                )}

                {diaSelecionado && horarioSelecionado && (
                  <button
                    type="button"
                    className="primary-btn"
                    disabled={confirmando}
                    onClick={handleConfirmarAgendamento}
                  >
                    {confirmando ? config.textos.agendaConfirmando : config.textos.agendaBotaoConfirmar}
                  </button>
                )}
              </>
            )}
          </section>
        )}

        {etapa === 'final' && (
          <section className="step-card">
            <h1 className="step-title">{config.textos.finalTitulo}</h1>
            <p className="step-subtitle">{config.textos.finalSubtitulo}</p>

            <div className="summary-box">
              <div className="summary-title">{config.textos.agendaResumoTitulo}</div>
              <div className="summary-value">
                {diaSelecionado?.label} às {horarioSelecionado?.horaFormatada}
              </div>
            </div>

            {config.textos.finalAgradecimento && (
              <p className="thank-you-note">{config.textos.finalAgradecimento}</p>
            )}

            <a href={whatsappFinalUrl} target="_blank" rel="noopener noreferrer" className="whatsapp-btn">
              {config.textos.finalBotaoWhatsapp}
            </a>

            <button
              type="button"
              className="secondary-btn"
              onClick={() => window.close()}
            >
              {config.textos.finalBotaoEncerrar || 'Encerrar atendimento'}
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
