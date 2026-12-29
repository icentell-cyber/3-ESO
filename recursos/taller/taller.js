/* Taller de repàs · motor comú a totes les sales.
   Aquí no hi ha cap contingut: els continguts són a sala-X/taller/continguts/.
   Per afegir recursos no cal tocar aquest fitxer. */
(() => {
'use strict'

const SECCIONS = [
  { id: 'ludoteca', nom: 'Ludoteca històrica', necessitat: 'Vull repassar jugant',
    intro: 'Jocs curts per repassar. Et diuen a l’instant si ho has fet bé i els pots repetir tantes vegades com vulguis.',
    hiHaura: ['Jocs de cada tema', 'Jocs de dificultat diferent', 'Jocs per a estones curtes'] },
  { id: 'atles', nom: 'Atles del coneixement', necessitat: 'Vull veure un mapa o un esquema',
    intro: 'Làmines per consultar, ampliar i imprimir. Algunes també tenen una versió amb buits perquè practiquis.',
    hiHaura: ['Esquemes i mapes conceptuals', 'Mapes històrics', 'Eixos cronològics', 'Taules comparatives', 'Infografies', 'Làmines artístiques'] },
  { id: 'diccionari', nom: 'Diccionari de la sala', necessitat: 'No sé què vol dir una paraula',
    intro: 'Busca una paraula o practica amb les targetes. Marca les que ja domines i torna a les que et costen.',
    hiHaura: ['Paraules clau de cada tema', 'Definicions amb exemples', 'Targetes per practicar'] },
  { id: 'prova', nom: 'Posa’t a prova', necessitat: 'Vull comprovar què sé',
    intro: 'Exercicis que es corregeixen sols. Quan t’equivoques, t’expliquen per què i pots tornar a provar només les que has fallat.',
    hiHaura: ['Qüestionaris de repàs exprés', 'Qüestionaris per temes', 'Exercicis que es corregeixen sols', 'Simulacres de proves'] },
  { id: 'sos', nom: 'SOS Història', necessitat: 'Hi ha una cosa que no entenc',
    intro: 'Dubtes habituals, explicats amb poques paraules i amb exemples.',
    hiHaura: ['Preguntes freqüents', 'Explicacions curtes', 'Errors habituals', 'Conceptes que es confonen'] },
  { id: 'preparat', nom: 'Prepara’t per a la prova', necessitat: 'Tinc una prova aviat',
    intro: 'Què has de saber, com ho pots estudiar i com et pots organitzar els dies abans de la prova.',
    hiHaura: ['Guies d’estudi de cada tema', 'Llistes per marcar el que ja saps', 'Consells per estudiar història', 'Plans de repàs'] },
  { id: 'mes-enlla', nom: 'Més enllà de l’aula', necessitat: 'En vull saber més',
    intro: 'Museus, vídeos, lectures i reptes per continuar descobrint pel teu compte.',
    hiHaura: ['Curiositats i biografies', 'Visites virtuals a museus', 'Vídeos i lectures', 'Fonts històriques originals', 'Obres d’art', 'Reptes d’investigació'] }
]
const NIVELLS = ['fàcil', 'mitjà', 'difícil']
const DURADES = [['5', 'Fins a 5 minuts', d => d <= 5], ['15', 'De 6 a 15 minuts', d => d > 5 && d <= 15], ['mes', 'Més de 15 minuts', d => d > 15]]

const base = new URL('.', document.currentScript.src).href
const dades = { sala: null, recursos: [], conceptes: [], dubtes: [], guies: [] }
const avisos = []
const mostra = new URLSearchParams(location.search).has('mostra')

/* ---------- Utilitats ---------- */
const llista = x => x == null ? [] : Array.isArray(x) ? x : [x]
const pla = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const compta = (n, un, molts) => n + ' ' + (n === 1 ? un : molts)
const mescla = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
const perOrdre = (a, b) => a.localeCompare(b, 'ca')
const majuscula = s => s.charAt(0).toUpperCase() + s.slice(1)

/* Crea elements. El text sempre s'escriu com a text, mai com a HTML. */
function h(etiqueta, props, ...fills) {
  const e = document.createElement(etiqueta)
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue
    if (k === 'class') e.className = v
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v)
    else e.setAttribute(k, v === true ? '' : v)
  }
  e.append(...fills.flat(3).filter(x => x != null && x !== false && x !== ''))
  return e
}
/* **negreta** i prou */
const ric = t => String(t).split('**').map((x, i) => i % 2 ? h('strong', {}, x) : x)
const paragrafs = t => llista(t).map(x => h('p', {}, ric(x)))

/* Els avenços es desen només en aquest navegador. */
const clau = k => 'taller:' + dades.sala.id + (mostra ? ':mostra:' : ':') + k
const desat = {
  llegeix(k) { try { return JSON.parse(localStorage.getItem(clau(k))) || [] } catch { return [] } },
  escriu(k, v) { try { v.length ? localStorage.setItem(clau(k), JSON.stringify(v)) : localStorage.removeItem(clau(k)) } catch {} },
  commuta(k, id, hi) { const s = new Set(this.llegeix(k)); hi ? s.add(id) : s.delete(id); this.escriu(k, [...s]) },
  claus() { try { return Object.keys(localStorage).filter(k => k.startsWith(clau(''))) } catch { return [] } },
  esborra() { this.claus().forEach(k => localStorage.removeItem(k)) }
}

/* ---------- Entrada de continguts ---------- */
const afegeix = (on, extra) => items => items.forEach(x => dades[on].push({ ...x, ...extra }))
window.Taller = {
  sala: s => { dades.sala = s },
  recursos: (seccio, items) => afegeix('recursos', { seccio })(items),
  questionaris: afegeix('recursos', { seccio: 'prova', questionari: true }),
  conceptes: afegeix('conceptes'),
  dubtes: afegeix('dubtes'),
  guies: afegeix('guies'),
  obre: () => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', inicia) : inicia()
}

