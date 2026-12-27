'use strict';
/* ================= CENTRAL DE ESTUDOS =================
   Resumo, flashcards e questões por assunto. O conteúdo fica em arquivos próprios (central/<id>.js), carregados só ao abrir.
   Usa as funções do index.html (S, save, render, esc, toast…) e guarda o progresso em S.central[<id do assunto>]:
     q: { idQuestao: { ok, n, e, t, d: dificuldade, g: { pegadinha: vezes } } }   c: { idCard: { i (intervalo em dias), d (próxima revisão), n, t, m: 1 = criado pela pessoa, x: 1 = removido } }   j: { idJogo: { ok (de primeira), n, t } } */
const CENTRAL_DB = {};
const CE = { mat: '', nv: null, nvFim: null, nvErro: '', sub: [], top: '', aba: 'resumo', erro: '', ses: null, jg: null, rl: null, filtro: 'todas' };
const CE_BANCAS = ['Cebraspe', 'FGV', 'FCC'];
const CE_LOTE_Q = 10, CE_LOTE_C = 20, CE_TETO_MS = 5 * 60000; /* pausa longa numa questão não vira hora de estudo */

function centralAdd(o) { CENTRAL_DB[o.id] = o; }
function ceMeta(id) { for (const m of CENTRAL_INDICE) { const t = m.topicos.find(x => x.id === id); if (t) return Object.assign({ materia: m.nome }, t); } return null; }
function ceProg(id) { const b = S.central || (S.central = {}); const p = b[id] || (b[id] = {}); if (!p.q) p.q = {}; if (!p.c) p.c = {}; if (!p.j) p.j = {}; return p; }
/* flashcards só existem quando a pessoa cria (botão na questão). Ficam de fora os removidos e os que uma versão antiga criava sozinha ao errar */
function ceVer(id) { const p = (S.central || {})[id] || {}, c = {}; Object.keys(p.c || {}).forEach(k => { const v = p.c[k]; if (!v.x && (v.m || v.n)) c[k] = v; }); return { q: p.q || {}, c, j: p.j || {} }; }

/* ----- banca: manual ou a do Pós-edital ----- */
function ceBancaNorm(s) { s = semAcento(s); return /cebraspe|cespe/.test(s) ? 'Cebraspe' : /\bfgv\b|getulio/.test(s) ? 'FGV' : /\bfcc\b|carlos chagas/.test(s) ? 'FCC' : /vunesp/.test(s) ? 'Vunesp' : ''; }
function ceEditalOn() { return S.fase === 'pos' || !!S.pos.preparando; }
function ceCfg() { return ((S.central || {}).cfg || {}).banca || 'auto'; }
function ceBanca() { const c = ceCfg(); if (c !== 'auto') return c; return (ceEditalOn() && S.pos.edital.banca) || 'todas'; }
function ceSetBanca(v) { if (!S.central) S.central = {}; S.central.cfg = { banca: v }; CE.ses = null; save(); render(); }
/* questões da banca; se ela ainda não tem questões, usa as de mesmo formato da prova */
function ceQuestoes(db) {
  const b = ceBanca(); if (b === 'todas') return { l: db.questoes, aviso: '' };
  const l = db.questoes.filter(q => q.b === b); if (l.length) return { l, aviso: '' };
  const tipo = S.pos.edital.tipoProva === 'CE' ? 'CE' : 'ME';
  return { l: db.questoes.filter(q => q.tipo === tipo), aviso: `Ainda não há questões no estilo ${b === 'Outra' ? 'da sua banca' : b}. Mostrando as de ${tipo === 'CE' ? 'Certo/Errado' : 'múltipla escolha'}, o formato da sua prova.` };
}
/* questões da banca, já recortadas pelos subtópicos escolhidos (nenhum escolhido = todos) */
function ceLista(db) { const x = ceQuestoes(db); return CE.sub.length ? { l: x.l.filter(q => CE.sub.includes(q.s)), aviso: x.aviso } : x; }
function ceSub(k) { CE.sub = !k ? [] : CE.sub.includes(k) ? CE.sub.filter(x => x !== k) : CE.sub.concat(k); simRenderKeepScroll(); }
function ceVencidos(id) { const h = todayISO(), c = ceVer(id).c; return Object.keys(c).filter(k => c[k].d <= h).length; }
function ceHoje() { let n = 0; CENTRAL_INDICE.forEach(m => m.topicos.forEach(t => { n += ceVencidos(t.id); })); return n; }

/* ----- pegadinhas: como o item errado foi montado. Na questão, pg = uma letra (item errado de Certo/Errado) ou uma letra por alternativa ('-' = correta) ----- */
const CE_PEG = {
  t: ['Trocou um termo', 'Uma expressão da lei virou outra parecida.'],
  i: ['Inverteu a regra', 'O item diz o contrário da lei ou da jurisprudência.'],
  c: ['Confundiu institutos', 'Usou a regra ou a finalidade de outro instituto.'],
  x: ['Errou o alcance', 'Ampliou ou restringiu a regra além do que ela diz.'],
  r: ['Criou regra que não existe', 'Acrescentou um requisito que a norma não traz.'],
  k: ['Usou a conta errada', 'O resultado vem de uma fórmula ou de uma etapa trocada.'],
  m: ['Misturou verdade com erro', 'Uma parte é verdadeira, mas a conclusão não.']
};
function cePeg(q, resp) { return !q.pg ? '' : q.tipo === 'CE' ? q.pg : resp === q.gab ? '' : q.pg[resp]; }
/* em quais pegadinhas a pessoa já caiu, somando todas as tentativas */
function cePegTot(id) { const t = {}; Object.values(ceVer(id).q).forEach(a => Object.entries(a.g || {}).forEach(([k, n]) => { if (CE_PEG[k]) t[k] = (t[k] || 0) + n; })); return Object.entries(t).sort((a, b) => b[1] - a[1]); }
/* ----- fonte oficial: texto literal entre aspas; resumo nosso, sem aspas ----- */
function ceFonte(db, k) { const f = db.fonte[k]; return `<div class="ce-ft"><p>${f.p ? f.t : `“${f.t}”`}</p><small>${f.p ? 'Resumo nosso · ' : ''}<a href="${esc(f.u)}" target="_blank" rel="noopener">${esc(f.r)} ↗</a></small></div>`; }
function ceFontes(db, l) { return !l ? '' : `<div class="ce-fts"><b>📜 Fonte</b>${ceFonte(db, l[0])}${l.length > 1 ? `<details><summary>Ver mais ${l.length - 1}</summary>${l.slice(1).map(k => ceFonte(db, k)).join('')}</details>` : ''}<small class="mu">Conferido em ${fmtDate(db.conferido)}</small></div>`; }

/* ----- navegação ----- */
function ceAbrir(id, aba) {
  if (id) CE.mat = (ceMatDe(id) || {}).id || ''; CE.nv = null; CE.sub = []; CE.top = id; CE.aba = aba || 'resumo'; CE.ses = null; CE.jg = CE.rl = null; CE.erro = '';
  const t = ceMeta(id);
  if (id && !CENTRAL_DB[id] && t && t.v) {
    const s = document.createElement('script'); s.src = `central/${id}.js?v=${t.v}`;
    s.onload = () => { if (!CENTRAL_DB[id]) CE.erro = id; if (UI.page === 'central') render(); };
    s.onerror = () => { s.remove(); CE.erro = id; if (UI.page === 'central') render(); };
    document.head.appendChild(s);
  }
  render(); window.scrollTo(0, 0);
}
function ceSair(fn) {
  if (CE.ses && CE.ses.feitas) confirmar('A sessão em andamento ainda não foi lançada no Diário. Suas respostas já estão salvas.<br><br>Deseja sair sem lançar?', () => { CE.ses = null; fn(); }, 'Sair sem lançar', 'Sair da sessão?');
  else { CE.ses = null; fn(); }
}
function ceVoltar() { ceSair(() => ceAbrir('')); }
function ceAba(a) { if (a === CE.aba) return; ceSair(() => { CE.aba = a; CE.jg = CE.rl = null; render(); }); }
function ceFiltro(f) { CE.filtro = f; render(); }

