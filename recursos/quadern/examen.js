/* POSA'T A PROVA · motor comú a totes les sales.
   Cada sala té, a sala-X/taller/prova/: configuracio.js (pesos i continguts), preguntes.js i exercicis.js (els bancs).
   Tot es fa al navegador: no s'envia res enlloc i els noms no es desen (l'historial es guarda amb un codi que no es pot llegir).
   Punts en centèsimes: l'examen suma sempre 1000, que són 10 punts. */
(() => {
'use strict'
let S = {}, IMG = {}, arrel, K = '', H = null, E = null, vista = '', plana = 0
const B = { textos: [], breus: [], afirmacions: [], relaciona: [], taules: [], test: [], fonts: [], casos: [] }
const $ = s => arrel.querySelector(s), $$ = s => [...arrel.querySelectorAll(s)]
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f·]/g, '').replace(/[’'`´]/g, ' ').replace(/[^a-z0-9ñç]+/g, ' ').trim()
const slug = s => norm(s).replace(/ /g, '-')
const barreja = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
const nota = c => (Math.round(c) / 100).toLocaleString('ca-ES', { maximumFractionDigits: 2 })
const punts = c => nota(c) + (c === 100 ? ' punt' : ' punts')

/* ---------- Els vuit exercicis ---------- */
const EX = [
  { k: 'textos', n: 1, q: 10, p: 15, tit: 'Completa el text' },
  { k: 'breus', n: 5, q: 1, p: 20, tit: 'Respon amb poques paraules', ajuda: 'Escriu només la resposta. No cal fer cap frase.' },
  { k: 'afirmacions', n: 5, q: 1, p: 30, tit: 'Detecta i corregeix els errors', ajuda: 'Digues si cada frase és correcta. Si no ho és, tria la part equivocada i escriu només les paraules que hi posaries.' },
  { k: 'relaciona', n: 1, q: 5, p: 20, tit: 'Relaciona', ajuda: 'Tria la lletra que correspon a cada element. Sobren dues opcions.' },
  { k: 'taules', n: 1, q: 10, p: 15, tit: 'Completa la taula', ajuda: 'Tria la resposta de cada casella. A cada fila hi ha opcions que sobren.' },
  { k: 'test', n: 5, q: 1, p: 20, tit: 'Tria la resposta correcta', ajuda: 'Només n’hi ha una de correcta.' },
  { k: 'fonts', n: 1, q: 5, p: 30, tit: 'Analitza la font històrica' },
  { k: 'casos', n: 2, q: 2, p: [20, 30], tit: 'Raona i aplica el que saps', ajuda: 'Llegeix cada cas. Primer interpreta la situació i després tria l’argument que ho justifica.' }
]
const PES = e => e.k === 'casos' ? 100 : e.n * e.q * e.p
const LLETRES = 'abcdefghij'

/* ---------- Bancs ---------- */
const obj = {
  breus: x => ({ c: x[0], n: x[1], q: x[2], r: x[3], x: x[4], v: x[5] }),
  afirmacions: x => ({ c: x[0], n: x[1], s: x[2], e: x[3], r: x[4], x: x[5], v: x[6] }),
  test: x => ({ c: x[0], n: x[1], q: x[2], o: x.slice(3, 7), x: x[7], v: x[8] })
}
function banc(b) { for (const k in b) b[k].forEach(x => { const o = obj[k] ? obj[k](x) : x; o.k = k; o.i = B[k].length; B[k].push(o) }) }
/* {resposta|variant#per què} */
const forats = t => [...t.matchAll(/\{([^}#]+)(?:#([^}]*))?\}/g)].map(m => ({ r: m[1], x: m[2] || '' }))
const trossos = s => [...s.matchAll(/\{([^}]+)\}/g)].map(m => m[1])
const neta = s => s.replace(/[{}]/g, '')
const caselles = t => t.f.flatMap((f, y) => f.slice(1, 1 + t.cols.length).map((v, x) => ({ y, x, v: v.replace(/^\*/, ''), q: v[0] === '*' })))
const bones = r => r.split('|')

/* ---------- Correcció de respostes escrites ----------
   Es compara la resposta sencera, no si «conté» la paraula. Es perdonen accents, majúscules, articles i errades petites. */
const INICI = /^(es diu|es deia|es diuen|es deien|s anomena|s anomenen|va ser|van ser|era|eren|es|son|en|na)\s+/, ARTICLE = /^(el|la|els|les|l|un|una|uns|unes|lo|los|las|al|als|del|dels|de la|de l|de les|de|a la|a l|a)\s+/
function poda(s) { let t = norm(s), u; do { u = t; t = t.replace(INICI, '').replace(ARTICLE, '') } while (t !== u); return t }
function dist(a, b) { let p = [...Array(b.length + 1).keys()]
  for (let i = 1; i <= a.length; i++) { const f = [i]; for (let j = 1; j <= b.length; j++) f[j] = Math.min(p[j] + 1, f[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = f } return p[b.length] }
const FIX = /^(\d+|[ivxlc]+|no|si|mai|sempre|abans|despres|nomes|sense)$/   // números, xifres romanes i negacions: han de ser exactes
let coneguts = null
const TERMES = ['geocentrisme', 'heliocentrisme', 'teocentrisme', 'antropocentrisme', 'latitud', 'longitud', 'luterans', 'luteranisme', 'calvinisme', 'reforma', 'contrareforma', 'maies', 'mites', 'mita']
function saberConeguts() { coneguts = new Set(TERMES)
  const mes = r => bones(r).forEach(v => coneguts.add(poda(v)))
  B.breus.forEach(b => mes(b.r)); B.afirmacions.forEach(a => { a.r && mes(a.r); trossos(a.s).forEach(mes) }); B.textos.forEach(t => { forats(t.t).forEach(f => mes(f.r)); (t.b || []).forEach(mes) }) }
function encerta(resposta, r) { if (!coneguts) saberConeguts()
  const a = poda(resposta); if (!a) return false
  const V = bones(r).map(poda); if (V.includes(a)) return true
  if (coneguts.has(a)) return false      // és un altre concepte del tema, no una errada
  return V.some(v => { const x = a.split(' '), y = v.split(' ')
    if (x.length !== y.length) return v.length > 6 && a.replace(/ /g, '') === v.replace(/ /g, '')
    return x.every((w, i) => w === y[i] || (!FIX.test(w) && !FIX.test(y[i]) && y[i].length > 4 && w[0] === y[i][0] && dist(w, y[i]) <= (y[i].length > 8 ? 2 : 1))) }) }

/* ---------- Fer un examen ----------
   Es proven moltes combinacions i es queda la que s'acosta més als pesos dels blocs i als nivells (25-45-30),
   no repeteix preguntes ja vistes i no fa que un exercici doni la resposta d'un altre. */
const NIV = [250, 450, 300]
function dades(o) { if (o._d) return o._d
  const e = EX.find(x => x.k === o.k), b = {}, n = [0, 0, 0], bl = S.continguts[o.c].b
  const ns = o.k === 'casos' ? [2, 3] : o.k === 'fonts' ? o.q.map(q => q[0]) : e.q > 1 ? [...o.n].map(Number) : [o.n]
  ns.forEach((l, i) => n[l - 1] += Array.isArray(e.p) ? e.p[i] : e.p); b[bl] = n[0] + n[1] + n[2]
  let am = [], mo = []
  if (o.k === 'breus') { am = [bones(o.r)[0]]; mo = [o.q] }
  else if (o.k === 'afirmacions') { am = o.e ? [bones(o.r)[0]] : []; mo = [neta(o.s)] }
  else if (o.k === 'textos') { const f = forats(o.t).map(x => bones(x.r)[0]); mo = [o.t.replace(/\{[^}]*\}/g, '…')]; o.b ? mo.push(f.concat(o.b).join(' , ')) : am = f }
  else if (o.k === 'relaciona') mo = [o.p.flat().join(' , ')]
  else if (o.k === 'taules') mo = [o.f.flat(2).join(' , ')]
  else if (o.k === 'test') { am = [o.o[0]]; mo = [o.q, ...o.o] }
  else if (o.k === 'fonts') { am = o.q.map(q => q[2].r ? bones(q[2].r)[0] : ''); mo = [o.peu, ...(o.text || []), ...o.q.flatMap(q => q[2].r ? [q[1]] : q.slice(1, -1))] }
  else mo = [o.t, ...o.o, ...o.a]
  return o._d = { b, n, am: [...new Set(am.map(poda).filter(x => x.length > 4))], mo: ' ' + norm(mo.join(' , ')) + ' ' } }
const parells = new Map()
function xoc(a, b) { const k = a.k < b.k || (a.k === b.k && a.i < b.i) ? a.k + a.i + b.k + b.i : b.k + b.i + a.k + a.i
  if (parells.has(k)) return parells.get(k)
  const x = dades(a), y = dades(b); let r = 0
  if (a.v === b.v) r += a.k === 'textos' || b.k === 'textos' || a.k === 'taules' || b.k === 'taules' ? 25 : 90
  x.am.forEach(w => { if (y.mo.includes(' ' + w + ' ')) r += w.includes(' ') || w.length > 8 ? 60 : 25 })
  y.am.forEach(w => { if (x.mo.includes(' ' + w + ' ')) r += w.includes(' ') || w.length > 8 ? 60 : 25 })
  x.am.forEach(w => { if (y.am.includes(w)) r += 120 })
  parells.set(k, r); return r }
function cost(l) { const b = {}, n = [0, 0, 0]; let c = 0
  l.forEach((o, i) => { const d = dades(o); for (const k in d.b) b[k] = (b[k] || 0) + d.b[k]; d.n.forEach((x, j) => n[j] += x); c += 45 * (vist(o)); for (let j = 0; j < i; j++) c += xoc(o, l[j]) })
  for (const k in S.blocs) { const e = Math.abs((b[k] || 0) - S.blocs[k][1] * 10); c += e + (e > 60 ? 3 * (e - 60) : 0) }
  NIV.forEach((x, j) => { const e = Math.abs(n[j] - x); c += .8 * e + (e > 60 ? 3 * (e - 60) : 0) })
  return c }
const vist = o => (H && H.vist[o.k + o.i]) || 0
const SEQ = EX.flatMap(e => Array(e.n).fill(e.k))
function composa() {
  const uns = k => { const m = Math.min(...B[k].map(vist)); const l = B[k].filter(o => vist(o) === m); return l[Math.floor(Math.random() * l.length)] }
  let millor = null, cm = 1e9
  for (let t = 0; t < 14; t++) {
    const l = []; SEQ.forEach(k => { let o; do o = Math.random() < .8 ? uns(k) : B[k][Math.floor(Math.random() * B[k].length)]; while (l.includes(o)); l.push(o) })
    let c = cost(l)
    for (let v = 0; v < 420; v++) { const p = Math.floor(Math.random() * SEQ.length), o = B[SEQ[p]][Math.floor(Math.random() * B[SEQ[p]].length)]; if (l.includes(o)) continue
      const abans = l[p]; l[p] = o; const d = cost(l); if (d < c) c = d; else l[p] = abans }
    if (c < cm) { cm = c; millor = [...l] } }
  return millor }
function nou(practica) {
  const id = window.Registre ? Registre.id() : String(Math.random()).slice(2)
  const it = practica || composa(), pos = barreja([0, 1, 2, 3, Math.floor(Math.random() * 4)]); let t = 0
  const items = it.map(o => { const x = { k: o.k, i: o.i }
    if (o.k === 'test') { const f = barreja([1, 2, 3]); f.splice(pos[t++ % 5], 0, 0); x.o = f }
    if (o.k === 'relaciona') { x.o = barreja([...Array(o.p.length + o.s.length).keys()]); x.f = barreja([...o.p.keys()]) }
    if (o.k === 'taules') x.o = o.f.map(() => Math.floor(Math.random() * 1e6))
    if (o.k === 'fonts') x.o = o.q.map(q => q[2].r ? null : barreja([...Array(q.length - 3).keys()]))
    if (o.k === 'casos') x.o = [barreja([...o.o.keys()]), barreja([...o.a.keys()])]
    return x })
  return { id, practica: !!practica, items, r: {}, marc: [], inici: Date.now(), final: 0, nota: null } }

/* ---------- Preguntes d'un examen (49) i correcció ---------- */
const de = x => B[x.k][x.i]
const ordre = (l, llavor) => { const a = [...l]; let s = llavor + 1; for (let i = a.length - 1; i > 0; i--) { s = (s * 48271) % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]] } return a }
const opFila = (t, y, llavor) => { const f = t.f[y]; return ordre([...new Set(f.slice(1, 1 + t.cols.length).map(v => v.replace(/^\*/, '')).concat(f[1 + t.cols.length] || []))], llavor) }
/* Cada pregunta: id, ex (1-8), c contingut, p punts, bona (text), x per què, v diapositiva, val(resposta) de 0 a 1 */
function preguntes(e) { const out = []; let ex = 0, ant = null, num = 0
  e.items.forEach((it, z) => { const o = de(it); if (it.k !== ant) { ex = e.practica ? 1 : EX.findIndex(q => q.k === it.k) + 1; if (!e.practica) num = 0; ant = it.k }
    const P = EX.find(q => q.k === it.k).p, add = (s, d) => out.push({ id: z + '.' + s, z, s, ex, num: ++num, k: it.k, c: o.c, v: o.v, o, ...d })
    if (it.k === 'textos') forats(o.t).forEach((f, i) => add(i, { p: P, bona: bones(f.r)[0], x: f.x, val: r => o.b ? +(r === bones(f.r)[0]) : +encerta(r || '', f.r) }))
    else if (it.k === 'breus') add(0, { p: P, bona: bones(o.r)[0], x: o.x, val: r => +encerta(r || '', o.r) })
    else if (it.k === 'afirmacions') add(0, { p: P, bona: o.e ? bones(o.r)[0] : 'La frase és correcta', x: o.x, ple: r => !!r && (r.t === 'c' || (r.t === 'i' && r.f != null && !!(r.w || '').trim())),
      val: r => !r || !r.t ? 0 : !o.e ? +(r.t === 'c') : r.t !== 'i' ? 0 : (1 + (r.f === o.e - 1) + encerta(r.w || '', o.r)) / 3 })
    else if (it.k === 'relaciona') it.f.forEach((p, i) => add(i, { p: P, bona: LLETRES[it.o.indexOf(p)] + ') ' + o.p[p][1], x: `<b>${o.p[p][0]}:</b> ${o.p[p][1]}.`, val: r => +(r === p) }))
    else if (it.k === 'taules') caselles(o).filter(c => c.q).forEach((c, i) => add(i, { cel: c, p: P, bona: c.v, x: '', val: r => +(r === c.v) }))
    else if (it.k === 'test') add(0, { p: P, bona: o.o[0], x: o.x, val: r => +(r === 0) })
    else if (it.k === 'fonts') o.q.forEach((q, i) => { const w = q[2].r; add(i, { p: P, bona: w ? bones(w)[0] : q[2], x: q[q.length - 1], val: r => w ? +encerta(r || '', w) : +(r === 0) }) })
    else { add(0, { p: P[0], bona: o.o[0], x: '', val: r => +(r === 0) }); add(1, { p: P[1], bona: o.a[0], x: o.x, val: r => +(r === 0) }) } })
  return out }
const plena = (q, r) => q.ple ? q.ple(r) : r != null && String(r).trim() !== ''
function corregeix(e) { const q = preguntes(e); q.forEach(x => { x.r = e.r[x.id]; x.f = x.val(x.r); x.pt = Math.round(x.p * x.f); x.buida = !plena(x, x.r) }); return q }
const suma = l => l.reduce((a, x) => a + x.pt, 0), maxim = l => l.reduce((a, x) => a + x.p, 0)

/* ---------- Memòria: un calaix per alumne, grup, curs i sala. La clau és un codi, sense cap nom ---------- */
const curs = () => { const d = new Date(), a = d.getFullYear() - (d.getMonth() < 8 ? 1 : 0); return `${a}-${a + 1}` }
function codi(s) { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677) }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909)
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36) }
const REG = window.Registre || { qui: null, id: () => String(Math.random()).slice(2) }
const qui = () => REG.qui && REG.qui.nom ? REG.qui : null
function obreMemoria() { const q = qui(); if (!q) { H = null; return }
  K = 'taller:' + S.id + ':prova:' + codi([curs(), q.grup, q.nom, q.cognoms].map(norm).join('|'))
  try { H = JSON.parse(localStorage.getItem(K)) } catch {} ; if (!H || !H.vist) H = { millor: null, ultima: null, n: 0, vist: {}, actual: null, darrer: null } }