let temes = new Map(), arrel
const nomTema = id => temes.get(id)?.nom || id
const deTema = (x, id) => llista(x.tema).includes(id)
const seccio = id => SECCIONS.find(s => s.id === id)
const num = s => String(SECCIONS.indexOf(s) + 1).padStart(2, '0')
const elements = id => [...dades.recursos.filter(r => r.seccio === id),
  ...(id === 'diccionari' ? dades.conceptes : id === 'sos' ? dades.dubtes : id === 'preparat' ? dades.guies : [])]
/* Obligatori: ho diu l'apartat (sala.js) o, si cal una excepció, la fitxa (obligatori: true o false) */
const obligatori = r => r.obligatori ?? seccio(r.seccio || 'preparat')?.obligatori ?? false
function etiquetaCompte(items) {
  if (!items.length) return 'Encara buit'
  const c = items.filter(x => x.terme).length, d = items.filter(x => x.pregunta).length, r = items.length - c - d
  return [c && compta(c, 'concepte', 'conceptes'), d && compta(d, 'dubte resolt', 'dubtes resolts'), r && compta(r, 'recurs', 'recursos')].filter(Boolean).join(' i ')
}

function revisa() {
  const avis = (x, t) => avisos.push('«' + (x.titol || x.terme || x.pregunta || x.id || 'sense nom') + '»: ' + t)
  const vistos = new Set()
  for (const s of dades.recursos) if (!seccio(s.seccio)) avis(s, 'l’apartat «' + s.seccio + '» no existeix.')
  for (const x of [...dades.recursos, ...dades.guies]) {
    if (!x.id) avis(x, 'hi falta l’id.'); else if (vistos.has(x.id)) avis(x, 'l’id «' + x.id + '» està repetit.')
    vistos.add(x.id)
    for (const c of ['titol', 'descripcio']) if (!x[c]) avis(x, 'hi falta «' + c + '».')
  }
  const termes = new Set()
  for (const c of dades.conceptes) { if (!c.terme || !c.definicio) avis(c, 'hi falta el terme o la definició.'); if (termes.has(c.terme)) avis(c, 'el concepte està repetit.'); termes.add(c.terme) }
  for (const d of dades.dubtes) if (!d.pregunta || !d.resposta) avis(d, 'hi falta la pregunta o la resposta.')
  for (const x of [...dades.recursos, ...dades.conceptes, ...dades.dubtes, ...dades.guies]) {
    if (!llista(x.tema).length) avis(x, 'hi falta el tema.')
    for (const t of llista(x.tema)) if (!temes.has(t)) avis(x, 'el tema «' + t + '» no és a sala.js.')
    if (x.nivell && !NIVELLS.includes(x.nivell)) avis(x, 'el nivell ha de ser fàcil, mitjà o difícil.')
    if (x.durada != null && typeof x.durada !== 'number') avis(x, 'la durada ha de ser un número de minuts, sense cometes.')
  }
  for (const r of dades.recursos) {
    if (r.imatge && !r.alt) avis(r, 'hi falta «alt», la descripció de la imatge per a qui no la veu.')
    if (!r.questionari) { if (!r.enllac && !r.imatge) avis(r, 'hi falta «enllac» o «imatge».'); continue }
    llista(r.preguntes).forEach((p, i) => {
      if (!p.opcions?.[p.correcta]) avis(r, 'la pregunta ' + (i + 1) + ' no té ben indicada la resposta correcta (la primera opció és la 0).')
      if (!p.explicacio) avis(r, 'la pregunta ' + (i + 1) + ' no té explicació.')
    })
  }
  for (const g of dades.guies) for (const id of llista(g.recursos)) if (typeof id === 'string' && !dades.recursos.some(r => r.id === id)) avis(g, 'enllaça el recurs «' + id + '», que no existeix.')
  avisos.forEach(a => console.warn('Taller de repàs · ' + a))
}

/* ---------- Peces comunes ---------- */
const imatge = s => dades.sala.escena
  ? h('img', { src: dades.sala.escena.carpeta + 'quadre-' + s.id + '.webp', alt: '', width: 328, height: 316, class: 'tl-pintura' })
  : h('img', { src: base + 'imatges/' + s.id + '.svg', alt: '', width: 240, height: 200 })
const externa = url => /^https?:/.test(url)

function filtres(items, camps, enCanviar, inicial = {}) {
  const valors = { ...inicial }
  const defs = {
    tema: ['Tema', it => llista(it.tema), id => nomTema(id)],
    tipus: ['Tipus', it => llista(it.tipus), x => x],
    nivell: ['Dificultat', it => llista(it.nivell), majuscula],
    durada: ['Durada', it => DURADES.filter(d => it.durada != null && d[2](it.durada)).map(d => d[0]), v => DURADES.find(d => d[0] === v)[1]]
  }
  const ordreFix = { tema: [...temes.keys()], nivell: NIVELLS, durada: DURADES.map(d => d[0]) }
  const camp = c => {
    const [nom, treu, text] = defs[c]
    let ops = [...new Set(items.flatMap(treu))]
    ops = ordreFix[c] ? ordreFix[c].filter(o => ops.includes(o)) : ops.sort(perOrdre)
    if (ops.length < 2 && !inicial[c]) return null           // un filtre amb una sola opció no serveix
    if (inicial[c] && !ops.includes(inicial[c])) ops.unshift(inicial[c])
    const opcio = o => h('option', { value: o, selected: valors[c] === o }, text(o))
    const grups = c === 'tema'
      ? dades.sala.blocs.map(b => { const f = b.temes.filter(t => ops.includes(t.id)); return f.length && h('optgroup', { label: b.nom }, f.map(t => opcio(t.id))) })
      : ops.map(opcio)
    return h('label', { class: 'tl-camp' }, h('span', {}, nom),
      h('select', { onchange: e => { valors[c] = e.target.value; enCanviar() } }, h('option', { value: '' }, 'Tots'), grups))
  }
  const peces = camps.map(camp).filter(Boolean)
  return { peces, passa: it => camps.every(c => !valors[c] || defs[c][1](it).includes(valors[c])),
    neteja() { peces.forEach(p => p.querySelector('select').value = ''); camps.forEach(c => valors[c] = ''); enCanviar() } }
}

