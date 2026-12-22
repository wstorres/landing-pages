/**
 * ============================================================================
 * GOOGLE APPS SCRIPT - QUALIFICAÇÃO DE LEADS + GOOGLE AGENDA
 * ============================================================================
 * Cole este código no editor do Apps Script vinculado à sua Planilha Google.
 * Publique como "App da Web":
 * - Executar como: Eu (seu e-mail)
 * - Quem tem acesso: Qualquer pessoa
 */

var SHEET_NAME = 'Leads';

function doGet(e) {
  try {
    var action = (e && e.parameter && e.parameter.action) || '';
    if (action === 'get_slots') {
      var dias = getAvailableDays(e.parameter);
      return jsonResponse({ ok: true, dias: dias });
    }
    return jsonResponse({ ok: false, error: 'Ação inválida.' });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var body = JSON.parse(e.postData.contents);

    // Proteção anti-spam (honeypot) e validação básica no backend
    if (body.honeypot && String(body.honeypot).trim() !== '') {
      return jsonResponse({ ok: true });
    }
    if (!body.nome || String(body.nome).trim().length < 2) {
      return jsonResponse({ ok: false, error: 'Nome inválido.' });
    }
    var digits = String(body.whatsapp || '').replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 11) {
      return jsonResponse({ ok: false, error: 'WhatsApp inválido.' });
    }

    if (body.action === 'save_lead') {
      upsertLead(body, 'completo', '');
      sendWebhook(body, 'completo');
      return jsonResponse({ ok: true });
    }

    if (body.action === 'book_slot') {
      var ag = body.agenda;
      var cal = CalendarApp.getCalendarById(ag.calendarId || 'primary');
      if (!cal) {
        return jsonResponse({ ok: false, error: 'Agenda não encontrada.' });
      }

      var start = new Date(ag.inicioIso);
      var end = new Date(ag.fimIso);
      var conflicts = cal.getEvents(start, end);
      if (conflicts.length > 0) {
        return jsonResponse({ ok: false, conflict: true, error: 'Horário já ocupado.' });
      }

      var descLines = [
        'Nome: ' + body.nome,
        'WhatsApp: ' + body.whatsapp,
        'Classificação: ' + body.classificacao + ' (' + body.pontuacao + ' pts)',
        '',
        '--- Respostas ---',
      ];
      var respostas = body.respostas || {};
      Object.keys(respostas).forEach(function (k) {
        descLines.push(k + ': ' + respostas[k].label);
      });

      // Cria evento sem convidado por e-mail
      cal.createEvent(ag.tituloEvento, start, end, {
        description: descLines.join('\n'),
      });

      var dataHoraTexto = Utilities.formatDate(
        start,
        ag.fusoHorario || 'America/Sao_Paulo',
        'dd/MM/yyyy HH:mm'
      );
      upsertLead(body, 'agendado', dataHoraTexto);
      sendWebhook(body, 'agendado');

      return jsonResponse({ ok: true });
    }

    return jsonResponse({ ok: false, error: 'Ação desconhecida.' });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  } finally {
    lock.releaseLock();
  }
}

function getAvailableDays(params) {
  var calendarId = params.calendarId || 'primary';
  var duracao = Number(params.duracao || 30);
  var intervalo = Number(params.intervalo || 15);
  var diasAtendimento = (params.diasAtendimento || '1,2,3,4,5').split(',').map(Number);
  var inicioParts = (params.inicio || '09:00').split(':').map(Number);
  var fimParts = (params.fim || '18:00').split(':').map(Number);
  var antecedenciaHoras = Number(params.antecedencia || 2);
  var diasAFrente = Number(params.diasAFrente || 14);
  var feriados = (params.feriados || '').split(',').filter(Boolean);
  var fuso = params.fuso || 'America/Sao_Paulo';

  var cal = CalendarApp.getCalendarById(calendarId);
  if (!cal) throw new Error('Agenda não encontrada.');

  var agora = new Date();
  var limiteMinimo = new Date(agora.getTime() + antecedenciaHoras * 3600000);
  var diasSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  var resultado = [];

  for (var i = 0; i < diasAFrente; i++) {
    var diaBase = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + i);
    var diaSemanaNum = diaBase.getDay();
    if (diasAtendimento.indexOf(diaSemanaNum) === -1) continue;

    var dataIso = Utilities.formatDate(diaBase, fuso, 'yyyy-MM-dd');
    if (feriados.indexOf(dataIso) !== -1) continue;

    var inicioDia = new Date(diaBase.getFullYear(), diaBase.getMonth(), diaBase.getDate(), inicioParts[0], inicioParts[1], 0);
    var fimDia = new Date(diaBase.getFullYear(), diaBase.getMonth(), diaBase.getDate(), fimParts[0], fimParts[1], 0);

    var eventos = cal.getEvents(inicioDia, fimDia);
    var horarios = [];
    var cursor = inicioDia.getTime();
    var stepMs = (duracao + intervalo) * 60000;
    var duracaoMs = duracao * 60000;

    while (cursor + duracaoMs <= fimDia.getTime()) {
      var slotInicio = new Date(cursor);
      var slotFim = new Date(cursor + duracaoMs);

      if (slotInicio >= limiteMinimo) {
        var ocupado = eventos.some(function (ev) {
          return ev.getStartTime() < slotFim && ev.getEndTime() > slotInicio;
        });

        if (!ocupado) {
          horarios.push({
            inicio: slotInicio.toISOString(),
            fim: slotFim.toISOString(),
            horaFormatada: Utilities.formatDate(slotInicio, fuso, 'HH:mm'),
          });
        }
      }
      cursor += stepMs;
    }

    if (horarios.length > 0) {
      var label = diasSemana[diaSemanaNum] + ', ' + Utilities.formatDate(diaBase, fuso, 'dd/MM');
      resultado.push({
        dataIso: dataIso,
        label: label,
        horarios: horarios,
      });
    }
  }

  return resultado;
}

function upsertLead(body, status, dataAgendamento) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      'Lead ID',
      'Data/Hora',
      'Status',
      'Nome',
      'WhatsApp',
      'Pontuação',
      'Classificação',
      'Agendamento',
      'Respostas',
      'UTMs',
    ]);
  }

  var values = sheet.getDataRange().getValues();
  var rowIndex = -1;
  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === body.leadId) {
      rowIndex = i + 1;
      break;
    }
  }

  var rowData = [
    body.leadId,
    Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'dd/MM/yyyy HH:mm:ss'),
    status,
    body.nome,
    body.whatsapp,
    body.pontuacao,
    body.classificacao,
    dataAgendamento || '',
    JSON.stringify(body.respostas || {}),
    JSON.stringify(body.utms || {}),
  ];

  if (rowIndex > 0) {
    sheet.getRange(rowIndex, 1, 1, rowData.length).setValues([rowData]);
  } else {
    sheet.appendRow(rowData);
  }
}

function sendWebhook(body, status) {
  if (!body.webhookUrl) return;
  try {
    UrlFetchApp.fetch(body.webhookUrl, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify({
        leadId: body.leadId,
        status: status,
        nome: body.nome,
        whatsapp: body.whatsapp,
        pontuacao: body.pontuacao,
        classificacao: body.classificacao,
        respostas: body.respostas,
        utms: body.utms,
      }),
      muteHttpExceptions: true,
    });
  } catch (e) {
    // Ignora falha de webhook secundário
  }
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
