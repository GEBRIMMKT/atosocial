/**
 * ATO SOCIAL · recebe os cadastros do site e grava numa planilha PRIVADA do Google.
 *
 * Como funciona
 *  - O site envia cada inscrição para este script (doPost).
 *  - O script valida os dados, bloqueia spam e acrescenta uma linha na planilha.
 *  - Não existe nenhuma função que devolva os dados: ninguém consegue ler a planilha pelo site.
 *  - A planilha fica no Google Drive de quem instalou o script e só é vista por quem for convidado.
 *
 * Instalação (resumo — o passo a passo completo está em COMO CONFIGURAR E MANTER O SITE.md):
 *  1. Abra https://script.google.com → Novo projeto → cole este arquivo inteiro.
 *  2. Selecione a função "configurar" e clique em Executar (autorize com a conta da instituição).
 *  3. Implantar → Nova implantação → App da Web → Executar como: Eu · Quem pode acessar: Qualquer pessoa.
 *  4. Copie a URL que termina em /exec e cole em config.js no site.
 */

/* ---------------- ajustes ---------------- */
var CONFIG = {
  NOME_PLANILHA: 'Cadastros do site · Ato Social',
  // E-mails que recebem aviso de nova inscrição (opcional). Ex.: 'coordenacao@gmail.com, outra@gmail.com'
  // O aviso NÃO traz os dados pessoais, só o tipo de cadastro e o link da planilha.
  EMAILS_AVISO: '',
  LIMITE_POR_HORA: 60,          // máximo de inscrições aceitas por hora (proteção contra spam)
  VERSAO_TERMO: '2026-11-30'    // data da Política de Privacidade aceita pelo inscrito
};

/* ---------------- estrutura das abas ---------------- */
var ABAS = {
  voluntario: {
    nome: 'Voluntários',
    campos: [
      ['data', 'Data e hora', 0], ['nome', 'Nome', 120], ['whatsapp', 'WhatsApp', 30], ['email', 'E-mail', 120],
      ['cidade', 'Cidade / região', 80], ['disponibilidade', 'Disponibilidade', 200], ['ajuda', 'Como quer ajudar', 300],
      ['mensagem', 'Mensagem', 1500], ['maior18', 'Declarou ter 18 anos ou mais', 0], ['consentimento', 'Consentimento (LGPD)', 0],
      ['status', 'Status (uso interno)', 0], ['observacoes', 'Observações da equipe', 0]
    ],
    obrigatorios: ['nome', 'whatsapp']
  },
  empresa: {
    nome: 'Empresas parceiras',
    campos: [
      ['data', 'Data e hora', 0], ['empresa', 'Empresa', 150], ['cnpj', 'CNPJ', 30], ['responsavel', 'Responsável', 120],
      ['cargo', 'Cargo', 80], ['whatsapp', 'WhatsApp', 30], ['email', 'E-mail', 120], ['apoio', 'Tipo de apoio', 300],
      ['mensagem', 'Mensagem', 1500], ['consentimento', 'Consentimento (LGPD)', 0],
      ['status', 'Status (uso interno)', 0], ['observacoes', 'Observações da equipe', 0]
    ],
    obrigatorios: ['empresa', 'responsavel', 'whatsapp', 'email']
  }
};

/* ---------------- instalação ---------------- */
function configurar() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('PLANILHA_ID');
  var ss = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.create(CONFIG.NOME_PLANILHA);
  props.setProperty('PLANILHA_ID', ss.getId());
  Object.keys(ABAS).forEach(function (tipo) { prepararAba_(ss, ABAS[tipo]); });
  var padrao = ss.getSheetByName('Página1') || ss.getSheetByName('Sheet1');
  if (padrao && ss.getSheets().length > 1) ss.deleteSheet(padrao);
  Logger.log('Planilha pronta (privada): ' + ss.getUrl());
  return ss.getUrl();
}