function fitxa(r, ambSeccio) {
  const s = seccio(r.seccio || 'preparat'), accions = []
  if (r.questionari) {
    accions.push(h('a', { class: 'tl-boto', href: '#prova/questionari/' + r.id }, r.boto || 'Comença'))
    const pendents = fallades(r).length
    if (pendents) accions.push(h('a', { class: 'tl-boto tl-boto-clar', href: '#prova/fallades/' + r.id }, pendents === 1 ? 'Repassa la que et falta' : 'Repassa les ' + pendents + ' que et falten'))
  } else if (r.imatge) accions.push(h('button', { class: 'tl-boto', type: 'button', onclick: () => visor(r) }, r.boto || 'Obre la làmina'))
  else if (r.enllac) accions.push(h('a', { class: 'tl-boto', href: r.enllac, target: '_blank', rel: 'noopener' }, r.boto || 'Obre', h('span', { class: 'tl-ocult' }, ' (s’obre en una pestanya nova)')))
  else accions.push(h('a', { class: 'tl-boto', href: '#preparat/guia/' + r.id }, 'Obre la guia'))
  if (r.enllacBuits) accions.push(h('a', { class: 'tl-boto tl-boto-clar', href: r.enllacBuits, target: '_blank', rel: 'noopener' }, 'Versió amb buits', h('span', { class: 'tl-ocult' }, ' (s’obre en una pestanya nova)')))
  const dada = (n, v) => v && h('div', {}, h('dt', {}, n), h('dd', {}, v))
  return h('article', { class: 'tl-fitxa' },
    obligatori(r) && h('p', { class: 'tl-compta' }, 'Obligatori. Compta per a nota.'),
    h('h3', {}, r.titol), h('p', {}, ric(r.descripcio || '')),
    h('dl', {},
      ambSeccio && dada('Apartat', s.nom),
      dada('Tema', llista(r.tema).map(nomTema).join(', ')),
      dada('Tipus', llista(r.tipus).join(', ') || (r.seccio ? '' : 'Guia d’estudi')),
      dada('Hi treballes', r.continguts),
      dada('Durada', r.durada != null && 'Uns ' + r.durada + ' minuts'),
      r.nivell && dada('Dificultat', h('span', { class: 'tl-nivell', 'data-n': NIVELLS.indexOf(r.nivell) + 1 }, majuscula(r.nivell))),
      dada('Idioma', r.idioma), dada('Font', r.font)),
    h('div', { class: 'tl-accions' }, accions))
}

function buit(s) {
  const altres = SECCIONS.filter(x => x !== s && elements(x.id).length)
  return h('div', { class: 'tl-buit' },
    h('div', { class: 'tl-prestatge', 'aria-hidden': 'true' }, h('span', {})),
    h('div', {},
      h('h2', {}, 'Aquest prestatge encara és buit'),
      h('p', {}, 'La professora hi anirà posant els materials durant el curs. Hi trobaràs:'),
      h('ul', { class: 'tl-hihaura' }, s.hiHaura.map(x => h('li', {}, x))),
      altres.length > 0 && [h('p', {}, 'Mentrestant, ja pots fer servir:'), h('div', { class: 'tl-accions' }, altres.map(a => h('a', { class: 'tl-boto', href: '#' + a.id }, a.nom)))]))
}

/* Llista de fitxes amb filtres */
function cataleg(items, camps, tema, ambSeccio) {
  const compte = h('p', { class: 'tl-compte', role: 'status' }), graella = h('div', { class: 'tl-fitxes' })
  const pinta = () => {
    const v = items.filter(f.passa)
    compte.textContent = compta(v.length, 'recurs', 'recursos')
    graella.replaceChildren(...(v.length ? v.map(r => fitxa(r, ambSeccio)) : [senseResultats(f)]))
  }
  const f = filtres(items, camps, pinta, tema ? { tema } : {})
  pinta()
  return [f.peces.length > 0 && h('div', { class: 'tl-filtres' }, f.peces), f.peces.length > 0 && compte, graella]
}
const senseResultats = (f, enNetejar) => h('div', { class: 'tl-cap' }, h('p', {}, 'No hi ha res amb aquests filtres.'),
  h('button', { class: 'tl-boto', type: 'button', onclick: () => { enNetejar?.(); f.neteja() } }, 'Treu els filtres'))