/* ----- sessões ----- */
function ceIniciar(tipo) {
  const db = CENTRAL_DB[CE.top], p = ceVer(CE.top); let ids;
  if (tipo === 'q') {
    let l = ceLista(db).l; const st = q => p.q[q.id], nv = ceNivel(ceMatDe(CE.top).id), ds = q => Math.abs((q.d || 2) - nv);
    if (CE.filtro === 'novas') l = l.filter(q => !st(q)); else if (CE.filtro === 'erradas') l = l.filter(q => st(q) && !st(q).ok);
    const pr = q => !st(q) ? 0 : !st(q).ok ? 1 : 2; /* novas, depois erradas, depois as mais antigas; em cada grupo, primeiro as do nível da pessoa */
    ids = l.slice().sort((a, b) => pr(a) - pr(b) || ds(a) - ds(b) || ((st(a) || {}).t || 0) - ((st(b) || {}).t || 0)).slice(0, CE_LOTE_Q).map(q => q.id);
  } else {
    const h = todayISO();
    ids = db.cards.filter(c => p.c[c.id] && p.c[c.id].d <= h).slice(0, CE_LOTE_C).map(c => c.id);
  }
  if (!ids.length) { toast('Nada a estudar com esse filtro agora.'); return; }
  CE.ses = { tipo, ids, i: 0, resp: null, sel: null, res: {}, virou: false, ok: 0, feitas: 0, ms: 0, t0: Date.now(), banca: ceBanca() };
  render(); window.scrollTo(0, 0);
}
function ceTempo() { const s = CE.ses, n = Date.now(); s.ms += Math.min(n - s.t0, CE_TETO_MS); s.t0 = n; }
function ceResponder(r) {
  const s = CE.ses; if (!s || s.resp !== null) return;
  const q = CENTRAL_DB[CE.top].questoes.find(x => x.id === s.ids[s.i]), ok = r === q.gab, p = ceProg(CE.top), a = p.q[q.id] || { n: 0, e: 0 };
  ceTempo(); s.resp = r; s.res[s.i] = ok; s.feitas++; if (ok) s.ok++;
  p.q[q.id] = { ok: ok ? 1 : 0, n: a.n + 1, e: a.e + (ok ? 0 : 1), t: Date.now(), d: q.d || 2 };
  const g = Object.assign({}, a.g), pg = ok ? '' : cePeg(q, r); if (pg) g[pg] = (g[pg] || 0) + 1; if (Object.keys(g).length) p.q[q.id].g = g;
  const fc = ceVer(CE.top).c[q.k]; if (!ok && fc) p.c[q.k] = Object.assign({}, fc, { i: 0, d: todayISO(), t: Date.now() }); /* errou e já tinha criado o flashcard: ele volta hoje */
  save(); simRenderKeepScroll();
}
/* marcar não corrige: dá para trocar até confirmar */
function ceMarcar(v) { const s = CE.ses; if (!s || s.resp !== null) return; s.sel = v; simRenderKeepScroll(); }
function ceConfirmar() { const s = CE.ses; if (s && s.sel !== null) ceResponder(s.sel); }
/* cria ou remove o flashcard do ponto; questões do mesmo ponto usam o mesmo card */
function ceFlash(k) {
  const top = CE.top, c = ceProg(top).c, tem = ceVer(top).c[k];
  c[k] = tem ? { x: 1, t: Date.now() } : { i: 0, d: todayISO(), n: 0, m: 1, t: Date.now() };
  save(); simRenderKeepScroll();
  if (tem) toast('Flashcard removido.', 'Desfazer', () => { ceProg(top).c[k] = Object.assign({}, tem, { m: 1, t: Date.now() }); save(); simRenderKeepScroll(); });
  else toast('🃏 Flashcard criado! Ele já está na aba Flashcards.');
}
function ceVirar() { if (CE.ses) { CE.ses.virou = true; simRenderKeepScroll(); } }
/* intervalo em dias: 0 = repete na mesma sessão */
function ceIntervalo(ant, nota) { return nota === 0 ? 0 : nota === 1 ? Math.max(1, Math.round(ant * 1.2)) : nota === 2 ? (ant < 1 ? 1 : ant < 3 ? 3 : Math.round(ant * 2.5)) : (ant < 1 ? 4 : Math.round(ant * 3.5)); }
function ceNota(n) {
  const s = CE.ses; if (!s || !s.virou) return;
  const id = s.ids[s.i], p = ceProg(CE.top), a = p.c[id] || { i: 0, n: 0 }, i = Math.min(365, ceIntervalo(a.i, n));
  ceTempo(); s.feitas++; if (n > 0) s.ok++; else s.ids.push(id);
  p.c[id] = { i, d: addDaysISO(todayISO(), i), n: a.n + 1, m: 1, t: Date.now() };
  save(); ceProx();
}
function ceProx() { const s = CE.ses; s.i++; s.resp = null; s.sel = null; s.virou = false; s.t0 = Date.now(); render(); window.scrollTo(0, 0); }
function ceEncerrar() { const s = CE.ses; if (!s) return; if (!s.feitas) { CE.ses = null; render(); return; } s.i = s.ids.length; render(); window.scrollTo(0, 0); }
function ceLancar() {
  const s = CE.ses, t = ceMeta(CE.top); if (!s || !s.feitas) return;
  const crono = DR.t.run, min = crono ? 0 : Math.max(.1, Math.round(s.ms / 6000) / 10), quest = s.tipo === 'q', materia = canonMateria(t.materia);
  ensureMateria(materia);
  /* 'Anki' é só o código interno do tipo Flashcards no Diário (registros antigos); na tela aparece "Flashcards" */
  S.diario.push({ materia, aula: '', assunto: t.titulo, forma: quest ? 'Avulso' : 'Anki', pi: '', pf: '', vi: '', vf: '', vmin: '', data: todayISO(), min, q: quest ? s.feitas : '', a: quest ? s.ok : '', obs: 'Central de Estudos' + (quest ? ' · ' + (s.banca === 'todas' ? 'todas as bancas' : s.banca) : ` · ${s.feitas} revis${s.feitas === 1 ? 'ão' : 'ões'} de flashcards`), taskId: null, fim: false, ts: Date.now(), id: uid() });
  syncStatus(); CE.ses = null; save(); render();
  toast(crono ? '✅ Lançado no Diário sem tempo: o cronômetro já está contando estes minutos.' : `✅ Lançado no Diário: ${fmt(min, 1)} min de ${materia}.`);
}