function desa() { try { localStorage.setItem(K, JSON.stringify(H)) } catch {} }
/* Dades de l'intent, amb el codi SIM. Estan preparades per al registre de la professora, però encara NO s'envien. */
function intent(e) { const q = qui() || {}, h = t => new Date(t).toLocaleTimeString('ca-ES', { hour: '2-digit', minute: '2-digit' })
  return { codi: 'SIM', curs: curs(), nom: q.nom, cognom: q.cognoms, grup: q.grup, sala: S.id, activitat: 'Posa’t a prova', data: new Date(e.final).toLocaleDateString('ca-ES'), horaInici: h(e.inici), horaFinal: h(e.final), durada: Math.round((e.final - e.inici) / 60000), nota: e.nota / 100, id: e.id } }

/* ---------- Peces de la pantalla ---------- */
const barra = x => `<header class="barra"><nav aria-label="On soc"><a href="../../">Museu</a><a href="../#top">Sala ${S.num}</a><a href="./#">Taller de repàs</a>${x ? '<a href="#">Posa’t a prova</a>' : '<b>Posa’t a prova</b>'}</nav><button type="button" class="lletra-b" aria-pressed="${document.documentElement.classList.contains('lletra-clara')}">Lletra més clara</button></header>`
const GRAPA = '<i class="grapa" aria-hidden="true"></i>'
const CERCLE = '<svg viewBox="0 0 120 90" preserveAspectRatio="none" aria-hidden="true"><path d="M70 7C38 2 9 20 8 47C7 73 38 86 68 82C98 78 115 60 110 37C105 16 78 6 48 12"/></svg>'
const VIST = '<svg class="vist" viewBox="0 0 24 24" role="img" aria-label="Correcte"><path d="M3 13C6 15 8 18 9 21C12 13 16 7 22 3"/></svg>', CREU = '<svg class="creu" viewBox="0 0 24 24" role="img" aria-label="Incorrecte"><path d="M5 4C9 9 14 15 20 20M19 4C15 9 9 15 4 21"/></svg>', MIG = '<svg class="creu" viewBox="0 0 24 24" role="img" aria-label="Correcte en part"><path d="M3 15C7 8 11 9 13 13S19 17 22 9"/></svg>'
const cap = (e, corr) => `<header class="capcalera"><p class="assig">Ciències Socials · 3r d’ESO</p><p class="nom-ex">${e.practica ? 'Pràctica dels errors' : 'Simulacre d’examen'} · Sala ${S.num}</p><p class="tit-ex">${S.titol}</p><p class="qui-ex"><span>Nom: <span class="boli">${esc((qui() || {}).nom)} ${esc((qui() || {}).cognoms)}</span></span> <span>Grup: <span class="boli">${esc((qui() || {}).grup)}</span></span></p></header>`
const lloc = v => { const [k, m] = v.split(' '), n = parseInt(m), p = S.pres[k]; return p ? { url: `${p.pdf}#page=${n}`, nom: p.nom, n } : null }
const enPres = (v, text) => { const l = lloc(v); return l ? `<a href="${l.url}" target="_blank" rel="noopener">${text || `«${l.nom}», diapositiva ${l.n}`}</a>` : '' }
const marcat = (q, on) => `<button type="button" class="marca-q" data-marca="${q}" aria-pressed="${on}">Marca-la per revisar</button>`