/* ---------- Visor de làmines ---------- */
function visor(r) {
  let buits = false, zoom = 100
  const img = h('img', { alt: r.alt || r.titol })
  const tela = h('div', { class: 'tl-tela', tabindex: 0, role: 'group', 'aria-label': 'Làmina. Quan és ampliada, la pots desplaçar.' }, img)
  const zoomText = h('output', {}, '100 %')
  const amplia = d => { zoom = Math.min(400, Math.max(100, zoom + d)); img.style.width = zoom + '%'; img.style.maxHeight = zoom > 100 ? 'none' : ''; zoomText.textContent = zoom + ' %' }
  const boto = (t, f, p) => h('button', { type: 'button', class: 'tl-boto tl-boto-clar', onclick: f, ...p }, t)
  const versio = r.imatgeBuits && [boto('Completa', () => tria(false)), boto('Amb buits', () => tria(true))]
  const tria = b => { buits = b; img.src = b ? r.imatgeBuits : r.imatge; versio && versio.forEach((x, i) => x.setAttribute('aria-pressed', b === !!i)) }
  const d = h('dialog', { class: 'tl-visor', 'aria-label': r.titol, onclose: () => d.remove() },
    h('div', { class: 'tl-visor-dalt' }, h('h2', {}, r.titol), h('button', { type: 'button', class: 'tl-boto', onclick: () => d.close() }, 'Tanca')),
    h('div', { class: 'tl-eines' }, versio && h('div', { role: 'group', 'aria-label': 'Versió' }, versio),
      h('div', { role: 'group', 'aria-label': 'Mida' }, boto('−', () => amplia(-50), { 'aria-label': 'Redueix' }), zoomText, boto('+', () => amplia(50), { 'aria-label': 'Amplia' })),
      boto('Imprimeix', () => imprimeix(r, buits))),
    tela, r.credit && h('p', { class: 'tl-credit' }, r.credit))
  tria(false); arrel.append(d); d.showModal()
}
function imprimeix(r, buits) {
  const img = h('img', { alt: '' }), full = h('div', { class: 'tl-full' }, h('p', {}, r.titol), img, r.credit && h('small', {}, r.credit))
  const estil = h('style')
  img.onload = () => {
    estil.textContent = '@page{margin:12mm;size:A4 ' + (img.naturalWidth > img.naturalHeight ? 'landscape' : 'portrait') + '}'
    document.head.append(estil); document.body.append(full); document.body.classList.add('tl-imprimint')
    const fi = () => { full.remove(); estil.remove(); document.body.classList.remove('tl-imprimint') }
    addEventListener('afterprint', fi, { once: true }); print()
  }
  img.src = buits ? r.imatgeBuits : r.imatge
}

/* ---------- Diccionari ---------- */
function diccionari(tema) {
  let mode = 'llista', text = '', estat = '', ordre = 1, posicio = 0, joc = null
  const cos = h('div'), compte = h('p', { class: 'tl-compte', role: 'status' })
  const dominat = () => new Set(desat.llegeix('dominats'))
  const visibles = () => { const d = dominat(), q = pla(text.trim())
    return dades.conceptes.filter(c => f.passa(c) && (!q || pla(c.terme).includes(q)) && (!estat || (estat === 'si') === d.has(c.terme))).sort((a, b) => ordre * perOrdre(a.terme, b.terme)) }
  const cerca = h('input', { type: 'search', autocomplete: 'off', oninput: e => { text = e.target.value; canvia() } })
  const selEstat = h('select', { onchange: e => { estat = e.target.value; canvia() } }, h('option', { value: '' }, 'Tots'), h('option', { value: 'no' }, 'Per repassar'), h('option', { value: 'si' }, 'Els que ja domino'))
  const canvia = () => { joc = null; posicio = 0; pinta() }
  const f = filtres(dades.conceptes, ['tema'], canvia, tema ? { tema } : {})
  const pestanya = (m, t) => h('button', { type: 'button', class: 'tl-pestanya', 'data-m': m, onclick: () => { mode = m; canvia() } }, t)
  const pestanyes = h('div', { class: 'tl-pestanyes', role: 'group', 'aria-label': 'Com vols treballar' }, pestanya('llista', 'Consulta la llista'), pestanya('targetes', 'Practica amb targetes'))

  function pinta() {
    pestanyes.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === mode))
    const v = visibles()
    compte.textContent = compta(v.length, 'concepte', 'conceptes') + '. En domines ' + v.filter(c => dominat().has(c.terme)).length + '.'
    if (!v.length) return cos.replaceChildren(senseResultats(f, () => { text = cerca.value = ''; estat = selEstat.value = '' }))
    cos.replaceChildren(mode === 'llista' ? enLlista(v) : enTargetes(v))
  }
  function enLlista(v) {
    const grups = Map.groupBy ? Map.groupBy(v, c => pla(c.terme)[0].toUpperCase()) : v.reduce((m, c) => { const l = pla(c.terme)[0].toUpperCase(); return m.set(l, [...(m.get(l) || []), c]) }, new Map())
    return h('div', { class: 'tl-glossari' }, [...grups].map(([l, cs]) => h('section', { 'aria-label': 'Lletra ' + l }, h('span', { class: 'tl-lletra', 'aria-hidden': 'true' }, l),
      h('div', {}, cs.map(c => h('article', {}, h('h3', {}, c.terme), h('p', {}, ric(c.definicio)),
        c.exemple && h('p', { class: 'tl-exemple' }, h('b', {}, 'Exemple: '), ric(c.exemple)),
        h('label', { class: 'tl-marca' }, h('input', { type: 'checkbox', checked: dominat().has(c.terme), onchange: e => { desat.commuta('dominats', c.terme, e.target.checked)
          compte.textContent = compta(v.length, 'concepte', 'conceptes') + '. En domines ' + v.filter(x => dominat().has(x.terme)).length + '.'; peu() } }), 'Ja el domino')))))))
  }
  function enTargetes(v) {
    joc ||= mescla(v)
    if (posicio >= joc.length) {
      const falten = joc.filter(c => !dominat().has(c.terme))
      return h('div', { class: 'tl-final' }, h('h3', { tabindex: -1 }, 'Has acabat les targetes'),
        h('p', {}, falten.length ? 'Domines ' + (joc.length - falten.length) + ' de ' + joc.length + ' conceptes. Torna a mirar els que et falten.' : 'Domines tots els conceptes d’aquesta tria.'),
        h('div', { class: 'tl-accions' }, falten.length > 0 && h('button', { type: 'button', class: 'tl-boto', onclick: () => { joc = mescla(falten); posicio = 0; mostraTargeta() } }, 'Repassa ' + (falten.length === 1 ? 'el que et falta' : 'els ' + falten.length + ' que et falten')),
          h('button', { type: 'button', class: 'tl-boto tl-boto-clar', onclick: () => { joc = mescla(v); posicio = 0; mostraTargeta() } }, 'Torna a començar')))
    }
    const c = joc[posicio], davant = h('span', { class: 'tl-cara' }, h('strong', {}, c.terme), h('small', {}, 'Pensa què vol dir i gira la targeta'))
    const darrere = h('span', { class: 'tl-cara tl-darrere', 'aria-hidden': 'true' }, h('span', {}, ric(c.definicio)), c.exemple && h('span', { class: 'tl-exemple' }, h('b', {}, 'Exemple: '), ric(c.exemple)))
    const decideix = si => { desat.commuta('dominats', c.terme, si); posicio++; peu(); mostraTargeta() }
    const respostes = h('div', { class: 'tl-accions', hidden: true }, h('button', { type: 'button', class: 'tl-boto tl-boto-clar', onclick: () => decideix(false) }, 'Encara l’he de repassar'), h('button', { type: 'button', class: 'tl-boto', onclick: () => decideix(true) }, 'Ja el domino'))
    const targeta = h('button', { type: 'button', class: 'tl-targeta', onclick: () => {
      const girada = targeta.classList.toggle('girada'); davant.setAttribute('aria-hidden', girada); darrere.setAttribute('aria-hidden', !girada); if (girada) respostes.hidden = false } }, davant, darrere)
    return h('div', { class: 'tl-joc' }, h('p', { class: 'tl-pas' }, 'Targeta ' + (posicio + 1) + ' de ' + joc.length), targeta, respostes)
  }
  function mostraTargeta() { pinta(); (cos.querySelector('.tl-targeta') || cos.querySelector('h3'))?.focus() }
  pinta()
  return [pestanyes, h('div', { class: 'tl-filtres' }, h('label', { class: 'tl-camp tl-camp-gran' }, h('span', {}, 'Busca una paraula'), cerca), f.peces,
    h('label', { class: 'tl-camp' }, h('span', {}, 'Mostra'), selEstat),
    h('label', { class: 'tl-camp' }, h('span', {}, 'Ordre'), h('select', { onchange: e => { ordre = +e.target.value; canvia() } }, h('option', { value: 1 }, 'De la A a la Z'), h('option', { value: -1 }, 'De la Z a la A')))), compte, cos]
}

