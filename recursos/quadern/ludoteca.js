/* Ludoteca històrica · motor comú. Les preguntes de cada tema són a sala-X/taller/ludoteca/.
   #tema            els jocs d'un tema
   #tema/joc/nivell una partida (nivell 1, 2 o 3)
   Cada partida té 4 preguntes. Primer surten les que l'alumne encara no ha vist en aquest navegador. No es desa cap nom ni s'envia res. */
(() => {
'use strict'
const T = [], NIVELLS = ['Principiant', 'Avançat', 'Expert'], PER = 4
let IMG = {}, TAU = {}, arrel, P
window.Ludoteca = { tema: (m, b) => T.push({ ...m, banc: b }), materials: (i, t) => { IMG = i; TAU = t }, temes: T, obre, genera: (t, n) => carta(t, n) }
const $ = s => arrel.querySelector(s), $$ = s => [...arrel.querySelectorAll(s)]
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
const barreja = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
const fmt = n => n.toLocaleString('ca-ES')

/* ---------- Memòria del navegador: preguntes vistes i millor nota ---------- */
const CLAU = 'taller:sala-1:ludoteca'
let mem = {}
const llegeix = () => { try { mem = JSON.parse(localStorage.getItem(CLAU)) || {} } catch { mem = {} } }
const desa = () => { try { localStorage.setItem(CLAU, JSON.stringify(mem)) } catch {} }
const lloc = (t, j, n) => mem[`${t}/${j}/${n}`] ||= { vistes: [], nota: null }

/* ---------- «Cartes sense data»: preguntes generades amb els fets de cada tema ---------- */
const tria = (n, k) => barreja([...Array(n).keys()]).slice(0, k).sort((a, b) => a - b)
function carta(t, n) {
  const F = t.banc.cartes.fets, linia = i => i.map(k => `${F[k][0]}: ${F[k][1]}.`).join(' '), N = F.length
  if (n === 1) {
    const a = 3 + Math.floor(Math.random() * (N - 4)), abans = barreja([...Array(a).keys()]).slice(0, 3), despres = a + 1 + Math.floor(Math.random() * Math.min(3, N - a - 1))
    return { id: `1-${a}`, carta: [`«T’escric amb la notícia fresca: ${min(F[a][1])}.»`], q: 'La carta explica un fet acabat de passar. Quin d’aquests altres fets no pot conèixer encara l’autora?', c: F[despres][1], w: abans.map(k => F[k][1]), e: 'Ordena’ls: ' + linia([...abans, a, despres].sort((x, y) => x - y)) }
  }
  if (n === 2) {
    let i; do i = tria(N, 4); while (i.some((x, k) => k && F[x][0] - F[i[k - 1]][0] < 3))
    const mostra = barreja(i), num = p => p.map(x => mostra.indexOf(x) + 1).join(' → '), bona = num(i), w = new Set()
    const gira = (p, k) => { const r = [...p]; [r[k], r[k + 1]] = [r[k + 1], r[k]]; return r }
    const a = gira(i, Math.floor(Math.random() * 3)); w.add(num(a)); let tomb = 0
    while (w.size < 3 && tomb++ < 60) { const x = num(w.size < 2 ? gira(a, Math.floor(Math.random() * 3)) : barreja(i)); if (x !== bona) w.add(x) }
    return { id: `2-${i}`, carta: mostra.map((k, x) => `<b>${x + 1}.</b> ${F[k][1]}`), llista: true, q: 'Quatre notes han caigut de la carpeta. Quin és l’ordre correcte, de la més antiga a la més recent?', c: bona, w: [...w], e: 'De la més antiga a la més recent: ' + linia(i) }
  }
  let i; do i = tria(N, 4); while (i.some((x, k) => k && F[x][0] - F[i[k - 1]][0] < 3))
  const [a, b, c, d] = i.map(k => F[k][0]), int = (x, y) => `Entre ${x} i ${y}`, sap = barreja([i[0], i[1]]), ignora = barreja([i[2], i[3]])
  return { id: `3-${i}`, carta: [`<b>L’autora ja ho sap</b><br>${sap.map(k => F[k][1] + '.').join('<br>')}`, `<b>No en diu res, i li hauria interessat</b><br>${ignora.map(k => F[k][1] + '.').join('<br>')}`], q: 'Quin és l’interval més probable per datar la carta?', c: int(b, c), w: [int(a, b), int(c, d), Math.random() < .5 ? int(a, c) : int(b, d)], e: `La carta és posterior al fet més recent que coneix (${b}) i probablement anterior al primer que ignora (${c}). ${linia(i)}` }
}
const PROPIS = /^(Petrarca|Crisoloras|Valla|Pico|Maquiavel|More|Copèrnic|Roma|Galileu|Ghiberti|Brunelleschi|Cosme|Francesco|Carles|Leonardo|Miquel|Jan|Luter|Calví|John|Pau|Francesc|Enric|Lluís)/
const min = s => PROPIS.test(s) ? s : s[0].toLowerCase() + s.slice(1)

/* ---------- Una partida ---------- */
function nova(t, j, n) {
  const m = lloc(t.id, j.id, n); let q
  if (j.id === 'cartes') { q = []; let v = 0; while (q.length < PER && v++ < 400) { const x = carta(t, n); if (!q.some(y => y.id === x.id) && (v > 200 || !m.vistes.includes(x.id))) q.push(x) } }
  else {
    const b = t.banc[j.id][n - 1], tot = b.map((_, i) => i); let lliures = barreja(tot.filter(i => !m.vistes.includes(i)))
    if (lliures.length < PER) { const falten = barreja(tot.filter(i => !lliures.includes(i))).slice(0, PER - lliures.length); m.vistes = [...lliures]; lliures = [...lliures, ...falten]; m.vistes = [] }
    q = lliures.slice(0, PER).map(i => ({ ...b[i], id: i }))
  }
  return { t, j, n, k: 0, q: q.map(x => ({ ...x, op: barreja([x.c, ...x.w]), r: null })) }
}

/* ---------- Pantalles ---------- */
const barra = extra => `<header class="barra"><nav aria-label="On soc"><a href="../../">Museu</a><a href="../#top">Sala 1</a><a href="./#">Taller de repàs</a><a href="./#ludoteca">Ludoteca</a>${extra || ''}</nav><button type="button" class="lletra-b" aria-pressed="${document.documentElement.classList.contains('lletra-clara')}">Lletra més clara</button></header>`
const pagines = (e, d, c) => `<main><div class="llibreta ${c}"><section class="full esquerra">${e}</section><section class="full dreta">${d}</section></div></main>`
const dib = (n, c = '') => `<img class="dib ${c}" src="imatges/tinta/${n}.webp" alt="">`
const nota = x => x === null ? '' : `<span class="mn">${fmt(x)}</span>`
function pTema(t) {
  const joc = (j, i) => `<article class="joc-l">${dib(j.dib)}<div><h2>${i + 1}. ${j.nom}</h2><p>${j.que}</p><ul class="nivells">${NIVELLS.map((n, k) => { const m = lloc(t.id, j.id, k + 1).nota; return `<li><a class="n${k + 1}" href="#${t.id}/${j.id}/${k + 1}">${n}${m === null ? '' : `<span class="mn">${fmt(m)}</span>`}<span class="ocult"> de ${j.nom}${m === null ? '' : ', millor nota ' + fmt(m) + ' sobre 10'}</span></a></li>` }).join('')}</ul></div></article>`
  return pagines(`<header class="cap-l"><div><p class="mida-petita">Ludoteca històrica</p><h1 tabindex="-1"><mark class="s-${t.color}">${t.nom}</mark></h1><p>${t.frase}</p></div>${dib(t.dib)}</header>
<div class="guia-l"><h2>Què has de fer?</h2><ol><li>Tria un joc i comença pel nivell <b>Principiant</b>.</li><li>Respon quatre preguntes. Prem <b>Comprova</b> i llegeix l’explicació.</li><li>Mira la nota. Si vas bé, puja de nivell. Si no, torna-hi: les preguntes canvien.</li></ol><p>La llargada de les respostes no és cap pista. Aquí cal llegir i pensar.</p>
<div class="recorda-l"><p>La millor nota de cada nivell es guarda en aquest navegador. No s’envia enlloc.</p><p>Hi pots jugar tantes vegades com vulguis. Vols molt bona nota? Repassa, torna-hi i millora-la!</p></div></div>
${(t.presentacions || []).length ? `<nav class="pres-l" aria-label="Presentacions"><h2>Repassa abans de jugar</h2><ul>${t.presentacions.map(p => `<li><a href="${p[1]}" target="_blank" rel="noopener">${p[0]}<span class="ocult"> (s’obre en una pestanya nova)</span></a></li>`).join('')}</ul></nav>` : ''}${joc(t.jocs[0], 0)}`,
  t.jocs.slice(1).map((j, i) => joc(j, i + 1)).join(''), 'tema-l')
}
const taula = k => { const x = TAU[k]; return `<table><caption>${x.titol}</caption><thead><tr>${x.files[0].map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${x.files.slice(1).map(f => `<tr>${f.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table>` }
const prova = q => q.i ? `<figure class="obra"><button type="button" data-amplia="${q.i}"><img src="ludoteca/img/${q.i}.webp" alt="${IMG[q.i].alt}"><span>Amplia</span></button><figcaption>${IMG[q.i].peu}</figcaption></figure>` : q.t ? taula(q.t) : q.carta ? `<div class="carta">${q.llista ? `<ol>${q.carta.map(x => `<li>${x}</li>`).join('')}</ol>` : q.carta.map(x => `<p>${x}</p>`).join('')}</div>` : ''
function pPregunta() {
  const { t, j, n, k, q } = P, x = q[k], fet = x.r !== null, be = x.r === x.c, p = prova(x)
  return pagines(`<p class="fil"><a href="#${t.id}">← ${t.nom}</a> <span>${j.nom}</span> <b class="n${n}">${NIVELLS[n - 1]}</b></p>
<p class="punts" aria-label="Pregunta ${k + 1} de ${PER}">${q.map((y, i) => `<i class="${y.r === null ? i === k ? 'ara' : '' : y.r === y.c ? 'be' : 'mal'}"></i>`).join('')}<span>Pregunta ${k + 1} de ${PER}</span></p>
${p}<h1 tabindex="-1" class="enunciat ${p ? '' : 'gran'}">${esc(x.q)}</h1>${p ? '' : dib('ludoteca-passatemps', 'fons-dib')}`,
  `<form class="opcions-l"><fieldset ${fet ? 'disabled' : ''}><legend>Tria una resposta</legend>${x.op.map((o, i) => `<label class="${fet ? o === x.c ? 'bona' : o === x.r ? 'dolenta' : 'altra' : ''}"><input type="radio" name="r" value="${i}" ${o === x.r ? 'checked' : ''}><b aria-hidden="true">${'ABCD'[i]}</b><span>${esc(o)}${fet && o === x.c ? '<em>Resposta correcta</em>' : fet && o === x.r ? '<em>La teva resposta</em>' : ''}</span></label>`).join('')}</fieldset>
${fet ? `<div class="correccio-l ${be ? 'be' : 'mal'}" role="status" tabindex="-1"><h2>${be ? 'Correcte' : 'No és aquesta'}</h2><p>${esc(x.e)}</p></div><button type="button" class="boto" data-seg>${k + 1 < PER ? 'Pregunta següent' : 'Mira el resultat'}</button>` : '<p class="tria-una" role="status"></p><button class="boto">Comprova</button>'}</form>`, 'partida')
}
function pFinal() {
  const { t, j, n, q } = P, be = q.filter(x => x.r === x.c).length, x = be * 10 / PER, seg = n < 3 ? `<a class="boto" href="#${t.id}/${j.id}/${n + 1}">Puja a ${NIVELLS[n]}</a>` : `<a class="boto" href="#${t.id}">Tria un altre joc</a>`
  const torna = `<button type="button" class="boto" data-torna>Torna-hi amb preguntes noves</button>`
  return pagines(`<p class="fil"><a href="#${t.id}">← ${t.nom}</a> <span>${j.nom}</span> <b class="n${n}">${NIVELLS[n - 1]}</b></p><h1 tabindex="-1">Resultat</h1>
<p class="nota-l"><svg viewBox="0 0 120 90" preserveAspectRatio="none" aria-hidden="true"><path d="M70 7C38 2 9 20 8 47C7 73 38 86 68 82C98 78 115 60 110 37C105 16 78 6 48 12"/></svg><b>${fmt(x)}</b><small>sobre 10</small></p>
<p>Has encertat ${be} de ${PER} preguntes. La teva millor nota en aquest nivell és un ${fmt(lloc(t.id, j.id, n).nota)}.</p><p>${x >= 7.5 ? n < 3 ? 'Ja pots pujar de nivell.' : 'Domines el nivell més difícil d’aquest joc.' : 'Llegeix les explicacions i torna-hi. Les preguntes canviaran.'}</p>
<div class="accions">${x >= 7.5 ? seg + torna : torna + `<a class="boto clar" href="#${t.id}">Tria un altre joc</a>`}</div>`,
  `<h2 class="subt">Repassa les respostes</h2><ol class="repas-l">${q.map(y => `<li class="${y.r === y.c ? 'be' : 'mal'}"><p>${esc(y.q)}</p><p class="sol">${esc(y.c)}</p><details ${y.r === y.c ? '' : 'open'}><summary>Per què?</summary><p>${esc(y.e)}</p></details></li>`).join('')}</ol>`, 'final-l')
}
function pInici() {
  const f = t => `<article class="t-ini">${dib(t.dib)}<div><h2><mark class="s-${t.color}">${t.nom}</mark></h2><p>${t.frase}</p><a class="boto" href="#${t.id}">Obre els jocs ${t.de}</a></div></article>`
  return pagines(`<h1 tabindex="-1">Ludoteca històrica</h1>${T.slice(0, 2).map(f).join('')}`, T.slice(2).map(f).join(''), 'inici-l')
}

function pinta(h, extra, focus = 'h1') { arrel.innerHTML = barra(extra) + h
  $('.lletra-b').onclick = e => { const v = document.documentElement.classList.toggle('lletra-clara'); e.currentTarget.setAttribute('aria-pressed', v); try { localStorage.setItem('taller:lletra-clara', v ? '1' : '0') } catch {} }
  $$('[data-amplia]').forEach(b => b.onclick = () => amplia(b.dataset.amplia))
  if (pinta.feta && focus) $(focus)?.focus({ preventScroll: focus === 'h1' }); pinta.feta = true }
function amplia(k) { const d = document.createElement('dialog'); d.className = 'amplia'; d.innerHTML = `<button type="button">Tanca</button><img src="ludoteca/img/${k}.webp" alt="${IMG[k].alt}"><p>${IMG[k].peu}</p>`; document.body.append(d); d.onclick = e => { if (e.target === d || e.target.tagName === 'BUTTON') d.close() }; d.onclose = () => d.remove(); d.showModal() }
function pregunta(focus) {
  pinta(pPregunta(), '', focus); const x = P.q[P.k], f = $('form')
  if (x.r === null) f.onsubmit = e => { e.preventDefault(); const r = f.querySelector(':checked'); if (!r) { $('.tria-una').textContent = 'Primer tria una resposta.'; return }
    x.r = x.op[+r.value]; const m = lloc(P.t.id, P.j.id, P.n); if (!m.vistes.includes(x.id)) m.vistes.push(x.id); if (P.j.id === 'cartes') m.vistes = m.vistes.slice(-60); desa(); pregunta('.correccio-l') }
  else $('[data-seg]').onclick = () => { if (++P.k < PER) { pregunta('h1'); scrollTo(0, 0) } else final() }
}
function final() { const x = P.q.filter(y => y.r === y.c).length * 10 / PER, m = lloc(P.t.id, P.j.id, P.n); m.nota = Math.max(m.nota ?? 0, x); desa(); P.acabada = true
  pinta(pFinal(), ''); scrollTo(0, 0); $('[data-torna]').onclick = () => { P = nova(P.t, P.j, P.n); pregunta('h1'); scrollTo(0, 0) } }
function visita() {
  const [a, b, c] = location.hash.slice(1).split('/'), t = T.find(x => x.id === a), j = t && t.jocs.find(x => x.id === b), n = +c
  if (j && n >= 1 && n <= 3) { P = nova(t, j, n); document.title = `${j.nom} · ${NIVELLS[n - 1]}`; pregunta('h1') }
  else if (t) { document.title = `Ludoteca · ${t.nom}`; pinta(pTema(t)) } else { document.title = 'Ludoteca històrica · Sala 1'; pinta(pInici()) }
  scrollTo(0, 0)
}
function obre() { arrel = document.getElementById('ludoteca'); llegeix()
  try { if (localStorage.getItem('taller:lletra-clara') === '1') document.documentElement.classList.add('lletra-clara') } catch {}
  if (!location.hash) { const v = new URLSearchParams(location.search).get('tema'); if (T.some(t => t.id === v)) history.replaceState(null, '', location.pathname + '#' + v) }
  addEventListener('hashchange', visita); visita() }
})()
