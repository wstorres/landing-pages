const ABA = 'Analises';
const CAMPOS = ['nome','whats','email','tempo','terreno','zona','area','uso','origem','abandono','contestou','fora','outro','vizinhos','provas'];

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const out = d.acao === 'baixou' ? baixou(d.id) : analisar(d.r);
    return json(Object.assign({ok: true}, out));
  } catch (err) { console.error(err); return json({ok: false, erro: 'falha'}); }
}
function json(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function limpa(v) { v = String(v || '').slice(0, 200); return /^[=+\-@]/.test(v) ? "'" + v : v; }
function aba() {
  const ss = SpreadsheetApp.getActive();
  let s = ss.getSheetByName(ABA);
  if (!s) { s = ss.insertSheet(ABA); s.appendRow(['id','data'].concat(CAMPOS, ['resultado','modalidades','baixou','trello'])); }
  return s;
}

// Regras preliminares. Revisar com advogado.
function classificar(r) {
  const anos = {'Menos de 2 anos':0,'2 a 4 anos':2,'5 a 9 anos':5,'10 a 14 anos':10,'15 anos ou mais':15}[r.tempo];
  const moradia = r.uso === 'Moro' || r.uso === 'Moro e produzo';
  const urbano = r.zona === 'Área urbana', semOutro = r.outro === 'Não';
  const res = (status, texto, mods) => ({status: status, texto: texto, mods: mods || []});
  if (r.terreno === 'Público') return res('Sem indícios para usucapião', 'Imóvel público não pode ser adquirido por usucapião (Constituição, arts. 183 §3º e 191, parágrafo único).');
  if (r.origem === 'Aluguel ou empréstimo') return res('Sem indícios para usucapião', 'Quem está por aluguel ou empréstimo, em regra, não possui o imóvel como dono. Se isso mudou em algum momento, um advogado precisa avaliar.');
  const mods = [];
  if (r.origem === 'Separação' && r.abandono === 'Sim' && anos >= 2 && urbano && r.area === 'Até 250 m²' && moradia && semOutro) mods.push('Familiar (Código Civil, art. 1.240-A)');
  if (urbano && anos >= 5 && r.area === 'Até 250 m²' && moradia && semOutro) mods.push('Especial urbana (art. 1.240)');
  if (!urbano && anos >= 5 && r.area !== 'Mais de 50 hectares' && r.uso === 'Moro e produzo' && semOutro) mods.push('Especial rural (art. 1.239)');
  if (anos >= 10 && (r.origem === 'Compra com contrato ou recibo' || r.origem === 'Doação')) mods.push('Ordinária (art. 1.242), se houver justo título e boa-fé');
  if (anos >= 15 || (anos >= 10 && r.uso !== 'Outro')) mods.push('Extraordinária (art. 1.238)');
  const duvidas = [];
  if (r.terreno === 'Não sei') duvidas.push('confirmar se o terreno é particular');
  if (r.contestou !== 'Não') duvidas.push('avaliar possível contestação');
  if (r.fora === 'Sim') duvidas.push('verificar se a posse foi interrompida');
  if (r.origem === 'Separação') duvidas.push('analisar a situação da separação');
  if (duvidas.length) return res('Precisa de análise do advogado', 'Pontos a esclarecer: ' + duvidas.join('; ') + '.', mods);
  if (mods.length) return res('Há indícios', 'As respostas apontam possível enquadramento, que depende de provas e de análise jurídica.', mods);
  if (['Compra com contrato ou recibo','Herança','Doação'].indexOf(r.origem) >= 0) return res('Precisa de análise do advogado', 'O tempo de um possuidor anterior pode ser somado (art. 1.243) e há hipóteses com prazo menor (art. 1.242, parágrafo único).');
  return res('Ainda sem indícios para usucapião', 'Pelas respostas, os requisitos de tempo ou de uso ainda não aparecem. Vale guardar as provas desde já.');
}

function analisar(r) {
  if (!r || !r.nome || !r.whats || !r.tempo || !r.terreno) throw new Error('dados incompletos');
  const c = classificar(r), id = Utilities.getUuid();
  aba().appendRow([id, new Date()].concat(CAMPOS.map(k => limpa(r[k])), [c.status, c.mods.join('; '), 'Não', '']));
  return {id: id, pdf: pdf(r, c, id)};
}

// Explicação de cada modalidade, usada no PDF.
function explica(m) {
  if (m.indexOf('Familiar') === 0) return '2 anos de posse exclusiva após o ex abandonar o lar, imóvel urbano de até 250 m² que era do casal, para moradia e sem outro imóvel.';
  if (m.indexOf('Especial urbana') === 0) return '5 anos sem oposição, área urbana de até 250 m², usada para moradia, sem outro imóvel. Só pode ser reconhecida uma vez.';
  if (m.indexOf('Especial rural') === 0) return '5 anos sem oposição, área rural de até 50 hectares, produtiva pelo seu trabalho, com moradia e sem outro imóvel.';
  if (m.indexOf('Ordinária') === 0) return '10 anos de posse contínua e sem contestação, com documento de origem (justo título) e boa-fé.';
  return '15 anos sem interrupção nem oposição, ou 10 anos com moradia ou obras. Não exige documento de origem.';
}

// Única caixa do documento: "Por onde começar".
function caixa(cor, titulo, corpo) {
  return '<table width="100%" cellspacing="0" cellpadding="8" style="border-collapse:collapse;margin-top:7px">' +
    '<tr><td bgcolor="#cfe8d9" style="background-color:#cfe8d9;border:2px solid #1f7a4f;color:#0B2D4D"><div style="font-size:15px"><b>' + titulo.toUpperCase() + '</b></div>' + corpo.replace(/<p>/g, '<p style="font-size:13.5px;margin:1px 0">') + '</td></tr></table>';
}

function secao(titulo) {
  return '<h3 style="font-family:Arial;font-size:13px;color:#0B2D4D;border-bottom:1px solid #0B2D4D;margin:7px 0 2px">' + titulo + '</h3>';
}

// Fontes e espaçamento do documento.
function compacta(html) {
  return html.replace(/<p>/g, '<p style="font-size:11px;line-height:1.2;margin:1px 0">');
}

function orientacao(c) {
  if (c.status.indexOf('indícios para usucapião') >= 0) return caixa('#0B2D4D', 'Por onde começar',
    '<p>Hoje o usucapião não aparece como caminho no seu caso. Um advogado ou a Defensoria Pública pode confirmar e indicar outras saídas.</p><p>Se quiser, o Dossiê de Posse organiza e guarda suas provas, mas não muda os requisitos da lei.</p>');
  return caixa('#2E9E6B', 'Por onde começar: monte o seu Dossiê de Posse',
    '<p>1. Junte as provas que você já tem.<br>2. Monte o Dossiê de Posse, com linha do tempo, provas, declarações dos vizinhos e planta.<br>3. Leve o dossiê a um advogado, que confirma a modalidade e faz o pedido.</p><p><b>O dossiê é o primeiro passo:</b> deixa sua posse documentada e facilita o trabalho do advogado. Ele não garante o resultado. Fale com a Regulariza SP.</p>');
}

// Dados que saem no PDF. Preencha antes de publicar.
const EMPRESA = {
  nome: 'Mérito',
  subtitulo: 'Regularização e Auditoria de Imóveis',
  cnpj: '[CNPJ]',
  whats: '5511985653852', // apenas números para o link do WhatsApp
  whatsExibicao: '(11) 98565-3852', // telefone formatado para exibição no PDF
  email: '[e-mail]',
  site: '[site]',
  endereco: '[endereço]',
  logoUrl: '', // link público direto da imagem (PNG ou JPG)
};
const ROTULOS = {tempo:'Tempo no imóvel', terreno:'Terreno', zona:'Localização', area:'Tamanho', uso:'Uso', origem:'Como entrou', abandono:'Abandono do lar', contestou:'Houve contestação', fora:'Ficou fora', outro:'Tem outro imóvel', vizinhos:'Vizinhos confirmam', provas:'Provas'};

// Índice de preparo: mede requisitos e provas informados. NÃO é chance de ganhar.
function indice(r, c) {
  if (r.terreno === 'Público' || r.origem === 'Aluguel ou empréstimo') return 0;
  let n = {'Menos de 2 anos':0,'2 a 4 anos':5,'5 a 9 anos':20,'10 a 14 anos':25,'15 anos ou mais':30}[r.tempo] || 0;
  if (c.mods.length) n += 20;
  if (r.contestou === 'Não') n += 10;
  if (r.fora === 'Não') n += 5;
  if (r.terreno === 'Particular') n += 5;
  n += {'Sim, e assinariam uma declaração':10,'Talvez':5}[r.vizinhos] || 0;
  const provas = r.provas && r.provas !== 'Nenhuma' ? r.provas.split(', ').length : 0;
  n += Math.min(provas * 4, 20);
  return Math.min(n, c.mods.length ? 95 : 50);
}

function justifica(r) {
  const j = [];
  if (r.terreno === 'Público') j.push('Terreno público não admite usucapião (Constituição, arts. 183 §3º e 191).');
  if (r.terreno === 'Não sei') j.push('É preciso confirmar na matrícula se o terreno é particular.');
  j.push('Tempo informado: ' + r.tempo + '. A lei pede de 2 a 15 anos, conforme a modalidade (Código Civil, arts. 1.238 a 1.242).');
  j.push(r.contestou === 'Não' ? 'Sem contestação informada: a lei exige posse sem oposição.' : 'Possível contestação: a lei exige posse sem oposição, então o advogado precisa avaliar.');
  j.push(r.fora === 'Não' ? 'Posse contínua informada.' : 'Houve afastamento: é preciso verificar se a posse foi interrompida.');
  if (r.origem === 'Herança' || r.origem === 'Compra com contrato ou recibo' || r.origem === 'Doação') j.push('O tempo de quem possuía antes pode ser somado ao seu, se as posses forem contínuas e pacíficas (art. 1.243).');
  j.push(!r.provas || r.provas === 'Nenhuma' ? 'Você ainda não informou provas. Sem elas não há como demonstrar a posse.' : 'Provas informadas: ' + r.provas + '.');
  if (r.vizinhos !== 'Não') j.push('Vizinhos podem reforçar a comprovação, junto com a ata notarial.');
  return j;
}

function passos(c) {
  if (c.status.indexOf('indícios para usucapião') >= 0) return orientacao(c);
  return caixa('#2E9E6B', 'Por onde começar',
    '<p><b>1. Junte as provas:</b> IPTU, contas, contratos, fotos e notas.</p>' +
    '<p><b>2. Solicite o Dossiê de Posse</b>, feito pela ' + EMPRESA.nome + '.</p>' +
    '<p><b>3. Se desejar, acionamos o advogado</b> para avaliar e entrar com o pedido.</p>' +
    '<p><b>4. Planta, ata notarial e cartório ou Justiça</b>, conforme a orientação do advogado.</p>' +
    '<p>O dossiê organiza suas provas, mas não garante o resultado.</p>');
}

function rodape() {
  const link = 'https://wa.me/' + EMPRESA.whats + '?text=' + encodeURIComponent('Olá! Quero solicitar o Dossiê de Posse.');
  return secao('Contato') + '<p><b>' + EMPRESA.nome + '</b>, CNPJ ' + EMPRESA.cnpj + '<br>WhatsApp ' + EMPRESA.whats + ', e-mail ' + EMPRESA.email + '<br>' + EMPRESA.endereco +
    '<br><a href="' + link + '"><b>Solicitar o Dossiê de Posse pelo WhatsApp</b></a></p>';
}

// Outras leis que podem ajudar o possuidor.
function outrasLeis(r) {
  const linhas = [];
  if (r.terreno === 'Público' && r.zona === 'Área urbana') linhas.push('<b>Concessão de uso para moradia (MP 2.220/2001):</b> ' + (r.tempo === '15 anos ou mais' && r.area === 'Até 250 m²' && r.outro === 'Não' && r.uso.indexOf('Moro') === 0 ? 'há possibilidade, a confirmar (5 anos de posse completados até 22/12/2016).' : 'pelas respostas, não aparecem todos os requisitos.'));
  if (r.origem === 'Compra com contrato ou recibo') linhas.push('<b>Adjudicação compulsória (Lei 6.015/73, art. 216-B):</b> avaliar, se houver contrato quitado e o vendedor não passar a escritura.');
  if (r.zona === 'Área urbana') linhas.push('<b>REURB (Lei 13.465/2017):</b> avaliar, se o imóvel fizer parte de um núcleo informal.');
  return linhas;
}

// Logo no cabeçalho. Sem link válido, o espaço fica vazio.
function logo() {
  if (!EMPRESA.logoUrl) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 64 64">' +
      '<circle cx="32" cy="32" r="29" fill="#FFFFFF" stroke="#9C7A3C" stroke-width="2.5"/>' +
      '<circle cx="32" cy="32" r="24" fill="none" stroke="#0B2D4D" stroke-width="1.2"/>' +
      '<path d="M32 17L19 27V44H28V35H36V44H45V27L32 17Z" fill="none" stroke="#0B2D4D" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M27 30L31 34L38 26" fill="none" stroke="#9C7A3C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>';
  }
  try {
    const b = UrlFetchApp.fetch(EMPRESA.logoUrl).getBlob();
    return '<img height="48" src="data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes()) + '">';
  } catch (e) { console.error(e); return ''; }
}