/* Cada exercici es pinta igual quan es fa i quan es corregeix (corr = llista de preguntes corregides) */
const boli = r => r ? `<span class="boli">${esc(r)}</span>` : '<span class="boli buida-r">en blanc</span>'
const vermella = q => q.f === 1 ? '' : ` <span class="vermell">${esc(q.bona)}</span>`
const signe = q => q.f === 1 ? VIST : q.f > 0 ? MIG : CREU
const perque = (q, abans) => `<p class="perque"><b>Per què?</b> ${abans || ''}${q.x} <small>${enPres(q.v)}</small></p>`
const tries = (z, s, ops, ord, r, corr) => `<div class="opcions" role="radiogroup" aria-labelledby="q${z}-${s}">${ord.map((k, i) => { const sel = r === k, b = corr && k === 0
  return `<label class="${corr ? (b ? 'bona' : sel ? 'dolenta' : '') : ''}"><input type="radio" name="q${z}.${s}" value="${k}" ${sel ? 'checked' : ''} ${corr ? 'disabled' : ''}><span class="ll">${LLETRES[i]})</span><span class="${sel ? 'boli-r' : ''}">${ops[k]}</span>${corr && sel ? (b ? VIST : CREU) : corr && b ? '<em class="vermell">era aquesta</em>' : ''}</label>` }).join('')}</div>`