/* ---------- Qüestionaris ---------- */
const fallades = q => { const k = new Set(desat.llegeix('fallades:' + q.id)); return llista(q.preguntes).filter(p => k.has(p.pregunta)) }
function questionari(q, nomesFallades) {
  const cos = h('div', { class: 'tl-joc' })
  const comenca = ps => { let i = 0; const malament = []
    const pinta = () => {
      if (i === ps.length) return final(ps, malament)
      const p = ps[i], avis = h('div', { role: 'status' })
      const ops = mescla(p.opcions.map((o, k) => ({ text: o.text ?? o, per: o.perque, be: k === p.correcta })))
      const botons = ops.map(o => h('button', { type: 'button', class: 'tl-opcio', onclick: e => {
        botons.forEach((b, k) => { b.disabled = true; if (ops[k].be) b.classList.add('be') })
        if (!o.be) { e.currentTarget.classList.add('no'); malament.push(p) }
        desat.commuta('fallades:' + q.id, p.pregunta, !o.be); peu()
        const seg = h('button', { type: 'button', class: 'tl-boto', onclick: () => { i++; pinta() } }, i + 1 < ps.length ? 'Pregunta següent' : 'Mira com ha anat')
        avis.append(h('div', { class: 'tl-explica' + (o.be ? ' be' : '') }, h('strong', {}, o.be ? 'Correcte' : 'No és aquesta'), !o.be && o.per && h('p', {}, ric(o.per)),
          !o.be && h('p', {}, 'La resposta correcta és: ', h('b', {}, ops.find(x => x.be).text)), paragrafs(p.explicacio))); cos.append(seg); seg.focus({ preventScroll: true }); seg.scrollIntoView({ block: 'nearest' }) } }, o.text))
      const titol = h('h2', { tabindex: -1 }, p.pregunta)
      cos.replaceChildren(h('p', { class: 'tl-pas' }, 'Pregunta ' + (i + 1) + ' de ' + ps.length), h('progress', { max: ps.length, value: i, 'aria-hidden': 'true' }), titol,
        ...(p.imatge ? [h('img', { src: p.imatge, alt: p.alt || '' })] : []), h('div', { class: 'tl-opcions' }, botons), avis)
      if (i) titol.focus()
    }
    pinta() }
  const final = (ps, malament) => {
    const t = h('h2', { tabindex: -1 }, malament.length ? 'Has encertat ' + (ps.length - malament.length) + ' de ' + ps.length : ps.length === 1 ? 'L’has encertada' : 'Les has encertades totes')
    cos.replaceChildren(t, malament.length ? h('p', {}, 'Llegeix les explicacions i torna a provar les que has fallat.') : h('p', {}, 'Pots triar un altre recurs o tornar-hi un altre dia.'),
      h('ol', { class: 'tl-repas' }, malament.map(p => h('li', {}, h('h3', {}, p.pregunta), h('p', {}, h('b', {}, 'Resposta: '), p.opcions[p.correcta].text ?? p.opcions[p.correcta]), paragrafs(p.explicacio)))),
      h('div', { class: 'tl-accions' }, malament.length > 0 && h('button', { type: 'button', class: 'tl-boto', onclick: () => comenca(mescla(malament)) }, malament.length === 1 ? 'Torna a provar la que has fallat' : 'Torna a provar les ' + malament.length + ' que has fallat'),
        h('button', { type: 'button', class: 'tl-boto tl-boto-clar', onclick: () => comenca(mescla(q.preguntes)) }, 'Repeteix-ho tot'), h('a', { class: 'tl-boto tl-boto-clar', href: '#prova' }, 'Tria un altre recurs')))
    t.focus() }
  const f = fallades(q)
  comenca(nomesFallades && f.length ? mescla(f) : mescla(q.preguntes))
  return cos
}

