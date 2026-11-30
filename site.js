/* Ato Social · site oficial — interações e envio dos formulários */
(function () {
  'use strict';
  var CFG = window.ATO_CONFIG || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var inicio = Date.now();

  /* ---------- WhatsApp (mensagens prontas, sem dados pessoais na URL) ---------- */
  var MSG = {
    geral: 'Olá! Vim pelo site do Ato Social e gostaria de saber mais sobre a creche.',
    itens: 'Olá! Vim pelo site do Ato Social e quero doar itens. O que está faltando nesta semana?',
    doacao: 'Olá! Vim pelo site do Ato Social e tenho uma dúvida sobre doações.',
    visita: 'Olá! Vim pelo site do Ato Social e gostaria de agendar uma visita à creche.',
    voluntario: 'Olá! Vim pelo site do Ato Social e quero ser voluntário(a).',
    empresa: 'Olá! Vim pelo site do Ato Social e represento uma empresa que quer apoiar a creche.'
  };
  function linkWa(chave) { return 'https://wa.me/' + (CFG.whatsapp || '5561982563316') + '?text=' + encodeURIComponent(MSG[chave] || MSG.geral); }
  $$('[data-wa]').forEach(function (a) { a.href = linkWa(a.getAttribute('data-wa')); a.target = '_blank'; a.rel = 'noopener'; });

  /* ---------- menu do celular ---------- */
  var bg = $('#burger'), mn = $('#menu');
  function fechaMenu() { mn.classList.remove('aberto'); bg.classList.remove('x'); bg.setAttribute('aria-expanded', 'false'); }
  bg.addEventListener('click', function () { var ab = mn.classList.toggle('aberto'); bg.classList.toggle('x', ab); bg.setAttribute('aria-expanded', ab ? 'true' : 'false'); });
  $$('#menu a').forEach(function (a) { a.addEventListener('click', fechaMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { fechaMenu(); fechaLb(); } });

  /* ---------- link ativo no menu ---------- */
  var secs = $$('main section[id]');
  function ativo() { var y = window.scrollY + 120, id = ''; secs.forEach(function (s) { if (s.offsetTop <= y) id = s.id; }); $$('#menu a').forEach(function (a) { a.classList.toggle('ativo', a.getAttribute('href') === '#' + id); }); }
  window.addEventListener('scroll', ativo, { passive: true });

  /* ---------- aparecer ao rolar ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } }); }, { threshold: 0.1 });
    $$('.rv').forEach(function (el) { io.observe(el); });
  } else { $$('.rv').forEach(function (el) { el.classList.add('vis'); }); }

  /* ---------- um dia em atos ---------- */
  var ATOS = [['01', 'Chegar', 'Todo dia começa com alguém que recebe, com calma e com colo.', 'IDP-01129', 'Educadora segurando um bebê'],
    ['02', 'Brincar', 'Bola, carrinho, chão colorido: brincar é o primeiro jeito de aprender.', 'IDP-01154', 'Menino segurando uma bola'],
    ['03', 'Criar', 'Tinta azul, papel no chão e muita concentração.', 'IDP-01335', 'Mãos pintando com tinta azul'],
    ['04', 'Almoçar', 'Prato servido na mesa colorida: o cuidado também se come.', 'IDP-01405', 'Crianças à mesa do almoço'],
    ['05', 'Colo', 'Entre um ato e outro, tem sempre um abraço por perto.', 'IDP-01278', 'Educadora abraçando uma criança'],
    ['06', 'Até amanhã', 'E amanhã, tudo de novo. Cada ato depende de quem apoia a creche.', 'IDP-01409', 'Bebê sorrindo com os braços para cima']];
  var dl = $('#diaLinha');
  ATOS.forEach(function (a, i) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.innerHTML = '<i>' + a[0] + '</i>' + a[1]; b.addEventListener('click', function () { mostraAto(i); }); dl.appendChild(b); });
  function mostraAto(i) {
    var a = ATOS[i], img = $('#diaImg');
    $$('#diaLinha button').forEach(function (b, j) { b.setAttribute('aria-selected', j === i ? 'true' : 'false'); });
    img.classList.add('troca');
    setTimeout(function () { img.src = 'img/fotos/' + a[3] + '.jpg'; img.alt = a[4]; img.onload = function () { img.classList.remove('troca'); }; }, 220);
    $('#diaTag').innerHTML = '<i></i><b>Ato ' + a[0] + '</b> · ' + a[1].toLowerCase(); $('#diaTit').textContent = a[1]; $('#diaTxt').textContent = a[2];
  }
  mostraAto(0);

  /* ---------- galeria ---------- */
  var FOTOS = ['IDP-01206', 'IDP-01396', 'IDP-01310', 'IDP-01173', 'IDP-01363', 'IDP-01292', 'IDP-01340', 'IDP-01186', 'IDP-01412', 'IDP-01230', 'IDP-01251', 'IDP-01407'];
  var g = $('#gal'), lb = $('#lb'), li = $('#lbImg'), at = 0;
  FOTOS.forEach(function (f, i) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Ampliar foto ' + (i + 1)); b.innerHTML = '<img loading="lazy" src="img/fotos/' + f + '.jpg" alt="Rotina da creche">'; b.addEventListener('click', function () { abreLb(i); }); g.appendChild(b); });
  function abreLb(i) { at = (i + FOTOS.length) % FOTOS.length; li.src = 'img/fotos/' + FOTOS[at] + '.jpg'; lb.hidden = false; }
  function fechaLb() { lb.hidden = true; }
  $('#lbE').addEventListener('click', function () { abreLb(at - 1); }); $('#lbD').addEventListener('click', function () { abreLb(at + 1); });
  $('[data-fechar-lb]').addEventListener('click', fechaLb);
  lb.addEventListener('click', function (e) { if (e.target === lb) fechaLb(); });
  document.addEventListener('keydown', function (e) { if (!lb.hidden) { if (e.key === 'ArrowLeft') abreLb(at - 1); if (e.key === 'ArrowRight') abreLb(at + 1); } });

  /* ---------- PIX ---------- */
  if (CFG.pixFormatada) $('#pixChave').textContent = CFG.pixFormatada;
  $('#copiarPix').addEventListener('click', function () {
    var chave = CFG.pix || '50980453000108', aviso = $('#pixAviso');
    function ok() { aviso.textContent = 'Chave copiada! Agora é só colar no app do seu banco.'; }
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(chave).then(ok, manual); } else { manual(); }
    function manual() { var t = document.createElement('textarea'); t.value = chave; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); ok(); } catch (e) { aviso.textContent = 'Copie a chave: ' + chave; } t.remove(); }
  });

  /* ---------- formulários ---------- */
  var ERROS = {
    obrigatorio: 'Preencha os campos obrigatórios marcados com *.',
    whatsapp: 'Confira o número de WhatsApp (com DDD).',
    email: 'Confira o e-mail.',
    consentimento: 'Para enviar, é preciso concordar com a Política de Privacidade.',
    idade: 'O voluntariado é para pessoas com 18 anos ou mais.',
    limite: 'Recebemos muitas inscrições agora. Tente de novo em alguns minutos ou fale com a gente pelo WhatsApp.',
    servidor: 'Não conseguimos enviar agora. Tente de novo em instantes ou fale com a gente pelo WhatsApp.'
  };
  function mensagem(form, tipo, texto, comWa) {
    var m = $('.msg', form); m.className = 'msg ' + tipo;
    m.innerHTML = texto + (comWa ? ' <a href="' + linkWa(form.dataset.tipo) + '" target="_blank" rel="noopener">Abrir WhatsApp</a>' : '');
  }
  function coleta(form) {
    var d = { tipo: form.dataset.tipo, t: Date.now() - inicio };
    $$('input,textarea', form).forEach(function (el) {
      if (!el.name) return;
      if (el.type === 'checkbox') {
        if (el.name === 'consentimento' || el.name === 'maior18') d[el.name] = el.checked;
        else { d[el.name] = d[el.name] || []; if (el.checked) d[el.name].push(el.value); }
      } else d[el.name] = el.value.trim();
    });
    return d;
  }
  function valida(form, d) {
    var falta = null;
    $$('[required]', form).forEach(function (el) {
      var vazio = el.type === 'checkbox' ? !el.checked : !el.value.trim();
      el.classList.toggle('erro-campo', vazio && el.type !== 'checkbox');
      if (vazio && !falta) falta = el;
    });
    if (falta) { falta.focus(); var k = falta.name === 'consentimento' ? 'consentimento' : falta.name === 'maior18' ? 'idade' : 'obrigatorio'; return k; }
    var dig = (d.whatsapp || '').replace(/\D/g, '');
    if (dig.length < 10 || dig.length > 13) { $('[name=whatsapp]', form).classList.add('erro-campo'); $('[name=whatsapp]', form).focus(); return 'whatsapp'; }
    if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) { $('[name=email]', form).classList.add('erro-campo'); $('[name=email]', form).focus(); return 'email'; }
    return null;
  }
  $$('form[data-tipo]').forEach(function (form) {
    $$('input,textarea', form).forEach(function (el) { el.addEventListener('input', function () { el.classList.remove('erro-campo'); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = coleta(form), erro = valida(form, d);
      if (erro) { mensagem(form, 'erro', ERROS[erro]); return; }
      if (!CFG.endpointCadastros) { mensagem(form, 'erro', 'O cadastro on-line está sendo ativado. Enquanto isso, fale com a gente pelo WhatsApp.', true); return; }
      var bt = $('button[type=submit]', form), rotulo = bt.textContent;
      bt.disabled = true; bt.textContent = 'Enviando…'; mensagem(form, '', '');
      fetch(CFG.endpointCadastros, { method: 'POST', body: JSON.stringify(d) })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (res && res.ok) {
            form.reset(); form.classList.add('enviado');
            mensagem(form, 'ok', form.dataset.tipo === 'empresa' ? '<b>Cadastro recebido!</b> Obrigado pelo interesse em apoiar o Ato Social. A equipe vai entrar em contato.' : '<b>Inscrição recebida!</b> Obrigado por querer fazer parte. A equipe da creche vai entrar em contato pelo WhatsApp.');
            form.scrollIntoView({ behavior: 'smooth', block: 'center' });
          } else { mensagem(form, 'erro', ERROS[(res && res.erro)] || ERROS.servidor, true); }
        })
        .catch(function () { mensagem(form, 'erro', ERROS.servidor, true); })
        .then(function () { bt.disabled = false; bt.textContent = rotulo; });
    });
  });
})();