function pinta(it, z, e, C) { const o = de(it), R = s => e.r[z + '.' + s], Q = s => C && C.find(q => q.id === z + '.' + s), dis = C ? 'disabled' : ''
  if (it.k === 'textos') { let i = -1; const banc = o.b && ordre(forats(o.t).map(f => bones(f.r)[0]).concat(o.b), it.i + 7).sort((a, b) => a.localeCompare(b, 'ca'))
    const cos = esc(o.t).replace(/\{[^}]*\}/g, () => { i++; const v = R(i) || '', q = Q(i)
      if (C) return `<span class="forat-c"><sup>${i + 1}</sup>${v ? `<span class="boli ${q.f ? '' : 'ratllat'}">${esc(v)}</span>` : '<span class="boli buida-r">en blanc</span>'}${q.f ? VIST : ` <span class="vermell">${esc(q.bona)}</span>`}</span>`
      return banc ? `<span class="forat"><sup>${i + 1}</sup><select data-r="${z}.${i}" aria-label="Espai ${i + 1}"><option value=""></option>${banc.map(w => `<option ${w === v ? 'selected' : ''}>${esc(w)}</option>`).join('')}</select></span>`
        : `<span class="forat"><sup>${i + 1}</sup><input type="text" data-r="${z}.${i}" value="${esc(v)}" aria-label="Espai ${i + 1}" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="40"></span>` })
    const mal = C && C.filter(q => q.z === z && q.f < 1)
    return `<p class="ajuda">${banc ? 'Tria una paraula del requadre per a cada espai. En sobren cinc.' : 'Escriu a cada espai la paraula que hi falta.'}</p>${banc ? `<p class="banc">${banc.map(w => `<span>${esc(w)}</span>`).join('')}</p>` : ''}<p class="text-f">${cos}</p>${mal && mal.length ? `<div class="perque"><b>Per què?</b><ul>${mal.map(q => `<li>${q.s + 1}. <b>${esc(q.bona)}.</b> ${q.x}</li>`).join('')}</ul><small>${enPres(o.v)}</small></div>` : ''}` }
  if (it.k === 'breus') { const v = R(0) || '', q = Q(0)
    return `<p class="enun" id="q${z}-0">${o.q}</p>${C ? `<p class="linia-r">${v ? `<span class="boli ${q.f ? '' : 'ratllat'}">${esc(v)}</span>` : boli('')} ${signe(q)}${vermella(q)}</p>${q.f < 1 ? perque(q) : ''}` : `<input class="linia-w" type="text" data-r="${z}.0" value="${esc(v)}" aria-labelledby="q${z}-0" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60">`}` }
  if (it.k === 'afirmacions') { const v = R(0) || {}, q = Q(0); let i = -1
    const frase = o.s.replace(/\{([^}]+)\}/g, (_, t) => { i++; return C && o.e - 1 === i ? `<span class="encerclat">${t}</span>` : C && v.f === i && v.t === 'i' ? `<span class="subratllat">${t}</span>` : t })
    if (C) { const dit = !v.t ? 'en blanc' : v.t === 'c' ? 'Correcta' : 'Incorrecta', fr = v.t === 'i' && v.f != null ? trossos(o.s)[v.f] : ''
      return `<p class="enun">${frase}</p><p class="linia-r"><span class="boli ${v.t ? '' : 'buida-r'}">${dit}${fr ? `. L’error és «${esc(fr)}»` : ''}${v.t === 'i' ? `. Hauria de dir: ${v.w ? esc(v.w) : '—'}` : ''}</span> ${signe(q)}${q.f > 0 && q.f < 1 ? ` <span class="vermell">${nota(q.pt)}</span>` : ''}${q.f < 1 ? ` <span class="vermell">${o.e ? `«${trossos(o.s)[o.e - 1]}» és l’error. Correcció: ${esc(q.bona)}` : 'La frase era correcta'}</span>` : ''}</p>${q.f < 1 ? perque(q) : ''}` }
    return `<p class="enun" id="q${z}-0">${frase}</p><div class="vf" role="radiogroup" aria-labelledby="q${z}-0">${[['c', 'Correcta'], ['i', 'Incorrecta']].map(([k, t]) => `<label><input type="radio" name="a${z}" data-a="${z}" value="${k}" ${v.t === k ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>
      <div class="corregir" ${v.t === 'i' ? '' : 'hidden'}><fieldset><legend>Quina part és l’equivocada?</legend>${trossos(o.s).map((t, j) => `<label><input type="radio" name="f${z}" data-f="${z}" value="${j}" ${v.f === j ? 'checked' : ''}><span>${t}</span></label>`).join('')}</fieldset><label class="com">Què hi hauria de dir?<input type="text" data-w="${z}" value="${esc(v.w || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60"></label></div>` }
  if (it.k === 'relaciona') { const T = o.p.map(p => p[1]).concat(o.s)
    return `<p class="enun">${o.t}</p><div class="rel-e"><ol>${it.f.map((p, i) => { const v = R(i), q = Q(i); return `<li><span id="q${z}-${i}">${o.p[p][0]}</span>${C ? `<span class="resp">${v != null && v !== '' ? `<span class="boli ${q.f ? '' : 'ratllat'}">${LLETRES[it.o.indexOf(v)]}</span>` : boli('')} ${signe(q)}${q.f ? '' : ` <span class="vermell">${LLETRES[it.o.indexOf(p)]}</span>`}</span>` : `<select data-n="${z}.${i}" aria-labelledby="q${z}-${i}"><option value=""></option>${it.o.map((k, j) => `<option value="${k}" ${v === k ? 'selected' : ''}>${LLETRES[j]}) ${T[k]}</option>`).join('')}</select>`}</li>` }).join('')}</ol><ul class="lletres">${it.o.map((k, j) => `<li><b>${LLETRES[j]})</b> ${T[k]}</li>`).join('')}</ul></div>${C && C.some(q => q.z === z && q.f < 1) ? `<div class="perque"><b>Per què?</b><ul>${C.filter(q => q.z === z && q.f < 1).map(q => `<li>${q.x}</li>`).join('')}</ul><small>${enPres(o.v)}</small></div>` : ''}` }
  if (it.k === 'taules') { let i = -1; const mal = C && C.filter(q => q.z === z && q.f < 1)
    return `<table class="taula-ex cols-${o.cols.length}"><caption>${o.t}</caption><thead><tr><td></td>${o.cols.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${o.f.map((f, y) => `<tr><th scope="row">${f[0]}</th>${o.cols.map((c, x) => { const t = f[x + 1]; if (t[0] !== '*') return `<td data-c="${c}">${t}</td>`
      i++; const v = R(i) || '', q = Q(i); return C ? `<td data-c="${c}">${v ? `<span class="boli ${q.f ? '' : 'ratllat'}">${esc(v)}</span>` : boli('')} ${signe(q)}${q.f ? '' : `<span class="vermell bloc">${esc(q.bona)}</span>`}</td>`
        : `<td data-c="${c}"><select data-r="${z}.${i}" aria-label="${esc(f[0])} ${esc(c)}"><option value=""></option>${opFila(o, y, it.o[y]).map(w => `<option ${w === v ? 'selected' : ''}>${esc(w)}</option>`).join('')}</select></td>` }).join('')}</tr>`).join('')}</tbody></table>${mal && mal.length ? `<div class="perque"><b>Per què?</b> ${o.x}<ul>${[...new Set(mal.map(q => q.cel.y))].map(y => `<li><b>${o.f[y][0]}</b> ${o.cols.map((c, x) => `${c}: ${esc(o.f[y][x + 1].replace(/^\*/, ''))}`).join('. ')}.</li>`).join('')}</ul><small>${enPres(o.v)}</small></div>` : ''}` }
  if (it.k === 'test') { const q = Q(0); return `<p class="enun" id="q${z}-0">${o.q}</p>${tries(z, 0, o.o, it.o, R(0), C)}${C && q.f < 1 ? (R(0) == null ? '<p class="boli buida-r">en blanc</p>' : '') + perque(q) : ''}` }
  if (it.k === 'fonts') return `${o.img ? `<figure class="font"><button type="button" data-amplia="${o.img}"><img src="${S.imatges}${o.img}.webp" alt="${esc((IMG[o.img] || {}).alt)}"><span>Amplia</span></button><figcaption>${o.peu}</figcaption></figure>` : `<blockquote class="font-t">${o.text.map(p => `<p>${p}</p>`).join('')}<footer>${o.peu}</footer></blockquote>`}
    <ol class="de-font">${o.q.map((q, i) => { const w = q[2].r, v = R(i), c = Q(i); return `<li><div class="cap-q"><p class="enun" id="q${z}-${i}">${q[1]}</p>${C ? '' : marcat(z + '.' + i, e.marc.includes(z + '.' + i))}</div>${w ? (C ? `<p class="linia-r">${v ? `<span class="boli ${c.f ? '' : 'ratllat'}">${esc(v)}</span>` : boli('')} ${signe(c)}${vermella(c)}</p>` : `<input class="linia-w" type="text" data-r="${z}.${i}" value="${esc(v || '')}" aria-labelledby="q${z}-${i}" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60">`) : tries(z, i, q.slice(2, -1), it.o[i], v, C)}${C && c.f < 1 ? perque(c) : ''}</li>` }).join('')}</ol>`
  return `<p class="cas">${o.t}</p><p class="enun" id="q${z}-0">${o.q0 || 'Quina interpretació és la més encertada?'}</p>${tries(z, 0, o.o, it.o[0], R(0), C)}<p class="enun" id="q${z}-1">${o.q1 || 'Quin argument ho justifica?'}</p>${tries(z, 1, o.a, it.o[1], R(1), C)}${C && (Q(0).f < 1 || Q(1).f < 1) ? perque(Q(1)) : ''}` }

/* Un exercici sencer dins del full */
function exercici(x, e, C) { const E0 = EX[x], its = e.items.map((it, z) => [it, z]).filter(([it]) => it.k === E0.k), q = C && C.filter(k => k.k === E0.k)
  return `<section class="exercici" aria-labelledby="ex${x}"><header class="cap-e"><h2 id="ex${x}" tabindex="-1"><b>${x + 1}.</b> ${E0.tit}</h2><p class="val">${C ? `<span class="vermell punts-v">${nota(suma(q))}</span> / ` : ''}${punts(PES(E0))}</p></header>${E0.ajuda ? `<p class="ajuda">${E0.ajuda}</p>` : ''}
    ${its.map(([it, z], i) => { const sol = E0.n === 1; return `<div class="item ${sol ? 'sol' : ''} ${E0.k === 'casos' ? 'un-cas' : ''}">${sol ? '' : `<div class="cap-i"><span class="num">${E0.k === 'casos' ? 'Cas ' + (i + 1) : LLETRES[i] + ')'}</span>${C ? '' : marcat(z, e.marc.includes(z))}</div>`}${sol && !C && it.k !== 'fonts' ? marcat(z, e.marc.includes(z)) : ''}<div class="cos-i">${pinta(it, z, e, C)}</div></div>` }).join('')}</section>` }

/* ---------- Pantalles ---------- */
const PEU = (n, t) => `<p class="num-p">${n} / ${t}</p>`
function inici() { E = null; vista = 'inici'; const q = qui(), a = H && H.actual
  arrel.innerHTML = barra() + `<main class="taula-e"><article class="full-e portada-e">${GRAPA}
    <header class="cap-portada"><p class="assig">Ciències Socials · 3r d’ESO</p><h1 tabindex="-1">Posa’t a prova</h1><p class="nom-ex">Simulacre d’examen · Sala ${S.num}</p><p class="tit-ex">${S.titol}</p>${H && H.n ? `<p class="notes-ant">Millor nota: <b>${nota(H.millor)}</b> <span>Última nota: <b>${nota(H.ultima)}</b></span></p>` : ''}</header>
    <div class="nota-ma"><p>Creus que ja t’ho saps? Comprovem-ho!</p><p>Busca un lloc tranquil, guarda els apunts i intenta fer aquesta prova sense consultar res. Si t’equivoques, no passa res. Precisament per això estem practicant.</p><p>Quan acabis, et diré què domines, què has de repassar i on pots trobar les explicacions que necessites.</p><p>Pots repetir la prova tantes vegades com vulguis. Em quedaré amb la millor nota.</p><p class="signa">Indira</p></div>
    <section class="instr"><h2>Abans de començar</h2><ul><li>Aquesta activitat és obligatòria.</li><li>Val un ${S.pes} % de la nota de la sala.</li><li>S’ha de fer abans de les 23.59 h del dia abans de l’examen.</li><li>Necessitaràs entre 30 i 40 minuts.</li><li>Tingues un full o la llibreta a prop per fer anotacions.</li><li>No consultis els apunts durant la prova.</li><li>Revisa les respostes abans de lliurar-la.</li></ul></section>
    ${q ? `<div class="accions-e"><p class="qui-e">Fa la prova <span class="boli">${esc(q.nom)} ${esc(q.cognoms)}</span>, grup <span class="boli">${esc(q.grup)}</span>. <button type="button" class="enll" data-fes="canvia">No ets tu? Canvia el nom</button></p>${a ? `<p>Tens un examen començat.</p><button type="button" class="boto fort" data-fes="reprèn">Continua l’examen</button> <button type="button" class="enll" data-fes="comença">Comença’n un de nou</button>` : `<button type="button" class="boto fort" data-fes="comença">Comença l’examen</button>`}${H && H.darrer ? ` <button type="button" class="enll" data-fes="darrer">Mira l’últim examen corregit</button>` : ''}</div>`
      : `<form class="qui-f-e"><p>Escriu el teu nom. Serveix per guardar els teus intents en aquest aparell.</p><div><label>Nom<input name="nom" required maxlength="40" autocomplete="off"></label><label>Primer cognom<input name="cognom" required maxlength="40" autocomplete="off"></label><label>Grup<input name="grup" required maxlength="12" placeholder="Per exemple, 3A" autocomplete="off"></label></div><button class="boto fort">Comença l’examen</button></form>`}
    </article></main>`; lligams()
  const f = $('.qui-f-e'); if (f) f.onsubmit = ev => { ev.preventDefault(); const v = k => f[k].value.trim().replace(/\s+/g, ' '); if (!v('nom') || !v('cognom') || !v('grup')) return
    REG.qui = { nom: v('nom'), cognoms: v('cognom'), grup: v('grup').toUpperCase().replace(/\s/g, '') }; obreMemoria(); H.actual || H.n ? inici() : fes('comença') } }
const nPlanes = () => E.practica ? 1 : EX.length
const deplana = p => preguntes(E).filter(q => E.practica || q.ex === p + 1)
function estatP(p) { const q = deplana(p), n = q.filter(x => plena(x, E.r[x.id])).length; return { n, t: q.length, m: E.marc.some(m => q.some(x => String(x.z) === String(m) || x.id === String(m))) } }
function examen(p, focus) { vista = 'examen'; plana = p; const N = nPlanes()
  arrel.innerHTML = barra(1) + `<main class="taula-e fent"><nav class="passos" aria-label="Exercicis">${E.practica ? '' : EX.map((x, i) => { const s = estatP(i); return `<button type="button" data-p="${i}" ${i === p ? 'aria-current="step"' : ''} class="${s.n === s.t ? 'ple' : s.n ? 'mig' : ''} ${s.m ? 'marcat' : ''}" aria-label="Exercici ${i + 1}, ${s.n} de ${s.t} respostes${s.m ? ', marcat per revisar' : ''}">${i + 1}</button>` }).join('')}<span class="fets-e" aria-live="polite"></span></nav>
    <article class="full-e">${GRAPA}${p === 0 ? cap(E) : ''}${E.practica ? E.items.map((it, z) => `<div class="item"><div class="cap-i"><span class="num">${z + 1}.</span></div><div class="cos-i">${it.k === 'afirmacions' ? '<p class="ajuda">Digues si la frase és correcta. Si no ho és, corregeix-la.</p>' : ''}${pinta(it, z, E)}</div></div>`).join('') : exercici(p, E)}${PEU(p + 1, N)}</article>
    <div class="peu-e">${p ? '<button type="button" class="boto" data-fes="abans">Anterior</button>' : '<span></span>'}${p < N - 1 ? '<button type="button" class="boto" data-fes="despres">Següent</button>' : `<button type="button" class="boto fort" data-fes="lliura">${E.practica ? 'Corregeix' : 'Lliura l’examen'}</button>`}</div></main>`
  lligams(); compta(); if (focus) { scrollTo(0, 0); const h = $('.exercici h2') || $('.enun'); h.tabIndex = -1; h.focus({ preventScroll: true }) } }
function compta() { const q = preguntes(E), n = q.filter(x => plena(x, E.r[x.id])).length, f = $('.fets-e'); if (f) f.textContent = `${n} de ${q.length} respostes`
  $$('.passos [data-p]').forEach(b => { const s = estatP(+b.dataset.p); b.classList.toggle('ple', s.n === s.t); b.classList.toggle('mig', s.n > 0 && s.n < s.t); b.classList.toggle('marcat', s.m); b.setAttribute('aria-label', `Exercici ${+b.dataset.p + 1}, ${s.n} de ${s.t} respostes${s.m ? ', marcat per revisar' : ''}`) }) }
function posa(id, v) { v === '' || v == null ? delete E.r[id] : E.r[id] = v; if (!E.practica) { H.actual = E; desa() } compta() }

function dialeg(html, cl) { const d = document.createElement('dialog'); d.className = cl || 'avis-e'; d.innerHTML = html; document.body.append(d); d.addEventListener('close', () => d.remove()); d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-tanca]')) d.close() }); d.showModal(); return d }
function lliura() { const b = preguntes(E).filter(q => !plena(q, E.r[q.id]))
  const d = dialeg(b.length ? `<p>${b.length === 1 ? 'Et queda 1 pregunta' : `Et queden ${b.length} preguntes`} per respondre. ${b.length === 1 ? 'La vols' : 'Vols'} ${b.length === 1 ? 'revisar' : 'revisar-les'} abans de lliurar ${E.practica ? 'la pràctica' : 'l’examen'}?</p><div><button type="button" class="boto" data-torna>Torna ${E.practica ? 'a la pràctica' : 'a l’examen'}</button><button type="button" class="boto fort" data-si>Lliura igualment</button></div>`
    : `<p>Ho has respost tot. ${E.marc.length ? 'Encara tens preguntes marcades per revisar. ' : ''}Vols lliurar ${E.practica ? 'la pràctica' : 'l’examen'}?</p><div><button type="button" class="boto" data-torna>Torna ${E.practica ? 'a la pràctica' : 'a l’examen'}</button><button type="button" class="boto fort" data-si>${E.practica ? 'Corregeix' : 'Lliura l’examen'}</button></div>`)
  d.querySelector('[data-torna]').onclick = () => { d.close(); if (b.length && !E.practica) examen(b[0].ex - 1, true) }
  d.querySelector('[data-si]').onclick = () => { d.close(); acaba() } }
function acaba() { E.final = Date.now(); const C = corregeix(E); E.nota = suma(C)
  E.items.forEach(x => H.vist[x.k + x.i] = (H.vist[x.k + x.i] || 0) + 1)
  if (!E.practica) { H.n++; H.ultima = E.nota; H.millor = Math.max(H.millor || 0, E.nota); H.actual = null; H.darrer = E }
  desa(); corregit(true) }

/* ---------- L'informe ---------- */
const PCT = l => maxim(l) ? Math.round(100 * suma(l) / maxim(l)) : null
const consell = p => p >= 85 ? ['verd', 'Ho domines molt bé'] : p >= 70 ? ['verd', 'Ho portes força bé'] : p >= 50 ? ['groc', 'Repassa el que et falla'] : ['roig', 'Cal tornar-ho a estudiar']
const perCont = C => Object.keys(S.continguts).map(k => { const l = C.filter(q => q.c === k); return { k, ...S.continguts[k], l, p: PCT(l), perdut: maxim(l) - suma(l) } }).filter(x => x.l.length)
const llista = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' i ' + l[l.length - 1]
function comentari(C, e) { const T = perCont(C), t = e.nota / maxim(C) * 10, f = []
  const be = T.filter(x => x.p >= 75 && maxim(x.l) >= 30).sort((a, b) => b.p - a.p || maxim(b.l) - maxim(a.l)).slice(0, 2), mal = T.filter(x => x.p < 65).sort((a, b) => b.perdut - a.perdut).slice(0, 2), buides = C.filter(q => q.buida).length
  if (be.length) f.push(llista(be.map(x => x.be)).replace(/^./, c => c.toUpperCase()) + '.')
  if (mal.length) f.push((be.length ? 'En canvi, ' : '') + (be.length ? llista(mal.map(x => x.mal)) : llista(mal.map(x => x.mal)).replace(/^./, c => c.toUpperCase())) + '.')
  if (buides > 4) f.push(`Has deixat ${buides} respostes en blanc. A l’examen, prova-ho sempre: una resposta a mitges també pot sumar.`)
  const af = C.filter(q => q.k === 'afirmacions' && q.o.e), det = af.filter(q => (q.r || {}).t === 'i'), cor = det.filter(q => q.f === 1)
  if (det.length > 1 && cor.length <= det.length / 2) f.push('Saps veure que hi ha un error, però et costa corregir-lo. Practica-ho dient la frase bona en veu alta.')
  const ca = C.filter(q => q.k === 'casos'); if (ca.length === 4 && ca[0].f + ca[2].f > ca[1].f + ca[3].f) f.push('Als casos interpretes bé la situació, però et falla l’argument. Pregunta’t sempre: quin fet ho demostra?')
  const fo = C.filter(q => q.k === 'fonts'); if (fo.length && PCT(fo) < 50) f.push('Quan tinguis una font al davant, mira primer qui la fa, quan i per a què.')
  if (!mal.length) f.push(t >= 9 ? 'Tens la preparació molt ben encaminada. Fes un repàs curt el dia abans de l’examen.' : 'Amb un repàs dels errors d’aquest full ja ho tindràs.')
  else f.push(`Abans de tornar a fer la prova, repassa ${llista(mal.map(x => `«${x.n}»`))}.`)
  return f.slice(0, 5).join(' ') }
const recursos = (x, v) => [enPres(v || x.v, `Presentació: «${lloc(v || x.v).nom}», diapositiva ${lloc(v || x.v).n}`), 'Diccionari: ' + x.d.map(p => `<a href="./#diccionari/paraula/${slug(p)}">${p}</a>`).join(' i '), `<a href="./#sos/pregunta/${slug(x.s)}">SOS Història: ${x.s}</a>`, `<a href="./#atles/${x.a}">Atles: esquema o taula del tema</a>`, `<a href="ludoteca.html#${x.l}">Ludoteca: jocs del tema</a>`]
function prioritats(C) { return perCont(C).filter(x => x.perdut > 0 && x.p < 85).sort((a, b) => b.perdut - a.perdut).slice(0, 3) }
/* La diapositiva concreta de l'error més car, si n'hi ha */
const pitjor = x => x.l.filter(q => q.f < 1).sort((a, b) => (b.p - b.pt) - (a.p - a.pt))[0]
function informe(C, e) { const pr = prioritats(C)
  const files = Object.entries(S.blocs).map(([k, [n]]) => { const l = C.filter(q => S.continguts[q.c].b === k), p = PCT(l); if (p == null) return ''; const [cl, t] = consell(p); return `<tr><th scope="row">${n}</th><td><mark class="${cl}">${p} %</mark></td><td>${t}</td></tr>` }).join('')
  return `<article class="full-e informe" id="informe"><h2 class="tit-i" tabindex="-1">Què he de repassar?</h2>
    ${e.practica ? '' : `<table class="resum-i"><thead><tr><th scope="col">Contingut</th><th scope="col">Resultat</th><th scope="col">Recomanació</th></tr></thead><tbody>${files}</tbody></table>`}
    <div class="coment"><p>${comentari(C, e)}</p><p class="signa">Indira</p></div>
    ${pr.length ? `<h3>${pr.length > 1 ? `Comença per aquests ${pr.length === 3 ? 'tres' : 'dos'} temes` : 'Comença per aquest tema'}</h3><ol class="prior">${pr.map(x => { const w = pitjor(x); return `<li><h4><mark class="${consell(x.p)[0]}">${x.n}</mark></h4><ul>${recursos(x, w && w.v).map(r => `<li>${r}</li>`).join('')}</ul></li>` }).join('')}</ol>` : ''}
    <h3 id="ara">Què puc fer ara?</h3><div class="accions-i">${e.practica ? '' : '<button type="button" class="boto" data-fes="revisa">Revisa el meu examen</button>'}${C.some(q => q.f < 1) ? '<button type="button" class="boto" data-fes="practica">Practica els meus errors</button>' : ''}${pr.length && !e.practica ? `<button type="button" class="boto" data-fes="estudia">Torna a estudiar</button>` : ''}<button type="button" class="boto" data-fes="comença">Fes un altre simulacre</button></div>${e.practica ? '<p class="petita">La pràctica no compta per a la nota.</p>' : '<p class="petita">La pràctica dels errors no compta per a la nota. En un altre simulacre, les preguntes seran unes altres.</p>'}</article>` }
function corregit(focus) { vista = 'corregit'; const C = corregeix(E), M = maxim(C), n = E.practica ? E.nota / M * 1000 : E.nota
  arrel.innerHTML = barra(1) + `<main class="taula-e corregida"><article class="full-e">${GRAPA}<div class="nota-gran" role="img" aria-label="Nota: ${nota(n)} sobre 10">${CERCLE}<b>${nota(n)}</b></div>${cap(E)}<p class="obs vermell">${n >= 900 ? 'Molt bona feina!' : n >= 700 ? 'Bona feina. Mira els errors.' : n >= 500 ? 'Vas bé, però cal repassar.' : 'Cal tornar-hi. Tu pots!'}</p>${E.practica ? '<h1 class="sr" tabindex="-1">Pràctica corregida</h1>' + E.items.map((it, z) => `<div class="item"><div class="cap-i"><span class="num">${z + 1}.</span></div><div class="cos-i">${pinta(it, z, E, C)}</div></div>`).join('') : '<h1 class="sr" tabindex="-1">Examen corregit</h1>' + exercici(0, E, C) + PEU(1, 8)}</article>
    ${E.practica ? '' : EX.slice(1).map((x, i) => `<article class="full-e">${exercici(i + 1, E, C)}${PEU(i + 2, 8)}</article>`).join('')}${informe(C, E)}</main>${E.practica ? '' : '<a class="drecera" href="#informe">Què he de repassar?</a>'}`
  const d = $('.drecera'); if (d) d.onclick = ev => { ev.preventDefault(); $('#informe').scrollIntoView(); $('.tit-i').focus({ preventScroll: true }) }
  lligams(); if (focus) { scrollTo(0, 0); $('h1').focus({ preventScroll: true }) } }
function practica() { const C = corregeix(E), pes = {}; C.forEach(q => { if (q.f < 1) pes[q.c] = (pes[q.c] || 0) + q.p - q.pt })
  const ara = new Set(E.items.map(x => x.k + x.i)), cs = Object.entries(pes).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]), out = []
  const pool = cs.map(c => barreja(['breus', 'test', 'afirmacions'].flatMap(k => B[k]).filter(o => o.c === c && !ara.has(o.k + o.i))).sort((a, b) => vist(a) - vist(b)))
  for (let i = 0; out.length < 8 && i < 40; i++) { const l = pool[i % pool.length], j = l.findIndex(o => !out.some(p => xoc(o, p) > 80)); const o = l.splice(j < 0 ? 0 : j, 1)[0]; if (o) out.push(o) }
  const T = ['breus', 'afirmacions', 'test']; return nou(out.sort((a, b) => T.indexOf(a.k) - T.indexOf(b.k))) }
function fes(q) {
  if (q === 'comença') { const c = () => { E = nou(); H.actual = E; desa(); examen(0, true) }
    if (vista === 'inici' && H.actual && Object.keys(H.actual.r).length) { const d = dialeg('<p>Si en comences un de nou, perdràs l’examen que tens a mitges.</p><div><button type="button" class="boto" data-tanca>Torna enrere</button><button type="button" class="boto fort" data-si>Comença’n un de nou</button></div>'); d.querySelector('[data-si]').onclick = () => { d.close(); c() } } else c() }
  if (q === 'reprèn') { E = H.actual; const b = preguntes(E).find(x => !plena(x, E.r[x.id])); examen(b ? b.ex - 1 : 7, true) }
  if (q === 'darrer') { E = H.darrer; corregit(true) }
  if (q === 'canvia') { REG.qui = null; H = null; inici(); const i = $('.qui-f-e input'); if (i) i.focus() }
  if (q === 'abans') examen(plana - 1, true)
  if (q === 'despres') examen(plana + 1, true)
  if (q === 'lliura') lliura()
  if (q === 'revisa') { scrollTo(0, 0); $('h1').focus({ preventScroll: true }) }
  if (q === 'estudia') { const p = $('.prior'); p.scrollIntoView({ block: 'center' }); p.querySelector('a').focus({ preventScroll: true }) }
  if (q === 'practica') { E = practica(); examen(0, true) } }
function lligams() {
  $('.lletra-b').onclick = e => { const v = document.documentElement.classList.toggle('lletra-clara'); e.currentTarget.setAttribute('aria-pressed', v); try { localStorage.setItem('taller:lletra-clara', v ? '1' : '0') } catch {} }
  const t = $('.barra a[href="#"]'); if (t) t.onclick = e => { e.preventDefault(); inici(); scrollTo(0, 0) }
  $$('[data-fes]').forEach(b => b.onclick = () => fes(b.dataset.fes))
  $$('[data-p]').forEach(b => b.onclick = () => examen(+b.dataset.p, true))
  $$('[data-amplia]').forEach(b => b.onclick = () => dialeg(`<button type="button" class="boto" data-tanca>Tanca</button><img src="${S.imatges}${b.dataset.amplia}.webp" alt="${esc((IMG[b.dataset.amplia] || {}).alt)}">`, 'amplia-e'))
  if (vista !== 'examen') return
  $$('[data-r]').forEach(i => i.addEventListener(i.tagName === 'SELECT' ? 'change' : 'input', () => posa(i.dataset.r, i.value)))
  $$('[data-n]').forEach(i => i.onchange = () => posa(i.dataset.n, i.value === '' ? '' : +i.value))
  $$('.opcions input').forEach(i => i.onchange = () => posa(i.name.slice(1), +i.value))
  const af = z => ({ ...(E.r[z + '.0'] || {}) })
  $$('[data-a]').forEach(i => i.onchange = () => { const z = i.dataset.a, v = af(z); v.t = i.value; posa(z + '.0', v); i.closest('.cos-i').querySelector('.corregir').hidden = v.t !== 'i' })
  $$('[data-f]').forEach(i => i.onchange = () => { const v = af(i.dataset.f); v.f = +i.value; posa(i.dataset.f + '.0', v) })
  $$('[data-w]').forEach(i => i.oninput = () => { const v = af(i.dataset.w); v.w = i.value; posa(i.dataset.w + '.0', v) })
  $$('[data-marca]').forEach(b => b.onclick = () => { const m = b.dataset.marca, on = !E.marc.map(String).includes(m); E.marc = on ? [...E.marc, isNaN(m) || m.includes('.') ? m : +m] : E.marc.filter(x => String(x) !== m); b.setAttribute('aria-pressed', on); if (!E.practica) { H.actual = E; desa() } compta() }) }
function obre(o) { Object.assign(S, o || {}); arrel = document.getElementById('prova'); document.title = `Posa’t a prova · Sala ${S.num}`
  try { if (localStorage.getItem('taller:lletra-clara') === '1') document.documentElement.classList.add('lletra-clara') } catch {}
  obreMemoria(); inici() }
window.Examen = { sala: x => S = x, banc, obre, EX, B, eines: { nou, preguntes, corregeix, encerta, dades, xoc, cost, suma, maxim, comentari, prioritats, recursos, intent, slug, norm, get S() { return S }, set H(x) { H = x } } }
/* Els peus i textos alternatius són els de la Ludoteca; les presentacions, les de la sala */
window.Ludoteca = window.Ludoteca || { materials: i => IMG = i, tema() {} }
window.Quadern = window.Quadern || { sala: x => (window.Examen._pres = Object.fromEntries(x.temes.flatMap(t => t.presentacions).map(p => [p.codi, p]))), imatges() {}, dibuixos() {} }
})()