/* ---------- SOS ---------- */
function sos(tema) {
  let text = ''
  const cos = h('div'), compte = h('p', { class: 'tl-compte', role: 'status' })
  const tot = d => pla([d.pregunta, d.exemple, d.paraules, ...llista(d.resposta)].filter(Boolean).join(' '))
  const pinta = () => {
    const q = pla(text.trim()), v = dades.dubtes.filter(d => f.passa(d) && (!q || q.split(/\s+/).every(p => tot(d).includes(p))))
    compte.textContent = compta(v.length, 'dubte resolt', 'dubtes resolts')
    cos.replaceChildren(...(v.length ? v.map(d => h('details', { class: 'tl-dubte' }, h('summary', {}, h('span', {}, d.pregunta), h('small', {}, [...llista(d.tipus), ...llista(d.tema).map(nomTema)].join(', '))),
      h('div', {}, paragrafs(d.resposta), d.imatge && h('img', { src: d.imatge, alt: d.alt || '', loading: 'lazy' }),
        d.compara && h('div', { class: 'tl-taula', tabindex: 0, role: 'group', 'aria-label': 'Taula de comparació' }, h('table', {}, h('thead', {}, h('tr', {}, h('td'), d.compara.columnes.map(c => h('th', { scope: 'col' }, c)))),
          h('tbody', {}, d.compara.files.map(([c, ...r]) => h('tr', {}, h('th', { scope: 'row' }, c), r.map(x => h('td', {}, ric(x)))))))),
        d.exemple && h('p', { class: 'tl-exemple' }, h('b', {}, 'Exemple: '), ric(d.exemple))))) : [senseResultats(f, () => { text = cerca.value = '' })]))
  }
  const cerca = h('input', { type: 'search', autocomplete: 'off', oninput: e => { text = e.target.value; pinta() } })
  const f = filtres(dades.dubtes, ['tema', 'tipus'], pinta, tema ? { tema } : {})
  pinta()
  return [h('div', { class: 'tl-filtres' }, h('label', { class: 'tl-camp tl-camp-gran' }, h('span', {}, 'Busca el teu dubte'), cerca), f.peces), compte, cos]
}

/* ---------- Guies d'estudi ---------- */
function guia(g) {
  const k = 'llista:' + g.id, progres = h('p', { class: 'tl-compte', role: 'status' })
  const punts = llista(g.comprovacio), pinta = () => { const s = desat.llegeix(k); progres.textContent = 'Ja en saps ' + punts.filter(p => s.includes(p)).length + ' de ' + punts.length + '.' }
  const bloc = (t, x) => x && h('section', {}, h('h2', {}, t), x)
  const ul = (a, tag = 'ul') => llista(a).length > 0 && h(tag, {}, llista(a).map(x => h('li', {}, ric(x))))
  if (punts.length) pinta()
  const rec = llista(g.recursos).map(r => typeof r === 'string' ? dades.recursos.find(x => x.id === r) : null).filter(Boolean)
  return h('div', { class: 'tl-guia' },
    bloc('Què és imprescindible', ul(g.imprescindibles)),
    punts.length > 0 && bloc('Marca el que ja saps', [progres, h('div', { class: 'tl-comprova' }, punts.map(p => h('label', { class: 'tl-marca' }, h('input', { type: 'checkbox', checked: desat.llegeix(k).includes(p), onchange: e => { desat.commuta(k, p, e.target.checked); pinta(); peu() } }), h('span', {}, ric(p)))))]),
    bloc('Preguntes que hauries de saber respondre', ul(g.preguntes)),
    bloc('Com estudiar-ho', ul(g.consells)),
    bloc('Organitza el repàs', ul(g.planificacio, 'ol')),
    rec.length > 0 && bloc('Recursos que t’ajudaran', h('div', { class: 'tl-fitxes' }, rec.map(r => fitxa(r, true)))))
}

/* ---------- Pàgines ---------- */
/* La portada pot ser una habitació dibuixada (sala.js, «escena») o, si la sala no en té, el moble de prestatges. */
const pantallaAmpla = matchMedia('(min-width:1200px)')
const benvinguda = () => 'Tria què necessites. ' + (SECCIONS.some(x => x.obligatori) ? 'El que és obligatori compta per a nota. La resta et serveix per estudiar.' : 'Tot és optatiu i no compta per a nota.')
const posa = ([x, y, w, a]) => 'left:' + x + '%;top:' + y + '%;width:' + w + '%;height:' + a + '%'
const TITOL_TEMES = 'O busca per tema i escull què vols repassar'