function prepararAba_(ss, aba) {
  var sh = ss.getSheetByName(aba.nome) || ss.insertSheet(aba.nome);
  var cab = aba.campos.map(function (c) { return c[1]; });
  sh.getRange(1, 1, 1, cab.length).setValues([cab]).setFontWeight('bold').setBackground('#FCEFC7').setFontColor('#2D2A6E');
  sh.setFrozenRows(1);
  sh.getRange(2, 1, sh.getMaxRows() - 1, cab.length).setNumberFormat('@'); // tudo como texto (telefones, CNPJ)
  sh.setColumnWidths(1, cab.length, 170);
  var colStatus = cab.indexOf('Status (uso interno)') + 1;
  var regra = SpreadsheetApp.newDataValidation().requireValueInList(['Novo', 'Em contato', 'Confirmado', 'Não seguiu', 'Excluir dados'], true).build();
  sh.getRange(2, colStatus, sh.getMaxRows() - 1, 1).setDataValidation(regra);
  return sh;
}

/* ---------------- recebimento ---------------- */
function doGet() {
  return json_({ ok: true, servico: 'Ato Social · cadastros' }); // não devolve nenhum dado
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var aba = ABAS[d.tipo];
    if (!aba) return json_({ ok: false, erro: 'tipo' });

    // armadilhas para robôs: campo escondido preenchido ou envio rápido demais
    if (d.site_url || (d.t && Number(d.t) < 2500)) return json_({ ok: true });

    // campos obrigatórios e consentimento
    for (var i = 0; i < aba.obrigatorios.length; i++) {
      if (!limpa_(d[aba.obrigatorios[i]], 200)) return json_({ ok: false, erro: 'obrigatorio', campo: aba.obrigatorios[i] });
    }
    if (d.consentimento !== true) return json_({ ok: false, erro: 'consentimento' });
    if (d.tipo === 'voluntario' && d.maior18 !== true) return json_({ ok: false, erro: 'idade' });
    var tel = String(d.whatsapp || '').replace(/\D/g, '');
    if (tel.length < 10 || tel.length > 13) return json_({ ok: false, erro: 'whatsapp' });
    if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(d.email))) return json_({ ok: false, erro: 'email' });

    // limite por hora e inscrição repetida
    var cache = CacheService.getScriptCache();
    var chaveHora = 'h_' + Math.floor(Date.now() / 3600000);
    var n = Number(cache.get(chaveHora) || 0);
    if (n >= CONFIG.LIMITE_POR_HORA) return json_({ ok: false, erro: 'limite' });
    var chaveRep = 'r_' + d.tipo + '_' + tel;
    if (cache.get(chaveRep)) return json_({ ok: true, repetido: true });

    lock.waitLock(10000);
    var sh = planilha_().getSheetByName(aba.nome) || prepararAba_(planilha_(), aba);
    var agora = Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'dd/MM/yyyy HH:mm');
    var linha = aba.campos.map(function (c) {
      var k = c[0];
      if (k === 'data') return agora;
      if (k === 'status') return 'Novo';
      if (k === 'observacoes') return '';
      if (k === 'consentimento') return 'Sim · termo ' + CONFIG.VERSAO_TERMO;
      if (k === 'maior18') return d.maior18 === true ? 'Sim' : '';
      var v = d[k];
      if (Array.isArray(v)) v = v.join(', ');
      return protege_(limpa_(v, c[2] || 200));
    });
    sh.getRange(sh.getLastRow() + 1, 1, 1, linha.length).setNumberFormat('@').setValues([linha]);
    cache.put(chaveHora, String(n + 1), 3700);
    cache.put(chaveRep, '1', 900);
    avisa_(d.tipo);
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, erro: 'servidor' });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/* ---------------- utilitários ---------------- */
function planilha_() {
  var id = PropertiesService.getScriptProperties().getProperty('PLANILHA_ID');
  if (!id) throw new Error('Execute a função configurar() antes de publicar.');
  return SpreadsheetApp.openById(id);
}
function limpa_(v, max) {
  if (v === undefined || v === null) return '';
  return String(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max || 200);
}
function protege_(v) { // evita que textos virem fórmulas na planilha
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}
function avisa_(tipo) {
  if (!CONFIG.EMAILS_AVISO) return;
  try {
    var rotulo = tipo === 'empresa' ? 'empresa parceira' : 'voluntário(a)';
    MailApp.sendEmail(CONFIG.EMAILS_AVISO, 'Novo cadastro de ' + rotulo + ' no site',
      'Chegou um novo cadastro de ' + rotulo + ' pelo site do Ato Social.\n\nVeja na planilha (acesso restrito): ' + planilha_().getUrl());
  } catch (x) { console.error(x); }
}
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
