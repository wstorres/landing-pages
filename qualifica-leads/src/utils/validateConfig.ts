import type { AppConfig } from '../types';

export function validateConfig(cfg: AppConfig): string[] {
  const errors: string[] = [];

  if (!cfg.marca?.nome?.trim()) {
    errors.push('marca.nome é obrigatório.');
  }
  if (!cfg.marca?.corPrimaria?.trim()) {
    errors.push('marca.corPrimaria é obrigatória.');
  }
  if (!Array.isArray(cfg.perguntas) || cfg.perguntas.length === 0) {
    errors.push('perguntas deve conter pelo menos 1 pergunta.');
  } else {
    const ids = new Set<string>();
    cfg.perguntas.forEach((p, idx) => {
      if (!p.id?.trim()) errors.push(`Pergunta #${idx + 1} está sem id.`);
      if (ids.has(p.id)) errors.push(`ID de pergunta duplicado: "${p.id}".`);
      ids.add(p.id);
      if (!p.titulo?.trim()) errors.push(`Pergunta "${p.id}" está sem título.`);
      if (!Array.isArray(p.opcoes) || p.opcoes.length === 0) {
        errors.push(`Pergunta "${p.id}" precisa ter pelo menos 1 opção.`);
      }
    });
  }

  if (!cfg.agenda?.duracaoMinutos || cfg.agenda.duracaoMinutos <= 0) {
    errors.push('agenda.duracaoMinutos deve ser maior que 0.');
  }
  if (!Array.isArray(cfg.agenda?.diasAtendimento) || cfg.agenda.diasAtendimento.length === 0) {
    errors.push('agenda.diasAtendimento deve ter pelo menos um dia da semana (0 a 6).');
  }
  if (!/^\d{2}:\d{2}$/.test(cfg.agenda?.horarioInicio || '')) {
    errors.push('agenda.horarioInicio deve estar no formato HH:MM.');
  }
  if (!/^\d{2}:\d{2}$/.test(cfg.agenda?.horarioFim || '')) {
    errors.push('agenda.horarioFim deve estar no formato HH:MM.');
  }
  if (!cfg.integracoes?.whatsappEmpresa?.replace(/\D/g, '')) {
    errors.push('integracoes.whatsappEmpresa deve conter apenas números com DDI e DDD.');
  }

  return errors;
}
