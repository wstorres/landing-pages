// Script do PAINEL (somente leitura). Use um projeto NOVO, separado do script dos leads.
var SENHA = '123';
var AGENDAS = ['A1-Regularização', 'Nome da Agenda 2', 'Nome da Agenda 3']; // adicione outras agendas suas (ou compartilhadas de outra conta Google), pelo nome

function doPost(e) {
  try {
    var p = JSON.parse(e.postData.contents);
    if (SENHA === 'troque-por-uma-senha-longa') throw new Error('Defina a senha no script');
    if (p.senha !== SENHA) throw new Error('Senha incorreta');

    var nomeAgenda = AGENDAS.indexOf(p.agenda) >= 0 ? p.agenda : AGENDAS[0];
    var cal = CalendarApp.getCalendarsByName(nomeAgenda)[0];
    if (!cal) throw new Error('Agenda não encontrada');

    var de = new Date(p.de), ate = new Date(p.ate);
    if (!(ate > de) || ate - de > 45 * 86400000) throw new Error('Período inválido');

    var eventos = cal.getEvents(de, ate).map(function (ev) {
      return {
        ini: ev.getStartTime().toISOString(),
        fim: ev.getEndTime().toISOString(),
        nome: abreviar(ev.getTitle())
      };
    });
    return json({ ok: true, agendas: AGENDAS, eventos: eventos });
  } catch (err) {
    return json({ ok: false, erro: err.message });
  }
}

// A tela fica visível no escritório: mostra só o primeiro nome e a inicial do sobrenome
function abreviar(titulo) {
  var partes = titulo.split(' - ');
  if (partes.length < 2) return 'Ocupado';
  var n = partes[partes.length - 1].trim().split(/\s+/);
  return n[0] + (n.length > 1 ? ' ' + n[n.length - 1].charAt(0) + '.' : '');
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