function pdf(r, c, id) {
  const h = v => String(v || '-').slice(0, 200).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const s = {}; CAMPOS.forEach(k => { if (r[k]) s[k] = h(r[k]); });
  const data = d => Utilities.formatDate(d, 'America/Sao_Paulo', 'dd/MM/yyyy');
  const hoje = new Date(), validade = new Date(hoje.getTime() + 30 * 24 * 60 * 60 * 1000);
  const titulo = c.status === 'Há indícios' ? 'Há indícios de sucesso para usucapião' : c.status;
  const B = 'border:1px solid #222;';
  const tab = linhas => '<table width="100%" cellspacing="0" cellpadding="6" style="border-collapse:collapse">' + linhas + '</table>';
  const cel = (rot, val, larg) => '<td width="' + larg + '%" valign="top" style="' + B + '"><div style="font-size:9.5px">' + rot + '</div><div style="font-size:13px">' + val + '</div></td>';
  const corpo = (rot, val, fundo) => '<tr><td width="18%" valign="top" style="border:0;padding:8px 6px;font-size:11px"><b>' + rot + '</b></td><td width="82%" valign="top"' +
    (fundo ? ' bgcolor="' + fundo + '"' : '') + ' style="border:0;padding:8px 6px;line-height:1.3;' + (fundo ? 'background-color:' + fundo + ';' : '') + 'font-size:' + (fundo ? 14.5 : 13) + 'px">' + val + '</td></tr>';
  const moldura = linhas => tab('<tr><td style="' + B + '">' + tab(linhas) + '</td></tr>');
  const marca = (nome, chave) => (c.mods.some(m => m.indexOf(chave) === 0) ? '[X] ' : '[&nbsp;&nbsp;] ') + nome;
  const tipos = [['Especial urbana','Especial urbana'],['Especial rural','Especial rural'],['Familiar','Familiar'],['Ordinária','Ordinária'],['Extraordinária','Extraordinária']].map(t => marca(t[0], t[1]));
  const lista = v => v.map(x => '• ' + x).join('<br>');
  const passo = c.status.indexOf('indícios para usucapião') >= 0
    ? 'Hoje o usucapião não aparece como caminho. Consulte um advogado ou a Defensoria Pública. O Dossiê de Posse guarda suas provas, mas não muda os requisitos da lei.'
    : '<b>1.</b> Junte as provas: IPTU, contas, contratos, fotos e notas.<br><b>2.</b> Solicite o Dossiê de Posse, feito pela ' + EMPRESA.nome + '.<br><b>3.</b> Se desejar, acionamos o advogado para avaliar e entrar com o pedido.<br><b>4.</b> Planta, ata notarial e cartório ou Justiça, conforme o advogado.';
  const link = 'https://wa.me/' + EMPRESA.whats + '?text=' + encodeURIComponent('Olá! Quero solicitar o Dossiê de Posse.');
  const html = '<meta charset="utf-8"><style>@page{size:A4;margin:14mm 14mm 28mm 14mm}</style><body style="font-family:Arial;color:#111;margin:0">' +
    '<table width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border-bottom:1.5px solid #9C7A3C;margin-bottom:10px"><tr>' +
    '<td width="1%" valign="middle" style="border:0;padding:0 10px 8px 0;white-space:nowrap">' + logo() + '</td>' +
    '<td valign="middle" style="border:0;padding:0 0 8px 0">' +
    '<div style="font-size:16px;font-weight:bold;color:#0B2D4D">' + EMPRESA.nome.toUpperCase() + '</div>' +
    (EMPRESA.subtitulo ? '<div style="font-size:10px;color:#9C7A3C">' + EMPRESA.subtitulo + '</div>' : '') +
    '</td>' +
    '<td align="right" valign="middle" style="border:0;padding:0 0 8px 0">' +
    '<div style="font-size:9px;color:#64748B">Contato</div>' +
    '<div style="font-size:12px;font-weight:bold;color:#0B2D4D">' + EMPRESA.whatsExibicao + '</div>' +
    '</td></tr></table>' +
    '<div align="center" style="font-size:25px;margin:16px 0 14px"><b>ANÁLISE PRELIMINAR DE USUCAPIÃO</b></div>' +
    tab('<tr>' + cel('PROTOCOLO', h(String(id || '').slice(0, 8).toUpperCase()), 34) + cel('DATA DE EMISSÃO', data(hoje), 33) + cel('VÁLIDO ATÉ', data(validade), 33) + '</tr>') +
    tab('<tr>' + cel('SOLICITANTE', h(r.nome), 34) + cel('E-MAIL', h(r.email), 33) + cel('TELEFONE', h(r.whats), 33) + '</tr>') +
    tab('<tr>' + cel('RESULTADO', '<b style="font-size:18px">' + titulo + '</b><br><span style="font-size:17px">Índice de sucesso do caso: <b>' + indice(r, c) + '%</b></span><br><span style="font-size:9.5px">Indicador calculado pelas respostas. Não garante o resultado do processo.</span>', 67) + cel('CLASSIFICAÇÃO', tipos.join('<br>'), 33) + '</tr>') +
    moldura(corpo('FUNDAMENTO', c.texto + ' Código Civil (Lei 10.406/2002), arts. 1.238 a 1.244.') +
      corpo('ANÁLISE', lista(justifica(s))) +
      corpo('MODALIDADES E OUTRAS LEIS', lista(c.mods.map(m => '<b>Usucapião ' + m + ':</b> ' + explica(m)).concat(outrasLeis(r)))) +
      corpo('POR ONDE COMEÇAR', passo, '#cfe8d9') +
      corpo('DADOS DECLARADOS', CAMPOS.slice(3).filter(k => r[k]).map(k => ROTULOS[k] + ': ' + s[k]).join('; ') + '.')) +
    '<div style="position:fixed;bottom:0;left:0;right:0;border-top:1.5px solid #9C7A3C;padding:6px 0 4px 0;text-align:center;font-size:9.5px;color:#475569;background:#fff">' +
    '<div style="font-size:11px;font-weight:bold;color:#0B2D4D">' + EMPRESA.nome + (EMPRESA.subtitulo ? ' — ' + EMPRESA.subtitulo : '') + '</div>' +
    '<div style="margin-top:2px">' + ['CNPJ ' + EMPRESA.cnpj, EMPRESA.whatsExibicao, EMPRESA.email, EMPRESA.site, EMPRESA.endereco].filter(Boolean).join(' &middot; ') + '</div>' +
    '<div style="margin:6px 0 4px 0"><a href="' + link + '" style="color:#111111;font-size:10.5px;font-weight:bold;text-decoration:none">Clique aqui - Fale com nossos especialistas.</a></div>' +
    '<div style="margin-top:3px;font-size:8.5px;color:#64748B">Análise automática e preliminar, baseada apenas nas informações declaradas, sem conferência de documentos. Não é parecer jurídico.</div>' +
    '</div></body>';
  const blob = Utilities.newBlob(html, 'text/html', 'a.html').getAs('application/pdf');
  return Utilities.base64Encode(blob.getBytes());
}

function baixou(id) {
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const s = aba(), v = s.getDataRange().getValues(), cab = v[0];
    const n = v.findIndex(l => l[0] === id);
    if (n < 1) throw new Error('id não encontrado');
    s.getRange(n + 1, cab.indexOf('baixou') + 1).setValue('Sim');
    if (!v[n][cab.indexOf('trello')]) {
      const p = PropertiesService.getScriptProperties().getProperties();
      const g = k => v[n][cab.indexOf(k)];
      const resp = UrlFetchApp.fetch('https://api.trello.com/1/cards', {method: 'post', payload: {
        key: p.TRELLO_KEY, token: p.TRELLO_TOKEN, idList: p.TRELLO_LIST_ID,
        name: 'Baixou análise: ' + g('nome'),
        desc: 'WhatsApp: ' + g('whats') + '\nE-mail: ' + g('email') + '\nResultado: ' + g('resultado') + '\nModalidades: ' + g('modalidades') + '\nVizinhos: ' + g('vizinhos')
      }});
      s.getRange(n + 1, cab.indexOf('trello') + 1).setValue(JSON.parse(resp.getContentText()).shortUrl);
    }
    return {};
  } finally { lock.releaseLock(); }
}