function llom(t, zona) {
  const n = etiquetaCompte(tots().filter(x => deTema(x, t.id)))
  return h('li', {}, h('a', { class: 'tl-llom', href: '#tema/' + t.id, style: posa(zona) },
    h('span', { class: 'tl-llom-text', 'aria-hidden': 'true' }, t.llom || t.nom),
    h('span', { class: 'tl-cartell' }, h('b', {}, t.nom), ' ', h('small', {}, n))))
}
function quadre(x) {
  const n = elements(x.id)
  return [h('small', { class: 'tl-estat' + (n.length ? '' : ' es-buit') }, etiquetaCompte(n)), x.obligatori && h('em', { class: 'tl-segell' }, 'Obligatori')]
}
function habitacio() {
  const e = dades.sala.escena, z = e.zones
  const cap = zona => h('header', { class: 'tl-rotol', style: zona && posa(zona) }, h('h1', { tabindex: -1 }, 'Taller de repàs'), h('p', { class: 'tl-subtitol' }, 'El gabinet del saber'), h('p', { class: 'tl-entrada' }, benvinguda()))
  const fons = (nom, w, a) => h('img', { class: 'tl-fons', src: e.carpeta + nom, alt: '', width: w, height: a, onload: ev => ev.target.parentNode.classList.remove('tl-carregant') })
  const nomBloc = (b, zona) => h('h3', { class: 'tl-placa', style: posa(zona) }, b.nom)
  if (pantallaAmpla.matches) return h('div', { class: 'tl-habitacio' }, h('div', { class: 'tl-escena tl-carregant' }, fons('sala.webp', 2400, 2108), cap(z.titol),
    h('nav', { 'aria-label': 'Apartats del taller' }, h('ul', {}, SECCIONS.map(x => h('li', {}, h('a', { class: 'tl-penjat', href: '#' + x.id },
      h('span', { class: 'tl-tela-quadre', style: posa(z[x.id]) }, quadre(x)),
      h('span', { class: 'tl-cartela', style: posa(z[x.id + '-et']) }, h('b', {}, x.nom), h('span', {}, x.necessitat))))))),
    h('nav', { 'aria-labelledby': 'tl-temes' }, h('h2', { id: 'tl-temes', class: 'tl-fris', style: posa(z.fris) }, TITOL_TEMES),
      dades.sala.blocs.map((b, i) => h('section', {}, nomBloc(b, z['bloc-' + (i + 1)]), h('ul', {}, b.temes.map(t => llom(t, z[t.id + '-ll']))))))))
  // pantalles petites: la paret, l'escriptori i les lleixes, una cosa sota l'altra
  return h('div', { class: 'tl-habitacio tl-habitacio-petita' }, cap(),
    h('nav', { 'aria-label': 'Apartats del taller' }, h('ul', { class: 'tl-paret' }, SECCIONS.map(x => h('li', {}, h('a', { class: 'tl-penjat', href: '#' + x.id },
      h('span', { class: 'tl-tela-quadre' }, imatge(x), quadre(x)), h('span', { class: 'tl-cartela' }, h('b', {}, x.nom), h('span', {}, x.necessitat))))))),
    fons('escriptori.webp', 1368, 772),
    h('nav', { class: 'tl-biblioteca', 'aria-labelledby': 'tl-temes' }, h('h2', { id: 'tl-temes' }, TITOL_TEMES),
      dades.sala.blocs.map((b, i) => { const [x, y, w, a] = e.lleixes[i], dins = q => [(q[0] - x) / w * 100, (q[1] - y) / a * 100, q[2] / w * 100, q[3] / a * 100]
        return h('section', { class: 'tl-tram' }, fons('lleixa-' + (i + 1) + '.webp', 639, 682), nomBloc(b, dins(z['bloc-' + (i + 1)])), h('ul', {}, b.temes.map(t => llom(t, dins(z[t.id + '-ll']))))) })))
}

function portada() {
  if (dades.sala.escena) return [habitacio()]
  const s = dades.sala, o = s.obra
  return [
    h('header', { class: 'tl-portada' },
      h('div', {}, h('h1', { tabindex: -1 }, 'Taller de repàs'), h('p', { class: 'tl-subtitol' }, 'El gabinet del saber'),
        h('p', { class: 'tl-entrada' }, benvinguda())),
      o && h('figure', { class: 'tl-obra' }, h('span', { class: 'tl-marc' }, h('img', { src: o.imatge, alt: o.alt })), h('figcaption', {}, h('i', {}, o.titol), o.peu))),
    h('div', { class: 'tl-moble' },
      h('nav', { 'aria-label': 'Apartats del taller' }, h('ul', { class: 'tl-ninxols' }, SECCIONS.map(x => { const n = elements(x.id)
        return h('li', {}, h('a', { href: '#' + x.id, class: n.length ? null : 'es-buit' }, h('span', { class: 'tl-ninxol' }, imatge(x)),
          h('span', { class: 'tl-etiqueta' }, h('b', {}, h('i', {}, num(x)), ' ', x.nom), h('span', {}, x.necessitat), h('small', {}, etiquetaCompte(n)), x.obligatori && h('em', {}, 'Obligatori'))) ) }))),
      h('nav', { class: 'tl-calaixos', 'aria-labelledby': 'tl-temes' }, h('h2', { id: 'tl-temes' }, TITOL_TEMES),
        h('div', {}, s.blocs.map((b, i) => h('section', { class: 'tl-lleixa tl-pell-' + (i % 3 + 1), style: '--llibres:' + b.temes.length }, h('h3', {}, b.nom), h('ul', {}, b.temes.map(t => h('li', {}, h('a', { class: 'tl-llibre', href: '#tema/' + t.id },
          t.imatge && h('img', { src: t.imatge, alt: '', loading: 'lazy' }), h('span', {}, t.nom), h('small', {}, etiquetaCompte(tots().filter(x => deTema(x, t.id))))))))))))) ]
}
const tots = () => SECCIONS.flatMap(s => elements(s.id))

const capcalera = (titol, intro, s) => h('header', { class: 'tl-cap-seccio' }, h('div', {}, s && h('span', { class: 'tl-ninxol' }, imatge(s)), h('div', {}, h('h1', { tabindex: -1 }, titol), intro && h('p', {}, ric(intro)))))
const altres = s => h('nav', { class: 'tl-altres', 'aria-label': 'Altres apartats' }, h('h2', {}, 'Altres apartats'), h('ul', {}, SECCIONS.filter(x => x !== s).map(x => h('li', {}, h('a', { href: '#' + x.id }, imatge(x), h('span', {}, x.nom))))))
const interior = (s, titol, intro, ...cos) => [capcalera(titol, intro, s), h('div', { class: 'tl-taula-treball' }, h('div', {}, cos, altres(s)))]