/* ----- telas ----- */
function ceBancaSel() {
  const c = ceCfg(), ed = ceEditalOn() && S.pos.edital.banca, op = [['auto', ed ? `Do meu edital (${ed})` : 'Do meu edital'], ['todas', 'Todas as bancas']].concat(CE_BANCAS.map(b => [b, b]));
  return `<label class="ce-banca">🎯 Banca <select class="cell" onchange="ceSetBanca(this.value)">${op.map(([v, l]) => `<option value="${v}"${v === c ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`;
}
function ceBancaDica() { return ceCfg() === 'auto' && !(ceEditalOn() && S.pos.edital.banca) ? '<p class="hint">Sem banca definida no Pós-edital: mostrando todas. Você pode escolher uma acima ou informar a banca em Pós-edital › 1. Edital.</p>' : ''; }
function pageCentral() {
  if (CE.nv) return ceNivTela();
  const t = CE.top && ceMeta(CE.top), mt = ceMat(CE.mat); if (!t) return mt ? ceMateria(mt) : ceHub();
  const db = CENTRAL_DB[CE.top], topo = `<button type="button" class="btn-sec btn-sm" style="margin-bottom:10px" onclick="ceVoltar()">← ${esc(t.materia)}</button>`;
  if (!db) return `<div class="container">${topo}<div class="empty">${CE.erro ? `Não foi possível carregar este conteúdo. Verifique a internet.<br><br><button class="btn-primary" onclick="ceAbrir('${CE.top}')">Tentar de novo</button>` : 'Carregando conteúdo…'}</div></div>`;
  const abas = [['resumo', '📖 Resumo'], ['questoes', '📝 Questões'], ['cards', '🃏 Flashcards'], ['jogos', '⚡ Relâmpago']];
  const corpo = CE.ses ? ceSessao(db, t) : { resumo: ceResumo, cards: ceCards, jogos: ceJogos, questoes: ceQPainel }[CE.aba](db);
  return `<div class="container">${topo}${head(esc(t.titulo), esc(t.materia) + ' · conteúdo revisado em ' + fmtDate(db.revisado), `<div class="ce-sels">${ceNivelSel(mt.id)}${ceBancaSel()}</div>`)}
  <div class="ds-toolbar"><div class="ds-tabs">${abas.map(([k, l]) => `<button class="${k === CE.aba ? 'on' : ''}" onclick="ceAba('${k}')">${l}</button>`).join('')}</div></div>${corpo}</div>`;
}
/* ----- níveis: mudam a ordem das questões e a forma do resumo, sem esconder conteúdo. Guardados por matéria em S.central['niv-<id>'].j.nivel ----- */
const CE_NIVEIS = [null, ['🌱', 'Iniciante', 'Explicação simples antes de cada bloco e questões fáceis primeiro'], ['📘', 'Intermediário', 'Resumo direto e questões médias primeiro'], ['🎯', 'Experiente', 'Bizu e lei seca à vista, resumo recolhido e questões difíceis primeiro']];
const CE_DIF = ['', 'Fácil', 'Média', 'Difícil'];
/* resultado do nivelamento por assunto (r): 0 errou médio e fácil · 1 só acertou o fácil · 2 acertou o médio · 3 acertou médio e difícil */
const CE_RES = [['Estudar do começo', 'bad'], ['Reforçar', 'warn'], ['Vai bem', 'hi'], ['Ponto forte', 'ok']];
function ceMat(id) { return CENTRAL_INDICE.find(m => m.id === id) || null; }
function ceMatDe(top) { return CENTRAL_INDICE.find(m => m.topicos.some(t => t.id === top)) || null; }
function ceNivel(m) { return (ceVer('niv-' + m).j.nivel || {}).v || 2; }
function ceSetNivel(m, v) { const a = ceVer('niv-' + m).j.nivel; if (a && a.v === +v) return; ceProg('niv-' + m).j.nivel = { v: +v, t: Date.now() }; save(); simRenderKeepScroll(); }
/* ----- subir de nível: vale o desempenho nas últimas CE_SOBE.n questões do nível, em pelo menos CE_SOBE.a assuntos, contando só o que foi respondido depois de entrar no nível.
   Questão mais difícil que o nível: acertar conta, errar não atrapalha. Nunca desce sozinho e só sobe com o toque da pessoa. ----- */
const CE_SOBE = { n: 20, min: 16, a: 3 };
function ceSobe(id) {
  const m = ceMat(id), nv = ceNivel(id), t0 = (ceVer('niv-' + id).j.nivel || {}).t || 0, pr = m.topicos.filter(t => t.v);
  const l = pr.flatMap(t => Object.values(ceVer(t.id).q).filter(a => a.t > t0 && ((a.d || 2) === nv || ((a.d || 2) > nv && a.ok))).map(a => ({ ok: a.ok, t: a.t, a: t.id }))).sort((x, y) => y.t - x.t).slice(0, CE_SOBE.n);
  const r = { nv, n: l.length, ok: l.filter(x => x.ok).length, as: new Set(l.map(x => x.a)).size, prontos: pr.length };
  r.pode = nv < 3 && r.n >= CE_SOBE.n && r.ok >= CE_SOBE.min && r.as >= CE_SOBE.a; return r;
}
function ceSubir(id) { const s = ceSobe(id); if (!s.pode) return; ceSetNivel(id, s.nv + 1); toast(`🎉 Você subiu para o nível ${CE_NIVEIS[s.nv + 1][1]}.`); }
function ceSobeCard(id) {
  const s = ceSobe(id); if (s.nv === 3) return '<p class="ce-sb">🏆 Você está no nível mais alto. Continue treinando para manter.</p>';
  if (!s.prontos) return '';
  const px = CE_NIVEIS[s.nv + 1][1];
  if (s.pode) return `<div class="ce-sb ok"><p>🎉 <b>Você está pronto para o nível ${px}.</b> Acertou ${s.ok} das últimas ${s.n} questões do seu nível.</p><button type="button" class="btn-primary" onclick="ceSubir('${id}')">Subir para ${px} →</button></div>`;
  return `<div class="ce-sb"><p><b>Para subir ao ${px}:</b> acerte ${CE_SOBE.min} das últimas ${CE_SOBE.n} questões do seu nível, em pelo menos ${CE_SOBE.a} assuntos.</p><div class="sim-prog"><div style="width:${Math.min(100, Math.round(s.ok / CE_SOBE.min * 100))}%"></div></div><small class="mu">Respondidas: <b>${s.n}/${CE_SOBE.n}</b> · Acertos: <b>${s.ok}</b> · Assuntos: <b>${s.as}/${CE_SOBE.a}</b>${s.prontos < CE_SOBE.a ? ` · Só ${s.prontos === 1 ? '1 assunto está pronto' : s.prontos + ' assuntos estão prontos'}; a subida libera quando houver ${CE_SOBE.a}.` : s.n >= CE_SOBE.n && s.as < CE_SOBE.a ? ` · Suas últimas ${CE_SOBE.n} respostas vieram de ${s.as === 1 ? '1 assunto' : s.as + ' assuntos'}. Responda também questões de outro.` : ''}</small></div>`;
}
function ceNivelSel(m) { const n = ceNivel(m); return `<label class="ce-banca">Nível <select class="cell" onchange="ceSetNivel('${m}',this.value)">${[1, 2, 3].map(v => `<option value="${v}"${v === n ? ' selected' : ''}>${CE_NIVEIS[v][0]} ${CE_NIVEIS[v][1]}</option>`).join('')}</select></label>`; }

function ceHub() {
  const venc = ceHoje(), meus = new Set(minhasMaterias().map(semAcento)), tem = m => m.topicos.some(t => t.v), mats = CENTRAL_INDICE.slice().sort((a, b) => tem(b) - tem(a) || meus.has(semAcento(b.nome)) - meus.has(semAcento(a.nome)));
  return `<div class="container">${head('📚 Central de Estudos', 'Escolha a matéria, descubra seu nível e estude assunto por assunto.', ceBancaSel())}${ceBancaDica()}
  ${venc ? `<div class="av-bar"><span>🃏 <b>${venc} flashcard(s) para revisar hoje.</b></span></div>` : ''}
  <div class="sim-grid">${mats.map(m => {
    const pr = m.topicos.filter(t => t.v), nq = pr.reduce((a, t) => a + t.nq, 0), r = pr.reduce((a, t) => a + Object.keys(ceVer(t.id).q).length, 0), v = pr.reduce((a, t) => a + ceVencidos(t.id), 0), fez = ceNivFeito(m);
    return `<div class="sim-hub-card" role="button" tabindex="0" onclick="ceMatAbrir('${m.id}')" onkeydown="if(event.key==='Enter')ceMatAbrir('${m.id}')"><div class="sim-hub-top"><h3 class="sim-hub-title">${m.ico} ${esc(m.nome)}</h3>${v ? `<span class="sim-chip warn">🃏 ${v} hoje</span>` : meus.has(semAcento(m.nome)) ? '<span class="pill b">no seu plano</span>' : ''}</div><p class="sim-hub-sub">${m.topicos.length} assuntos · ${pr.length} ${pr.length === 1 ? 'pronto' : 'prontos'} para estudar</p><div class="sim-prog"><div style="width:${nq ? Math.round(r / nq * 100) : 0}%"></div></div><div class="sim-hub-stats"><span>Questões: <b>${r}/${nq}</b></span><span>Nível: <b>${CE_NIVEIS[ceNivel(m.id)][1]}</b></span></div><small class="mu">${fez ? 'Nivelamento feito em ' + fmtDate(tsISO(fez)) : m.niv ? 'Nivelamento ainda não feito' : 'Nivelamento em preparo'}</small></div>`;
  }).join('')}</div>
  <p class="hint" style="margin-top:18px">Novos assuntos entram aos poucos em todas as matérias.</p></div>`;
}
function tsISO(t) { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function ceMatAbrir(id) { CE.mat = id; CE.top = ''; CE.ses = null; CE.nv = null; CE.nvFim = null; if (id && ceMat(id).niv) ceNivCarrega(id); render(); window.scrollTo(0, 0); }
/* página da matéria: nivelamento, nível e assuntos por grupo */
function ceMateria(m) {
  const q = ceVer('niv-' + m.id).q, n = ceNivel(m.id), gs = [...new Set(m.topicos.map(t => t.g))];
  return `<div class="container"><button type="button" class="btn-sec btn-sm" style="margin-bottom:10px" onclick="ceMatAbrir('')">← Central de Estudos</button>${head(m.ico + ' ' + esc(m.nome), m.niv ? 'Escolha um assunto ou faça o nivelamento para saber por onde começar.' : 'Escolha um assunto para estudar.', ceBancaSel())}
  ${m.niv ? ceNivCard(m) : ''}
  <div class="card"><h3>Seu nível nesta matéria</h3><div class="ce-esc">${[1, 2, 3].map(v => `<button type="button" class="${v === n ? 'on' : ''}" aria-pressed="${v === n}" onclick="ceSetNivel('${m.id}',${v})"><span>${CE_NIVEIS[v][0]}</span><span><b>${CE_NIVEIS[v][1]}</b><small>${CE_NIVEIS[v][2]}</small></span></button>`).join('')}</div>${ceSobeCard(m.id)}</div>
  ${gs.map(g => `<div class="card"><h3>${esc(g)}</h3>${m.topicos.filter(t => t.g === g).map(t => {
    const a = q[t.id], p = t.v && Object.values(ceVer(t.id).q), v = t.v ? ceVencidos(t.id) : 0;
    return `<${t.v ? `button type="button" onclick="ceAbrir('${t.id}')"` : 'div'} class="ce-tp"><span><b>${esc(t.titulo)}</b><small>${esc(t.sub)}</small></span>${v ? `<em class="sim-chip warn">🃏 ${v} hoje</em>` : ''}${a ? `<em class="sim-chip ${CE_RES[a.r][1]}">${CE_RES[a.r][0]}</em>` : ''}<i>${t.v ? `${p.length}/${t.nq} questões →` : 'Em preparo'}</i></${t.v ? 'button' : 'div'}>`;
  }).join('')}</div>`).join('')}</div>`;
}

/* ================= NIVELAMENTO =================
   Dois itens por assunto: começa no médio e sobe ou desce conforme a resposta. Cada assunto concluído é salvo na hora, então dá para pausar.
   S.central['niv-<id>']: q[<assunto>] = { r, a: [[item 0-2, acertou], …], t } · j.rodada = { t, ini, fim } */
const CENTRAL_NIV = {};
function nivelAdd(o) { CENTRAL_NIV[o.id] = o; }
function ceNivCarrega(id) {
  if (CENTRAL_NIV[id]) return; CE.nvErro = '';
  const s = document.createElement('script'); s.src = `central/niv-${id}.js?v=${ceMat(id).niv}`;
  s.onload = () => { if (UI.page === 'central') simRenderKeepScroll(); }; s.onerror = () => { s.remove(); CE.nvErro = id; if (UI.page === 'central') simRenderKeepScroll(); };
  document.head.appendChild(s);
}
function ceNivTops(m) { const db = CENTRAL_NIV[m.id]; return db ? m.topicos.filter(t => db.itens[t.id]).map(t => t.id) : []; }
function ceNivFeito(m) { return (ceVer('niv-' + m.id).j.rodada || {}).fim || 0; }
function ceNivFalta(m) { const p = ceVer('niv-' + m.id), r = p.j.rodada; return !r || r.fim ? [] : ceNivTops(m).filter(t => !(p.q[t] && p.q[t].t >= r.ini)); }
function ceNivIniciar(id, novo) {
  const m = ceMat(id), p = ceProg('niv-' + id); let f = novo ? [] : ceNivFalta(m);
  if (!f.length) { f = ceNivTops(m); p.j.rodada = { ini: Date.now(), fim: 0, t: Date.now() }; save(); }
  CE.nvFim = null; CE.nv = { m: id, tops: ceNivTops(m), fila: f, n: 1, a: [], q: 0, ok: 0, ms: 0, t0: Date.now() }; render(); window.scrollTo(0, 0);
}
/* r = 'C', 'E' ou '' (não sei: conta como erro, para o chute não atrapalhar o resultado) */
function ceNivResp(r) {
  const s = CE.nv; if (!s) return; const top = s.fila[0], ok = r === CENTRAL_NIV[s.m].itens[top][s.n][1], ag = Date.now();
  s.ms += Math.min(ag - s.t0, CE_TETO_MS); s.t0 = ag; s.q++; if (ok) s.ok++; s.a.push([s.n, ok ? 1 : 0]);
  if (s.a.length < 2) s.n = ok ? 2 : 0;
  else {
    const p = ceProg('niv-' + s.m), medio = s.a[0][1]; p.q[top] = { r: medio ? (ok ? 3 : 2) : (ok ? 1 : 0), a: s.a, t: ag };
    s.fila.shift(); s.a = []; s.n = 1;
    if (!s.fila.length) { p.j.rodada = { ini: p.j.rodada.ini, fim: ag, t: ag }; CE.nvFim = { m: s.m, q: s.q, ok: s.ok, ms: s.ms }; CE.nv = null; }
    save();
  }
  if (CE.nv) simRenderKeepScroll(); else { render(); window.scrollTo(0, 0); }
}
function ceNivPausar() { const s = CE.nv; CE.nv = null; if (s && s.q > s.a.length) CE.nvFim = { m: s.m, q: s.q, ok: s.ok, ms: s.ms }; render(); window.scrollTo(0, 0); }
function ceNivTela() {
  const s = CE.nv, m = ceMat(s.m), top = s.fila[0], t = m.topicos.find(x => x.id === top), it = CENTRAL_NIV[s.m].itens[top][s.n], p = ceVer('niv-' + s.m).q, feitos = s.tops.length - s.fila.length;
  return `<div class="container"><div class="ce-q">
  <div class="ce-pts">${s.tops.map(k => { const i = s.fila.indexOf(k); return `<i class="${i < 0 ? (p[k].r >= 2 ? 'ok' : 'bad') : i === 0 ? 'on' : ''}"></i>`; }).join('')}</div>
  <div class="card"><div class="ce-qh"><strong>${feitos + 1}</strong><span><b>${esc(t.titulo)}</b><small>Assunto ${feitos + 1} de ${s.tops.length} · Nivelamento de ${esc(m.nome)}</small></span><span class="ce-pl"><button type="button" class="ce-link" onclick="ceNivPausar()">Pausar</button></span></div>
  <div class="ce-enun ce-nvq">${it[0]}</div>
  <div class="ce-nvb"><button type="button" class="ce-tile" onclick="ceNivResp('C')">Certo</button><button type="button" class="ce-tile" onclick="ceNivResp('E')">Errado</button></div>
  <button type="button" class="ce-link ce-nvn" onclick="ceNivResp('')">Não sei</button></div>
  <p class="hint" style="text-align:center">Responda sem chutar: “Não sei” deixa o resultado mais certeiro. As correções aparecem no fim.</p></div></div>`;
}
function ceNivCard(m) {
  const db = CENTRAL_NIV[m.id], p = ceVer('niv-' + m.id), falta = ceNivFalta(m), fez = ceNivFeito(m), n = ceNivTops(m).length;
  if (!db) return `<div class="card"><h3>🧭 Nivelamento</h3><p>${CE.nvErro === m.id ? 'Não foi possível carregar. Verifique a internet e abra a matéria de novo.' : 'Carregando…'}</p></div>`;
  const lanca = CE.nvFim && CE.nvFim.m === m.id ? `<button class="btn-sec" onclick="ceNivLancar()">✅ Lançar no Diário (${CE.nvFim.q} questões)</button>` : '';
  if (falta.length) return `<div class="card ce-nvc"><h3>🧭 Nivelamento em andamento</h3><p>Faltam <b>${falta.length} de ${n}</b> assuntos. O que você já respondeu está salvo.</p><div class="head-actions" style="flex-wrap:wrap"><button class="btn-primary" onclick="ceNivIniciar('${m.id}')">Continuar →</button><button class="btn-sec" onclick="ceNivIniciar('${m.id}',true)">Recomeçar</button>${lanca}</div></div>`;
  if (!fez) return `<div class="card ce-nvc"><h3>🧭 Nivelamento da matéria inteira</h3><p>Um teste só, que passa por todos os ${n} assuntos: duas perguntas rápidas em cada, ${n * 2} no total. Se você acerta, a próxima fica mais difícil; se erra, mais fácil. No fim, você vê seus pontos fortes e o que estudar primeiro.</p><button class="btn-primary" onclick="ceNivIniciar('${m.id}')">Começar nivelamento →</button></div>`;
  const tp = m.topicos.filter(t => p.q[t.id]), med = tp.reduce((a, t) => a + p.q[t.id].r, 0) / tp.length, sug = med < 1.2 ? 1 : med < 2.3 ? 2 : 3, niv = ceNivel(m.id);
  const erros = tp.flatMap(t => p.q[t.id].a.filter(x => !x[1]).map(x => [t, db.itens[t.id][x[0]]]));
  return `<div class="card ce-nvc"><h3>🧭 Seu resultado</h3><p>Pelo nivelamento de ${fmtDate(tsISO(fez))}, seu nível é <b>${CE_NIVEIS[sug][0]} ${CE_NIVEIS[sug][1]}</b>.</p>
  <div class="ce-nvr">${[0, 1, 2, 3].map(r => { const l = tp.filter(t => p.q[t.id].r === r); return l.length ? `<div class="${CE_RES[r][1]}"><b>${CE_RES[r][0]} <span>${l.length}</span></b><ul>${l.map(t => `<li>${t.v ? `<button type="button" onclick="ceAbrir('${t.id}')">${esc(t.titulo)} →</button>` : esc(t.titulo)}</li>`).join('')}</ul></div>` : ''; }).join('')}</div>
  <div class="head-actions" style="flex-wrap:wrap">${sug !== niv ? `<button class="btn-primary" onclick="ceSetNivel('${m.id}',${sug})">Usar o nível ${CE_NIVEIS[sug][1]}</button>` : ''}${lanca}<button class="btn-sec" onclick="ceNivIniciar('${m.id}',true)">Refazer</button></div>
  ${erros.length ? `<details class="ce-lei"><summary><b>Ver o que errei</b> <small>${erros.length} ${erros.length === 1 ? 'item' : 'itens'}</small></summary>${erros.map(([t, x]) => `<div class="ce-ft"><p><b>${esc(t.titulo)}</b><br>${x[0]}</p><p><b>${x[1] === 'C' ? 'Certo' : 'Errado'}.</b> ${x[2]}</p><small>${x[3]}</small></div>`).join('')}</details>` : ''}
  <p class="hint">É uma amostra de dois itens por assunto: serve para escolher por onde começar, não como nota final.</p></div>`;
}
function ceNivLancar() {
  const f = CE.nvFim; if (!f) return; const crono = DR.t.run, min = crono ? 0 : Math.max(.1, Math.round(f.ms / 6000) / 10), materia = canonMateria(ceMat(f.m).nome); ensureMateria(materia);
  S.diario.push({ materia, aula: '', assunto: 'Nivelamento', forma: 'Avulso', pi: '', pf: '', vi: '', vf: '', vmin: '', data: todayISO(), min, q: f.q, a: f.ok, obs: 'Central de Estudos · nivelamento', taskId: null, fim: false, ts: Date.now(), id: uid() });
  syncStatus(); CE.nvFim = null; save(); simRenderKeepScroll(); toast('✅ Nivelamento lançado no Diário.');
}
/* ----- "Fixar agora": uma pergunta por vez, um toque só. O texto do bloco fica escondido para a pessoa lembrar em vez de só ler.
   Acertou: segue sozinho. Errou: mostra o porquê e a pergunta volta no fim da fila. O placar conta só a primeira tentativa. ----- */
const CE_SEGUE_MS = 1500;
function ceJFrase(q) { const m = q.match(/^(.*?)\[(.+?)\]([^\s]*)(.*)$/), sp = s => s.trim().split(/\s+/).filter(Boolean); const a = sp(m[1]), f = sp(m[4]); return { w: a.concat(m[2] + m[3], f), k: a.length, alvo: m[2], pt: m[3] }; } /* pt: pontuação colada, para não denunciar a palavra */
function ceJCerta(g, it) { return g.tipo === 'caca' ? ceJFrase(it.q).k : it.r; }
function ceJogar(i) {
  const g = CENTRAL_DB[CE.top].jogos[i]; CE.jg = { i, ord: ceEmbaralha(g.itens.map((_, k) => k)), r: {}, v: null, ok: false, fim: false }; CE.jg.fila = CE.jg.ord.slice();
  simRenderKeepScroll(); ceJVai(i);
}
function ceJVai(i) { const el = document.getElementById('ceBl' + i); if (el) el.scrollIntoView({ block: el.offsetHeight < window.innerHeight ? 'center' : 'start' }); }
function ceJFechar(prox) { const i = CE.jg.i; CE.jg = null; simRenderKeepScroll(); ceJVai(prox ? i + 1 : i); }
function ceJResp(v) {
  const j = CE.jg; if (!j || j.fim || j.v !== null) return;
  const g = CENTRAL_DB[CE.top].jogos[j.i], k = j.fila[0]; j.v = v; j.ok = v === ceJCerta(g, g.itens[k]); if (!j.r[k]) j.r[k] = { ok: j.ok };
  simRenderKeepScroll();
  if (j.ok) setTimeout(() => { if (UI.page === 'central' && CE.jg === j && j.v !== null && j.fila[0] === k) ceJSegue(); }, CE_SEGUE_MS);
}
function ceJSegue() {
  const j = CE.jg; if (!j || j.v === null) return;
  const g = CENTRAL_DB[CE.top].jogos[j.i], k = j.fila.shift(); if (!j.ok) j.fila.push(k); j.v = null;
  if (!j.fila.length) { j.fim = true; ceProg(CE.top).j[g.id] = { ok: j.ord.filter(x => j.r[x].ok).length, n: j.ord.length, t: Date.now() }; save(); }
  simRenderKeepScroll();
}
function ceJogo(g, ultimo) {
  const j = CE.jg, n = j.ord.length, pontos = `<div class="ce-pts">${j.ord.map(k => `<i class="${j.r[k] ? (j.r[k].ok ? 'ok' : 'bad') : ''}"></i>`).join('')}</div>`;
  if (j.fim) {
    const err = j.ord.filter(k => !j.r[k].ok), oks = n - err.length, resp = it => g.tipo === 'caca' ? it.q.replace(/\[.+?\]/, `<b>${it.c}</b>`) : `${it.q}: <b>${esc(g.op[it.r])}</b>`;
    return `<div class="ce-palco">${pontos}<div class="ce-gic">${err.length ? '👍' : '🏆'}</div><p class="ce-rq" style="margin-bottom:6px">${err.length ? `${oks} de ${n} de primeira` : 'Tudo certo de primeira!'}</p>
    ${err.length ? `<div class="ce-rever"><b>Vale guardar:</b>${err.map(k => `<p>${resp(g.itens[k])}<small>${g.itens[k].e}</small></p>`).join('')}</div>` : '<p class="mu">Este bloco está na memória.</p>'}
    <div class="ce-pes">${ultimo ? `<button class="btn-primary" onclick="ceAba('questoes')">Ir para as questões →</button>` : '<button class="btn-primary" onclick="ceJFechar(true)">Próximo bloco →</button>'}<button class="btn-sec" onclick="ceJogar(${j.i})">Refazer</button><button class="btn-sec" onclick="ceJFechar()">Rever o texto</button></div></div>`;
  }
  const it = g.itens[j.fila[0]], foi = j.v !== null, certa = ceJCerta(g, it), cls = x => !foi ? '' : x === certa ? 'ok' : x === j.v ? 'bad' : 'off'; let meio;
  if (g.tipo === 'caca') { const f = ceJFrase(it.q); meio = `<p class="ce-rq ce-fr">${f.w.map((w, x) => foi ? (x === f.k ? `<s>${f.alvo}</s> <b>${it.c}</b>${f.pt}` : x === j.v ? `<u>${w}</u>` : w) : `<button type="button" onclick="ceJResp(${x})">${w}</button>`).join(' ')}</p>`; }
  else meio = `<p class="ce-rq">${it.q}</p><div class="ce-tiles ${g.op.length === 2 ? 'duas' : ''}">${g.op.map((o, x) => `<button type="button" class="ce-tile ${cls(x)}" ${foi ? 'disabled' : ''} onclick="ceJResp(${x})">${esc(o)}</button>`).join('')}</div>`;
  return `<div class="ce-palco">${pontos}<p class="mu">${g.t}</p>${meio}
  <div class="ce-fb" aria-live="polite">${foi ? `<p>${j.ok ? '<b class="ok">✅ Isso!</b>' : `<b class="bad">Resposta: ${esc(g.tipo === 'caca' ? it.c : g.op[it.r])}.</b>`} ${it.e}</p>${j.ok ? '' : '<button class="btn-primary" onclick="ceJSegue()">Entendi →</button>'}` : ''}</div>
  <button type="button" class="ce-link" onclick="ceJFechar()">← Voltar ao texto</button></div>`;
}
/* teclado: número (ou letra, nas questões) escolhe a resposta; Enter confirma ou segue */
document.addEventListener('keydown', ev => {
  if (UI.page === 'central' && CE.nv && !ev.ctrlKey && !ev.altKey && !ev.metaKey && !ev.repeat) { const i = 'c1e2n3'.indexOf(ev.key.toLowerCase()); if (ev.key.length === 1 && i >= 0) ceNivResp(['C', 'E', ''][i >> 1]); return; }
  if (UI.page !== 'central' || ev.ctrlKey || ev.altKey || ev.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName) || document.querySelector('.modal.active,.modal-overlay.active')) return;
  const d = /^[1-9]$/.test(ev.key) ? +ev.key - 1 : -1, j = CE.jg, r = CE.rl, seg = ev.key === 'Enter' && !/^(BUTTON|SUMMARY|A)$/.test(ev.target.tagName);
  const s = CE.ses, q = s && s.tipo === 'q' && CENTRAL_DB[CE.top].questoes.find(x => x.id === s.ids[s.i]);
  if (q) {
    const ce = q.tipo === 'CE', k = d >= 0 ? d : ev.key.length === 1 ? (ce ? 'ce' : 'abcde').indexOf(ev.key.toLowerCase()) : -1;
    if (seg) { if (s.resp === null) ceConfirmar(); else ceProx(); } else if (k >= 0 && k < (ce ? 2 : q.alt.length)) ceMarcar(ce ? 'CE'[k] : k);
  }
  else if (r && !r.fim) { if (seg) ceRaioSegue(); else if (d >= 0 && r.erro === null && d < r.l[r.i].op.length) ceRaioResp(d); }
  else if (j && !j.fim) { const g = CENTRAL_DB[CE.top].jogos[j.i]; if (seg) ceJSegue(); else if (d >= 0 && g.tipo !== 'caca' && d < g.op.length) ceJResp(d); }
});
function ceResumo(db) {
  const p = ceVer(CE.top).j, jg = db.jogos || [], feitos = jg.filter(g => p[g.id]).length, nv = ceNivel(ceMatDe(CE.top).id);
  return `${jg.length ? `<div class="card"><p>🧠 Leia um bloco e toque em <b>Fixar agora</b>: o texto se esconde e você responde de memória, um toque por pergunta.</p><div class="sim-prog" style="margin:10px 0"><div style="width:${Math.round(feitos / jg.length * 100)}%"></div></div><small class="mu">Blocos fixados: <b>${feitos} de ${jg.length}</b></small></div>` : ''}
  ${db.resumo.map((s, i) => { const g = jg[i], r = g && p[g.id], b = (db.bizus || [])[i], on = g && CE.jg && CE.jg.i === i;
    return `<div class="card ce-txt" id="ceBl${i}"><h3>${s.t}${r ? ` <span class="sim-chip ${r.ok === r.n ? 'ok' : 'warn'}">${r.ok === r.n ? '🏆' : '🧠'} ${r.ok}/${r.n}</span>` : ''}</h3>${on ? ceJogo(g, i === db.resumo.length - 1) : `${nv === 1 && s.ini ? `<div class="ce-ini">🌱 <b>Em palavras simples:</b> ${s.ini}</div>` : ''}${nv === 3 ? `<details class="ce-lei"><summary>📖 <b>Ver o resumo do bloco</b></summary>${s.h}</details>` : s.h}${b ? `<div class="ce-bizu">💡 <b>Bizu:</b> ${b}</div>` : ''}${ceLei(db, i, nv === 3)}${g ? `<button type="button" class="ce-fixar" onclick="ceJogar(${i})"><span>🧠</span><span><b>${r ? 'Fixar de novo' : 'Fixar agora'}</b><small>${g.itens.length} perguntas de um toque, sem olhar o texto</small></span><span>→</span></button>` : ''}`}</div>`; }).join('')}
  <p class="hint">Fontes: ${esc(db.fontes)}. Confira sempre a lei e a jurisprudência atualizadas antes da prova.</p><button class="btn-primary" onclick="ceAba('questoes')">📝 Testar com questões</button>`;
}
/* lei seca do bloco, para abrir só quando quiser */
function ceLei(db, i, aberta) { const l = (db.lei || [])[i] || []; return l.length ? `<details class="ce-lei" ${aberta ? 'open' : ''}><summary>📜 <b>Lei seca</b> <small>${l.length} ${l.length === 1 ? 'dispositivo' : 'dispositivos'}</small></summary>${l.map(k => ceFonte(db, k)).join('')}<small class="mu">Negritos nossos · conferido em ${fmtDate(db.conferido)}</small></details>` : ''; }
function ceCards(db) {
  const p = ceVer(CE.top).c, h = todayISO(), l = db.cards.filter(c => p[c.id]).sort((a, b) => p[a.id].d < p[b.id].d ? -1 : 1), v = l.filter(c => p[c.id].d <= h).length, prox = l.map(c => p[c.id].d).find(d => d > h);
  if (!l.length) return `<div class="card" style="text-align:center"><div class="ce-gic">🃏</div><h3>Você ainda não criou flashcards</h3><p style="margin:10px auto 16px;max-width:520px;line-height:1.6">Resolva as questões e, quando um ponto merecer revisão, toque em <b>🃏 Flashcards</b>. Só entra aqui o que você escolher.</p><button class="btn-primary" onclick="ceAba('questoes')">📝 Ir para as questões</button></div>`;
  return `<div class="kpi-grid">${kpi('Para revisar hoje', v)}${kpi('Meus flashcards', l.length)}${kpi('Próxima revisão', v ? 'Hoje' : fmtDate(prox))}</div>
  <div class="card">${v ? `<p style="margin-bottom:10px">Tente responder antes de virar. Sua nota define quando o card volta.</p><button class="btn-primary" onclick="ceIniciar('c')">▶️ Revisar agora</button>` : '<p>✅ Tudo em dia! Os cards voltam automaticamente na data certa.</p>'}</div>
  <div class="card"><h3>Meus flashcards</h3>${l.map(c => `<div class="ce-meu"><details><summary>${c.f}</summary><div>${c.v}</div></details><small>${p[c.id].d <= h ? 'hoje' : fmtDate(p[c.id].d)}</small><button type="button" class="btn-x" title="Remover flashcard" aria-label="Remover flashcard" onclick="ceFlash('${c.id}')">✕</button></div>`).join('')}</div>`;
}
function ceQPainel(db) {
  const { l, aviso } = ceLista(db), p = ceVer(CE.top), r = l.filter(q => p.q[q.id]), ok = r.filter(q => p.q[q.id].ok).length, b = ceBanca();
  const f = [['todas', '📚', 'Todas', l.length, 'As novas vêm primeiro'], ['novas', '✨', 'Ainda não fiz', l.length - r.length, 'Só as inéditas para você'], ['erradas', '🎯', 'Caderno de erros', r.length - ok, 'Sai daqui quando você acertar']];
  const pt = cePegTot(CE.top).slice(0, 3), tec = db.tec.filter(x => b === 'todas' || x.b === b), n = Math.min(CE_LOTE_Q, (f.find(x => x[0] === CE.filtro) || f[0])[3]);
  return `${aviso ? `<div class="av-bar"><span>${esc(aviso)}</span></div>` : ceBancaDica()}
  <div class="card"><h3>Escolha o treino</h3>${db.subs ? `<div class="ce-subs"><button type="button" class="filter-btn ${CE.sub.length ? '' : 'active'}" onclick="ceSub('')">Todos os pontos</button>${db.subs.map(([k, n]) => `<button type="button" class="filter-btn ${CE.sub.includes(k) ? 'active' : ''}" aria-pressed="${CE.sub.includes(k)}" onclick="ceSub('${k}')">${n}</button>`).join('')}</div>` : ''}<div class="ce-esc">${f.map(([k, i, t, q, d]) => `<button type="button" class="${CE.filtro === k ? 'on' : ''}" aria-pressed="${CE.filtro === k}" onclick="ceFiltro('${k}')"><span>${i}</span><span><b>${t}</b><small>${d}</small></span><strong>${q}</strong></button>`).join('')}</div>
  <button class="btn-primary" ${n ? '' : 'disabled'} onclick="ceIniciar('q')">${n ? `Resolver ${n} ${n === 1 ? 'questão' : 'questões'} →` : 'Nada por aqui agora'}</button>
  <div class="sim-prog" style="margin:18px 0 8px"><div style="width:${l.length ? Math.round(r.length / l.length * 100) : 0}%"></div></div><small class="mu">Respondidas: <b>${r.length} de ${l.length}</b>${r.length ? ` · Acerto na última resposta: <b>${Math.round(ok / r.length * 100)}%</b>` : ''}</small></div>
  ${pt.length ? `<div class="card"><h3>🪤 Onde você mais cai</h3>${pt.map(([k, v]) => `<div class="ce-pt"><span><b>${CE_PEG[k][0]}</b><small>${CE_PEG[k][1]}</small></span><strong>${v} ${v === 1 ? 'vez' : 'vezes'}</strong></div>`).join('')}</div>` : ''}
  ${tec.length ? `<div class="card"><h3>🔗 Treine também no TEC Concursos</h3><p class="hint">Cadernos com questões reais. Abrem no site do TEC, que pode exigir assinatura.</p>${tec.map(x => `<div style="margin-top:6px"><a href="${esc(x.u)}" target="_blank" rel="noopener" style="color:var(--accent)">${esc(x.n)} ↗</a></div>`).join('')}</div>` : ''}`;
}
/* trilha da sessão: um traço por questão, verde ou vermelho conforme a resposta */
function ceTrilha(s) { return `<div class="ce-pts">${s.ids.map((_, k) => `<i class="${k in s.res ? (s.res[k] ? 'ok' : 'bad') : k === s.i ? 'on' : ''}"></i>`).join('')}</div>`; }
/* tela da questão: marca, confirma e só então aparecem gabarito, motivo de cada alternativa e o erro riscado (q.x = [trecho errado, correção]) */
function ceQuestao(db) {
  const s = CE.ses, n = s.ids.length, q = db.questoes.find(x => x.id === s.ids[s.i]), foi = s.resp !== null, ce = q.tipo === 'CE', pg = foi && CE_PEG[cePeg(q, s.resp)], certo = foi && s.resp === q.gab, erros = s.feitas - s.ok;
  const ops = ce ? [['C', 'Certo'], ['E', 'Errado']] : q.alt.map((a, i) => [i, a]), let_ = v => ce ? v : 'ABCDE'[v], enun = foi && q.x ? q.q.replace(q.x[0], () => `<s>${q.x[0]}</s> <b class="ce-cor">${q.x[1]}</b>`) : q.q;
  const op = ([v, l]) => {
    const c = !foi ? (v === s.sel ? 'sel' : '') : v === q.gab ? 'ok' : v === s.resp ? 'bad' : 'off', tag = !foi ? '' : v === q.gab ? (certo ? 'Sua resposta · certa' : 'Gabarito') : v === s.resp ? 'Sua resposta' : '';
    return `<button type="button" class="ce-op ${c}" ${foi ? 'disabled' : `aria-pressed="${v === s.sel}"`} onclick="ceMarcar(${ce ? `'${v}'` : v})"><i>${foi && v === q.gab ? '✓' : foi && v === s.resp ? '✕' : let_(v)}</i><span>${l}${tag ? ` <em>${tag}</em>` : ''}${foi && !ce && q.ex[v] ? `<small>${q.ex[v]}</small>` : ''}</span></button>`;
  };
  return `<div class="ce-q">${ceTrilha(s)}<div class="card">
  <div class="ce-qh"><strong>${s.i + 1}</strong><span><b>Estilo ${q.b}</b><small>Questão inédita · ${ce ? 'Certo ou Errado' : 'Múltipla escolha'}${q.d ? ' · ' + CE_DIF[q.d] : ''}</small></span><span class="ce-pl"><span title="Acertos">✅ ${s.ok}</span><span title="Erros">❌ ${erros}</span><button type="button" class="ce-link" onclick="ceEncerrar()">Encerrar</button></span></div>
  <div class="ce-enun">${enun}</div><div class="ce-ops ${ce ? 'duas' : ''}">${ops.map(op).join('')}</div>
  ${foi ? `<div class="ce-pq ${certo ? 'ok' : 'bad'}" aria-live="polite"><b>${certo ? 'Você acertou' : 'Não foi dessa vez'} · Gabarito: ${ce ? (q.gab === 'C' ? 'Certo' : 'Errado') : let_(q.gab)}</b><p>${q.com}</p>${pg ? `<p class="ce-pg">🪤 <b>Pegadinha: ${pg[0].toLowerCase()}.</b> ${pg[1]}</p>` : ''}</div>${ceFontes(db, q.l)}` : ''}
  <div class="ce-qf">${foi ? `${q.k ? `<button class="btn-sec" onclick="ceFlash('${q.k}')">${ceVer(CE.top).c[q.k] ? '✅ Nos seus Flashcards (remover)' : '🃏 Flashcards'}</button>` : '<span></span>'}<button class="btn-primary" onclick="ceProx()">${s.i + 1 < n ? 'Próxima →' : 'Ver resultado'}</button>` : `<small class="mu">${s.sel === null ? 'Marque sua resposta' : 'Pode trocar antes de confirmar'}</small><button class="btn-primary" ${s.sel === null ? 'disabled' : ''} onclick="ceConfirmar()">Responder</button>`}</div></div></div>`;
}
function ceSessao(db, t) {
  const s = CE.ses, n = s.ids.length, quest = s.tipo === 'q';
  if (s.i >= n) return `<div class="card" style="text-align:center"><h3>🏁 Sessão concluída</h3>${quest ? `<div style="margin-top:16px">${ceTrilha(s)}</div>` : ''}<p style="font-size:1.1rem;margin:10px 0">${quest ? `<b>${s.ok} de ${s.feitas}</b> acertos (${Math.round(s.ok / s.feitas * 100)}%)` : `<b>${s.feitas}</b> revis${s.feitas === 1 ? 'ão' : 'ões'} de flashcards`} · ${fmt(s.ms / 60000, 1)} min</p>${quest && ceSobe(ceMatDe(CE.top).id).pode ? ceSobeCard(ceMatDe(CE.top).id) : ''}<div class="head-actions" style="justify-content:center;flex-wrap:wrap"><button class="btn-primary" onclick="ceLancar()">✅ Lançar no Diário</button><button class="btn-sec" onclick="CE.ses=null;render()">Não lançar</button></div></div>`;
  if (quest) return ceQuestao(db);
  const topo = `<div class="ce-sesh"><span>Card <b>${s.i + 1}</b> de ${n}</span><button class="btn-sec btn-sm" onclick="ceEncerrar()">Encerrar sessão</button></div><div class="sim-prog"><div style="width:${Math.round(s.i / n * 100)}%"></div></div>`;
  const c = db.cards.find(x => x.id === s.ids[s.i]), a = ceVer(CE.top).c[c.id] || { i: 0 }, d = k => { const x = ceIntervalo(a.i, k); return x ? x + (x === 1 ? ' dia' : ' dias') : 'hoje'; };
  return `${topo}<div class="card ce-card"><div class="ce-f">${c.f}</div>${s.virou ? `<hr><div class="ce-v">${c.v}</div>` : ''}</div>${s.virou ? `<div class="ce-notas">${[['Errei', 'btn-danger'], ['Difícil', 'btn-sec'], ['Bom', 'btn-primary'], ['Fácil', 'btn-sec']].map(([l, k], i) => `<button class="${k}" onclick="ceNota(${i})">${l}<small>${d(i)}</small></button>`).join('')}</div>` : '<button class="btn-primary" style="width:100%;justify-content:center" onclick="ceVirar()">Mostrar resposta</button>'}`;
}

/* ================= ABA RELÂMPAGO ================= */
function ceJogos(db) {
  if (CE.rl) return ceRaio(db);
  const rec = ceVer(CE.top).j[CE.top + '-raio'];
  return `<div class="card ce-rl"><div class="ce-gic">⚡</div><h3>Relâmpago</h3><p style="margin:8px auto 14px;max-width:440px;line-height:1.6">60 segundos, uma decisão por vez. Errou? O relógio para e você vê o porquê.</p><p class="mu" style="margin-bottom:16px">${rec ? `🏆 Seu recorde: <b>${rec.ok} acerto${rec.ok === 1 ? '' : 's'}</b>` : 'Ainda sem recorde'}</p><button class="btn-primary" onclick="ceRaioIni()">Começar →</button></div>`;
}

/* ----- Relâmpago: reaproveita os itens dos jogos do resumo ----- */
const CE_RAIO_MS = 60000; let ceRaioTmr = 0;
function ceEmbaralha(a) { for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; }
function ceRaioItens(db) {
  const l = [];
  (db.jogos || []).forEach(g => g.itens.forEach(it => {
    if (g.op && g.op.length < 4) l.push({ t: g.t, q: it.q, op: g.op, r: it.r, e: it.e });
    if (g.tipo === 'caca') { const certa = Math.random() < .5; l.push({ t: 'Certo ou errado?', q: certa ? it.q.replace(/\[.+?\]/, it.c) : it.q.replace(/[\[\]]/g, ''), op: ['Certo', 'Errado'], r: certa ? 0 : 1, e: it.e }); }
  }));
  return ceEmbaralha(l);
}
function ceRaioIni() { CE.rl = { l: ceRaioItens(CENTRAL_DB[CE.top]), i: 0, ok: 0, n: 0, seq: 0, melhor: 0, resta: CE_RAIO_MS, t0: Date.now(), erro: null, fim: false }; clearInterval(ceRaioTmr); ceRaioTmr = setInterval(ceRaioTick, 200); render(); }
function ceRaioResta() { const r = CE.rl; return Math.max(0, r.resta - (r.erro === null && !r.fim ? Date.now() - r.t0 : 0)); }
function ceRaioTick() {
  const r = CE.rl; if (!r || r.fim) { clearInterval(ceRaioTmr); return; }
  if (UI.page !== 'central') { CE.rl = null; clearInterval(ceRaioTmr); return; }
  const ms = ceRaioResta(); if (!ms) { ceRaioFim(); return; }
  const a = $('ceRt'), b = $('ceRb'); if (a) a.textContent = Math.ceil(ms / 1000) + 's'; if (b) { b.style.width = ms / CE_RAIO_MS * 100 + '%'; b.style.background = ms < 10000 ? 'var(--danger)' : ''; }
}
function ceRaioFim() {
  const r = CE.rl; r.resta = ceRaioResta(); r.fim = true; clearInterval(ceRaioTmr);
  const p = ceProg(CE.top).j, k = CE.top + '-raio', ant = (p[k] || {}).ok || 0; r.novo = r.ok > ant;
  if (r.n) { p[k] = { ok: Math.max(ant, r.ok), n: r.n, t: Date.now() }; save(); }
  render();
}
function ceRaioResp(v) {
  const r = CE.rl; if (!r || r.fim || r.erro !== null) return;
  if (!ceRaioResta()) { ceRaioFim(); return; }
  r.n++;
  if (v === r.l[r.i].r) { r.ok++; r.seq++; r.melhor = Math.max(r.melhor, r.seq); r.i++; if (r.i >= r.l.length) { ceRaioFim(); return; } }
  else { r.resta = ceRaioResta(); r.erro = v; r.seq = 0; }
  simRenderKeepScroll();
}
function ceRaioSegue() { const r = CE.rl; if (!r || r.erro === null) return; r.erro = null; r.i++; r.t0 = Date.now(); if (r.i >= r.l.length) ceRaioFim(); else simRenderKeepScroll(); }
function ceRaio() {
  const r = CE.rl;
  if (r.fim) return `<div class="card ce-rl"><div class="ce-gic">${r.novo ? '🏆' : '⚡'}</div><h3>${r.novo ? 'Novo recorde!' : 'Fim da rodada!'}</h3><p class="ce-rq">${r.ok} acerto${r.ok === 1 ? '' : 's'} em ${r.n} resposta${r.n === 1 ? '' : 's'}</p><p>🔥 Maior sequência: <b>${r.melhor}</b></p><div class="head-actions" style="justify-content:center;flex-wrap:wrap"><button class="btn-primary" onclick="ceRaioIni()">Mais uma rodada</button><button class="btn-sec" onclick="CE.rl=null;render()">Voltar</button></div></div>`;
  const it = r.l[r.i], ms = ceRaioResta(), er = r.erro !== null;
  return `<div class="card ce-rl"><div class="ce-sesh"><span>✅ <b>${r.ok}</b> · 🔥 <b>${r.seq}</b></span><b id="ceRt">${Math.ceil(ms / 1000)}s</b></div><div class="sim-prog"><div id="ceRb" style="width:${ms / CE_RAIO_MS * 100}%"></div></div>
  <p class="mu" style="margin-top:22px">${it.t}</p><p class="ce-rq">${it.q}</p><div class="ce-r2">${it.op.map((o, x) => `<button type="button" class="ce-op ${er ? (x === it.r ? 'ok' : 'bad') : ''}" ${er ? 'disabled' : ''} onclick="ceRaioResp(${x})">${esc(o)}</button>`).join('')}</div>
  ${er ? `<div class="ce-com bad" style="text-align:left"><b>❌ Resposta: ${esc(it.op[it.r])}.</b><p>${it.e}</p></div><button class="btn-primary" onclick="ceRaioSegue()">Continuar ▶️</button>` : ''}</div>`;
}

(() => {
  const st = document.createElement('style');
  st.textContent = `.ce-banca{display:flex;align-items:center;gap:8px;font-size:.84rem;font-weight:600;white-space:nowrap}.ce-banca select{width:auto;min-width:170px}
.ce-txt{line-height:1.6;font-size:.92rem}.ce-txt h3{margin-bottom:10px}.ce-txt ul,.ce-txt ol{padding-left:22px;margin:6px 0 10px}.ce-txt li{margin-bottom:6px}.ce-txt p{margin:6px 0}.ce-tw{overflow-x:auto;margin:8px 0}.ce-tw th{white-space:normal}@media(max-width:700px){.ce-tw table{font-size:.78rem}.ce-tw th,.ce-tw td{padding:8px 4px;hyphens:auto}.ce-tw th{letter-spacing:0;font-size:.64rem}}.ce-tw td{vertical-align:top;white-space:normal}
.ce-meu{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-top:1px solid var(--border);font-size:.9rem;line-height:1.55}.ce-meu details{flex:1;min-width:0}.ce-meu summary{cursor:pointer}.ce-meu details>div{margin-top:8px;padding:8px 12px;border-left:3px solid var(--accent)}.ce-meu small{white-space:nowrap;color:var(--text-muted)}
.ce-sesh{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.ce-card{padding:34px 22px;text-align:center;font-size:1.08rem;line-height:1.65}.ce-f,.ce-v{display:table;margin:0 auto;text-align:left}.ce-sesh+.sim-prog{margin-bottom:14px}.container>.hint{margin:0 0 14px}.ce-card hr{border:0;border-top:1px solid var(--border);margin:20px 0}
.ce-notas{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.ce-notas button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:10px 4px}.ce-notas small{font-weight:400;opacity:.8}
.ce-op{display:flex;gap:10px;text-align:left;padding:11px 14px;border:1px solid var(--border);border-radius:10px;background:var(--bg-input);color:var(--text-main);font:inherit;font-size:.92rem;line-height:1.5;cursor:pointer}.ce-op:not(:disabled):hover{border-color:var(--accent)}.ce-op:disabled{cursor:default}.ce-op.ok{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--bg-card))}.ce-op.bad{border-color:var(--danger);background:color-mix(in srgb,var(--danger) 14%,var(--bg-card))}.ce-op.off{opacity:.8}.ce-op small{display:block;margin-top:4px;color:var(--text-muted)}
.ce-com{border-left:3px solid var(--ok);padding:10px 14px;margin-bottom:14px;background:var(--bg-input);border-radius:0 10px 10px 0;line-height:1.6}.ce-com.bad{border-left-color:var(--danger)}.ce-com p{margin-top:6px}
.ce-bizu{margin:12px 0;padding:10px 14px;border-radius:10px;border:1px solid color-mix(in srgb,var(--warning) 45%,transparent);background:color-mix(in srgb,var(--warning) 12%,var(--bg-card))}
.ce-fixar{display:flex;align-items:center;gap:14px;width:100%;max-width:460px;margin-top:14px;padding:12px 16px;border:1px solid color-mix(in srgb,var(--primary) 45%,transparent);border-radius:14px;background:color-mix(in srgb,var(--primary) 9%,var(--bg-card));color:var(--text-main);font:inherit;text-align:left;cursor:pointer;transition:border-color .15s,background-color .15s}.ce-fixar:hover{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 16%,var(--bg-card))}.ce-fixar span:nth-child(1){font-size:1.4rem}.ce-fixar span:nth-child(2){flex:1}.ce-fixar small{display:block;color:var(--text-muted);font-size:.8rem}
.ce-palco{max-width:640px;margin:0 auto;padding:10px 0 4px;text-align:center}.ce-palco .ce-rq{margin:8px 0 22px;min-height:3em;display:flex;align-items:center;justify-content:center}.ce-pts{display:flex;justify-content:center;gap:7px;margin-bottom:18px}.ce-pts i{width:28px;height:5px;border-radius:9px;background:color-mix(in srgb,var(--text-main) 16%,transparent)}.ce-pts i.ok{background:var(--ok)}.ce-pts i.bad{background:var(--danger)}
.ce-tiles{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}.ce-tile{flex:0 1 200px;min-height:58px;padding:10px 12px;border:1.5px solid var(--border);border-radius:14px;background:var(--bg-input);color:var(--text-main);font:inherit;font-size:.95rem;font-weight:600;cursor:pointer;transition:transform .1s,border-color .15s}.ce-tiles.duas .ce-tile{flex:1 1 0;min-height:68px;font-size:1.05rem}.ce-tile:not(:disabled):hover{border-color:var(--primary);transform:translateY(-2px)}.ce-tile:disabled{cursor:default}.ce-tile.ok{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 22%,var(--bg-card))}.ce-tile.bad{border-color:var(--danger);background:color-mix(in srgb,var(--danger) 20%,var(--bg-card))}.ce-tile.off{opacity:.35}
.ce-fb{min-height:104px;padding-top:16px}.ce-fb p{margin-bottom:12px}.ce-fb .ok{color:var(--ok)}.ce-fb .bad{color:var(--danger)}.ce-link{border:0;background:none;color:var(--text-muted);font:inherit;font-size:.82rem;cursor:pointer;padding:6px}.ce-link:hover{color:var(--text-main)}
.ce-rever{text-align:left;margin:14px 0;padding:12px 16px;border-radius:12px;background:var(--bg-input)}.ce-rever small{display:block;color:var(--text-muted)}.ce-pes{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:16px}
.ce-palco .ce-fr{display:block;line-height:2}.ce-fr button{background:none;border:0;border-radius:6px;color:inherit;font:inherit;padding:1px 3px;cursor:pointer}.ce-fr button:hover{background:color-mix(in srgb,var(--primary) 28%,transparent)}.ce-fr s{color:var(--danger)}.ce-fr u{text-decoration-color:var(--danger)}.ce-fr b{color:var(--ok)}@media(max-width:560px){.ce-tile{flex:1 1 42%}}
.ce-gic{font-size:2.2rem;line-height:1.2}
.ce-rl{text-align:center;max-width:680px;margin:0 auto}.ce-rq{font-size:1.25rem;font-weight:600;line-height:1.5;margin:10px 0 20px}.ce-r2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}.ce-r2 .ce-op{justify-content:center;padding:18px 8px;font-size:1.05rem;font-weight:700}
.ce-esc{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0 16px}.ce-esc button{display:flex;align-items:center;gap:12px;padding:14px;border:1.5px solid var(--border);border-radius:14px;background:var(--bg-input);color:var(--text-main);font:inherit;text-align:left;cursor:pointer}.ce-esc button:hover,.ce-esc .on{border-color:var(--primary)}.ce-esc .on{background:color-mix(in srgb,var(--primary) 12%,var(--bg-card))}.ce-esc span:nth-child(1){font-size:1.3rem}.ce-esc span:nth-child(2){flex:1;min-width:0}.ce-esc small{display:block;color:var(--text-muted);font-size:.78rem;line-height:1.35}.ce-esc strong{font-size:1.35rem}
.ce-q{max-width:860px;margin:0 auto}.ce-q .ce-pts{margin:4px 0 14px}.ce-pts i.on{background:var(--primary)}.ce-q .ce-pts i{flex:1;max-width:60px}.ce-q>.card{padding:0;overflow:hidden}
.ce-qh{display:flex;align-items:center;gap:14px;padding:14px 24px;border-bottom:1px solid var(--border);background:color-mix(in srgb,var(--text-main) 4%,transparent)}.ce-qh>strong{font-size:1.7rem;line-height:1;color:var(--primary)}.ce-qh small{display:block;color:var(--text-muted);font-size:.78rem}.ce-pl{display:flex;align-items:center;gap:12px;margin-left:auto;font-size:.88rem;font-weight:600;white-space:nowrap}
.ce-enun{padding:24px 24px 20px;font-size:1.06rem;line-height:1.75}.ce-enun s{color:var(--danger)}.ce-enun .ce-cor{color:var(--ok)}
.ce-ops{display:flex;flex-direction:column;gap:6px;padding:0 14px 18px}.ce-ops.duas{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 24px 22px}.ce-q .ce-op{align-items:flex-start;gap:14px;padding:11px 10px;border:1.5px solid transparent;border-radius:12px;background:none;font-size:.97rem;line-height:1.6}.ce-q .duas .ce-op{align-items:center;padding:14px;border-color:var(--border);font-weight:600}
.ce-q .ce-op i{flex:none;display:grid;place-items:center;width:30px;height:30px;border:1.5px solid color-mix(in srgb,var(--text-main) 35%,transparent);border-radius:50%;font-style:normal;font-size:.84rem;font-weight:700}.ce-q .ce-op>span{flex:1;padding-top:3px}.ce-q .duas .ce-op>span{padding:0}.ce-q .ce-op:not(:disabled):hover{border-color:transparent;background:color-mix(in srgb,var(--text-main) 6%,transparent)}.ce-q .duas .ce-op:not(:disabled):hover{border-color:var(--primary)}
.ce-q .ce-op.sel,.ce-q .ce-op.sel:not(:disabled):hover{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 12%,var(--bg-card))}.ce-q .ce-op.sel i{background:var(--primary);border-color:var(--primary);color:var(--on-primary)}.ce-q .ce-op.ok{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--bg-card))}.ce-q .ce-op.ok i{background:var(--ok);border-color:var(--ok);color:var(--bg-card)}.ce-q .ce-op.bad{border-color:var(--danger);background:color-mix(in srgb,var(--danger) 13%,var(--bg-card))}.ce-q .ce-op.bad i{background:var(--danger);border-color:var(--danger);color:#fff}.ce-q .ce-op.off{opacity:1}.ce-q .ce-op.off i{opacity:.55}
.ce-op em{font-style:normal;font-size:.72rem;font-weight:700;white-space:nowrap;margin-left:4px}.ce-op.ok em{color:var(--ok)}.ce-op.bad em{color:var(--danger)}.ce-q .ce-op small{font-size:.86rem;line-height:1.5}
.ce-pq{margin:0 24px 20px;padding:14px 18px;border-radius:12px;background:color-mix(in srgb,var(--ok) 10%,var(--bg-card));line-height:1.65}.ce-pq.bad{background:color-mix(in srgb,var(--warning) 11%,var(--bg-card))}.ce-pq>b{display:block;margin-bottom:4px}.ce-pq.ok>b{color:var(--ok)}
.ce-qf{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:14px 24px;border-top:1px solid var(--border)}.ce-qf button:disabled,.ce-esc+button:disabled{opacity:.45;cursor:not-allowed}
.ce-pg{margin-top:10px;padding-top:10px;border-top:1px solid color-mix(in srgb,var(--text-main) 12%,transparent)}.ce-fts{margin:0 24px 20px;font-size:.9rem}.ce-fts>b{font-size:.86rem}.ce-ft{margin:8px 0;padding:10px 16px;border-left:3px solid color-mix(in srgb,var(--text-main) 28%,transparent);background:color-mix(in srgb,var(--text-main) 4%,transparent);border-radius:0 10px 10px 0;line-height:1.65}.ce-ft p{margin:0 0 4px}.ce-ft a{color:var(--accent)}.ce-ft small{font-size:.8rem;color:var(--text-muted)}.ce-fts summary,.ce-lei summary{cursor:pointer}.ce-fts summary{font-size:.84rem;color:var(--text-muted);padding:4px 0}
.ce-sb{margin-top:16px;padding-top:14px;border-top:1px solid var(--border);line-height:1.6}.ce-sb p{margin:0 0 10px}.ce-sb small{display:block;margin-top:8px}.ce-sb.ok{padding:14px 16px;margin-bottom:16px;border:1px solid var(--ok);border-radius:12px;background:color-mix(in srgb,var(--ok) 10%,var(--bg-card))}.ce-sels{display:flex;flex-wrap:wrap;gap:10px 16px}.ce-subs{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.ce-ini{margin:0 0 12px;padding:12px 16px;border-radius:12px;background:color-mix(in srgb,var(--ok) 10%,var(--bg-card))}
.ce-tp{display:flex;align-items:center;gap:12px;width:100%;padding:13px 8px;border:0;border-top:1px solid var(--border);background:none;color:var(--text-main);font:inherit;text-align:left}.ce-tp:first-of-type{margin-top:8px}button.ce-tp{cursor:pointer}button.ce-tp:hover{background:color-mix(in srgb,var(--primary) 9%,transparent)}.ce-tp>span{flex:1;min-width:0}.ce-tp small{display:block;color:var(--text-muted);font-size:.82rem;line-height:1.45}.ce-tp em,.ce-tp i{font-style:normal;white-space:nowrap}.ce-tp i{font-size:.82rem;color:var(--text-muted)}button.ce-tp i{color:var(--primary);font-weight:600}div.ce-tp>span b{font-weight:500;color:var(--text-soft)}
.ce-nvc{border-color:color-mix(in srgb,var(--primary) 55%,var(--border))}.ce-nvc>p{margin:8px 0 14px;line-height:1.6;max-width:760px}.ce-nvc>.hint{margin:10px 0 0}.ce-nvr{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:16px}.ce-nvr>div{padding:12px 14px;border-radius:12px;border-top:3px solid var(--accent);background:var(--bg-input);font-size:.88rem;line-height:1.55}.ce-nvr>.ok{border-color:var(--ok)}.ce-nvr>.warn{border-color:var(--warning)}.ce-nvr>.bad{border-color:var(--danger)}.ce-nvr b span{color:var(--text-muted)}.ce-nvr ul{list-style:none;margin:6px 0 0;padding:0}.ce-nvr li{padding:3px 0}.ce-nvr button{border:0;padding:0;background:none;color:var(--accent);font:inherit;text-align:left;cursor:pointer}
.ce-nvq{text-align:center;font-size:1.2rem;font-weight:600;min-height:9.5em;display:flex;align-items:center;justify-content:center}.ce-nvb{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 24px}.ce-nvb .ce-tile{min-height:68px;font-size:1.05rem}.ce-nvn{display:block;margin:12px auto 18px;font-size:.92rem;padding:8px 18px}
.ce-lei{margin:12px 0;padding:10px 16px;border:1px solid var(--border);border-radius:10px}.ce-lei summary small{color:var(--text-muted);margin-left:4px}.ce-pt{display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--border)}.ce-pt:first-of-type{margin-top:8px}.ce-pt span{flex:1}.ce-pt small{display:block;color:var(--text-muted);font-size:.82rem}.ce-pt strong{white-space:nowrap}
@media(max-width:640px){.ce-tp{flex-wrap:wrap;gap:6px 10px}.ce-tp>span{flex:1 1 100%}.ce-nvb{padding:0 16px}.ce-nvq{font-size:1.08rem}.ce-fts{margin:0 16px 16px}.ce-esc{grid-template-columns:1fr}.ce-qh{padding:12px 16px;gap:10px;flex-wrap:wrap}.ce-enun{padding:18px 16px 14px;font-size:1rem}.ce-ops{padding:0 6px 14px}.ce-ops.duas{padding:0 16px 18px}.ce-pq{margin:0 16px 16px}.ce-qf{padding:12px 16px}}`;
  document.head.appendChild(st);
  PAGES.central = pageCentral;
})();
