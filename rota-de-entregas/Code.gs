/**
 * Code.gs independente para o projeto Rota de Entregas.
 * Cole este código em um novo projeto Google Sheets:
 * Extensões > Apps Script > cole o código > Implantar > Nova implantação > App da Web.
 */

const ABA_ROTAS = 'Rotas';

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, servico: 'rota-de-entregas' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const dados = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (dados.acao !== 'salvar_rota') {
      return respostaJson({ ok: false, erro: 'Ação inválida.' });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(ABA_ROTAS);
    if (!sheet) {
      sheet = ss.insertSheet(ABA_ROTAS);
      sheet.appendRow(['Data/Hora', 'Distância Total (km)', 'Tempo Estimado', 'Sequência Otimizada']);
    }

    const sequenciaTexto = Array.isArray(dados.sequencia) ? dados.sequencia.join('\n') : '';
    sheet.appendRow([
      new Date(),
      dados.kmTotal || '',
      dados.tempoTotal || '',
      sequenciaTexto
    ]);

    return respostaJson({ ok: true });
  } catch (err) {
    return respostaJson({ ok: false, erro: err.message || 'Erro interno.' });
  }
}

function respostaJson(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