function paginaSeccio(s, tema) {
  const fitxes = s.id === 'preparat' ? [...dades.guies, ...dades.recursos.filter(r => r.seccio === s.id)] : dades.recursos.filter(r => r.seccio === s.id)
  const cos = []
  if (s.obligatori && elements(s.id).length) cos.push(h('p', { class: 'tl-obligatori' }, 'Les activitats d’aquest apartat són obligatòries i compten per a nota.'))
  if (!elements(s.id).length) cos.push(buit(s))
  if (s.id === 'diccionari' && dades.conceptes.length) cos.push(diccionari(tema))
  if (s.id === 'sos' && dades.dubtes.length) cos.push(sos(tema))
  if (fitxes.length) { if (elements(s.id).length > fitxes.length) cos.push(h('h2', { class: 'tl-mes' }, 'Altres recursos')); cos.push(cataleg(fitxes, ['tema', 'tipus', 'nivell', 'durada'], tema)) }
  return interior(s, s.nom, s.intro, cos)
}
function paginaTema(id) {
  const c = dades.conceptes.filter(x => deTema(x, id)).length, d = dades.dubtes.filter(x => deTema(x, id)).length
  const r = [...dades.recursos, ...dades.guies].filter(x => deTema(x, id)).sort((a, b) => SECCIONS.indexOf(seccio(a.seccio || 'preparat')) - SECCIONS.indexOf(seccio(b.seccio || 'preparat')))
  const drecera = (s, t) => h('a', { class: 'tl-drecera', href: '#' + s + '/tema/' + id }, imatge(seccio(s)), h('span', {}, h('b', {}, seccio(s).nom), t))
  const cos = !c && !d && !r.length
    ? h('div', { class: 'tl-buit' }, h('div', { class: 'tl-prestatge', 'aria-hidden': 'true' }, h('span')), h('div', {}, h('h2', {}, 'Encara no hi ha res d’aquest tema'), h('p', {}, 'La professora hi anirà posant els materials durant el curs. Mentrestant, pots mirar un altre tema.'),
        h('div', { class: 'tl-accions' }, [...temes.values()].filter(t => tots().some(x => deTema(x, t.id))).map(t => h('a', { class: 'tl-boto', href: '#tema/' + t.id }, t.nom)))))
    : [(c > 0 || d > 0) && h('div', { class: 'tl-dreceres' }, c > 0 && drecera('diccionari', compta(c, 'concepte', 'conceptes')), d > 0 && drecera('sos', compta(d, 'dubte resolt', 'dubtes resolts'))), h('div', { class: 'tl-fitxes' }, r.map(x => fitxa(x, true)))]
  const t = temes.get(id), pag = interior(null, t.nom, 'Tot el que hi ha al taller sobre aquest tema.', cos)
  if (t.imatge) pag[0].firstChild.prepend(h('figure', { class: 'tl-quadre' }, h('img', { src: t.imatge, alt: '' }), h('figcaption', {}, h('i', {}, t.obra), ' ', t.peu)))
  return pag
}

function peu() {
  const e = arrel.querySelector('.tl-peu'); if (!e) return
  e.replaceChildren(...(desat.claus().length ? [h('p', {}, 'Els teus avenços es guarden només en aquest aparell. ', h('button', { type: 'button', onclick: () => { if (confirm('Vols esborrar tot el que has marcat en aquest aparell?')) { desat.esborra(); visita() } } }, 'Esborra’ls'))] : []))
}

function visita() {
  const [a, b, c] = decodeURIComponent(location.hash.slice(1)).split('/'), s = seccio(a)
  let titol = 'Taller de repàs', cos, tornar = null
  const taller = ['#', 'Torna al taller']
  const q = s && ['questionari', 'fallades'].includes(b) && dades.recursos.find(r => r.questionari && r.id === c)
  const g = s && b === 'guia' && dades.guies.find(x => x.id === c)
  if (q) { titol = q.titol; tornar = ['#prova', 'Surt i torna a Posa’t a prova']; cos = interior(s, q.titol, q.descripcio, questionari(q, b === 'fallades')) }
  else if (g) { titol = g.titol; tornar = ['#preparat', 'Torna a Prepara’t per a la prova']; cos = interior(s, g.titol, g.descripcio, guia(g)) }
  else if (s) { titol = s.nom; tornar = taller; cos = paginaSeccio(s, b === 'tema' && temes.has(c) ? c : null) }
  else if (a === 'tema' && temes.has(b)) { titol = nomTema(b); tornar = taller; cos = paginaTema(b) }
  else cos = portada()
  document.title = titol + ' · ' + dades.sala.nom
  document.querySelectorAll('dialog.tl-visor').forEach(d => d.remove())
  const sala = [dades.sala.tornar, 'Torna a la ' + dades.sala.nom.toLowerCase()]
  arrel.replaceChildren(
    h('div', { class: 'tl-barra' }, h('a', { class: tornar ? 'tl-enrere' : null, href: (tornar || sala)[0] }, (tornar || sala)[1]), tornar ? h('a', { href: sala[0] }, dades.sala.nom) : h('a', { href: dades.sala.museu }, 'Museu')),
    ...(mostra ? [h('div', { class: 'tl-avis' }, h('p', {}, h('b', {}, 'Vista de prova. '), 'Els exemples que veus no són materials reals i l’alumnat no els veu.'),
      h('p', {}, avisos.length ? 'Cal revisar:' : 'No s’ha trobat cap error a les fitxes.'), avisos.length > 0 && h('ul', {}, avisos.map(x => h('li', {}, x))))] : []),
    h('main', {}, cos), h('footer', { class: 'tl-peu' }))
  peu()
  if (visita.feta) { scrollTo(0, 0); arrel.querySelector('h1').focus({ preventScroll: true }) }
  visita.feta = true
}

function inicia() {
  arrel = document.getElementById('taller')
  for (const b of dades.sala.blocs) for (const t of b.temes) temes.set(t.id, t)
  for (const s of SECCIONS) Object.assign(s, dades.sala.apartats?.[s.id])
  revisa(); addEventListener('hashchange', visita); visita()
  if (dades.sala.escena) pantallaAmpla.addEventListener('change', () => { if (arrel.querySelector('.tl-habitacio')) visita() })
}

if (mostra) document.write('<script src="continguts/mostra.js"><\/script>')
})()
