/* Taller de repàs · motor del Diccionari i de SOS Història. Serveix per a totes les sales.
   Dades: Quadern.diccionari([…]), Quadern.verbs([…]), Quadern.sos([…]), Quadern.errors([…]). Quins fitxers es carreguen ho diu «dades» a quadern-sala.js.
   No es desa ni s'envia res de l'alumne. */
(() => {
'use strict'
const Q = window.Quadern, PAR = [], VERBS = [], DUBTES = [], ERRORS = []
Q.diccionari = l => PAR.push(...l); Q.verbs = l => VERBS.push(...l); Q.sos = l => DUBTES.push(...l); Q.errors = l => ERRORS.push(...l)

/* ---------- Eines comunes ---------- */
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f·]/g, '').replace(/[’']/g, ' ')
const slug = s => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
/* Distància entre dues paraules, per perdonar errades d'ortografia */
const dist = (a, b) => { let p = [...Array(b.length + 1).keys()]
  for (let i = 1; i <= a.length; i++) { const f = [i]; for (let j = 1; j <= b.length; j++) f[j] = Math.min(p[j] + 1, f[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = f }
  return p[b.length] }
const semblants = (a, b) => dist(a, b) <= (a.length > 7 ? 2 : a.length > 3 ? 1 : 0)
const DIEC = w => w ? `https://dlc.iec.cat/Results?DecEntradaText=${encodeURIComponent(w)}&AllInfoMorf=False&OperEntrada=0&OperDef=0&OperEx=0&OperSubEntrada=0&OperAreaTematica=0&InfoMorfType=0&OperCatGram=False&AccentSen=False&CurrentPage=0&refineSearch=0&Actualitzacions=False` : 'https://dlc.iec.cat/'
const NOVA = '<span class="ocult"> (s’obre en una pestanya nova)</span>'
/* «c1 25» → enllaç a la pàgina 25 de la presentació amb el codi c1 */
const presentacio = (S, v) => { if (!v) return ''; const [k, n] = v.split(' '), p = S.temes.flatMap(t => t.presentacions).find(p => p.codi === k)
  return p ? `<a href="${p.pdf}#page=${n}" target="_blank" rel="noopener">«${p.nom}», pàgina ${n}${NOVA}</a>` : '' }
const adreca = h => { if (location.hash !== h) history.replaceState(null, '', h) }
const TOTS = (S, general) => [['', 'Tots'], ...S.temes.map(t => [t.codi, t.nom]), ['G', general]]
const filtreTema = (S, general, tots) => `<div class="tries" role="group" aria-label="Tema">${TOTS(S, general).map(([k, n]) => `<button type="button" data-t="${k}">${k ? n : tots}</button>`).join('')}</div>`
const marca = (d, atr, v) => d.querySelectorAll(`[data-${atr}]`).forEach(b => b.setAttribute('aria-pressed', b.dataset[atr] === v))
const portaA = e => { if (e && matchMedia('(max-width:820px)').matches) e.scrollIntoView({ block: 'start', behavior: 'smooth' }) }

/* ==================== DICCIONARI ==================== */
Q.apartat('diccionari', c => { const { S } = c
  PAR.sort((a, b) => a.p.localeCompare(b.p, 'ca'))
  const perSlug = {}; PAR.forEach(p => { p.s = slug(p.p); p.l = norm(p.p)[0].toUpperCase(); p.cerca = norm(p.p + ' ' + (p.a || '')); perSlug[p.s] = p })
  const LL = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'], est = { t: c.t ? c.t.codi : '', l: 'A', q: '', p: null }
  const dibuixos = S.dibuixosParaules || {}
  const diec = `<aside class="postit pi-groc diec"><h2>No trobes la paraula que busques?</h2><p>Pot ser que no l’hàgim inclòs al nostre diccionari. No passa res! També pots consultar el diccionari oficial de la llengua catalana.</p><p>${c.fletxa('a')}<a class="fort" href="${DIEC()}" target="_blank" rel="noopener">Consulta el DIEC ↗${NOVA}</a></p></aside>`
  c.arrel.innerHTML = c.llibreta(
    `<header class="cap-ap">${c.lloc('diccionari.png')}<div><h1 tabindex="-1">Diccionari de la sala</h1><p>Les paraules que necessites per entendre la història.</p></div></header>
    <p class="llarg intro">Hi ha alguna paraula que no entens? Busca-la aquí. Hi trobaràs una explicació senzilla, un exemple i altres paraules relacionades que et poden ajudar a entendre-la millor.</p>
    <label class="cerca-gran">Quina paraula busques?<input type="search" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
    ${filtreTema(S, 'Vocabulari general de Ciències Socials', 'Totes les paraules')}
    <div class="llista-paraules" aria-live="polite"></div>
    <a class="postit pi-rosa crida-verbs" href="#diccionari/verbs"><strong>Què em demana la professora?</strong><span>Explica, justifica, compara… Què vol dir cada verb dels exàmens.</span></a>`,
    `<div class="entrada" aria-live="polite"></div>${diec}
    <nav class="agenda" aria-label="Índex alfabètic"><ul>${LL.map(l => `<li><button type="button" data-l="${l}">${l}</button></li>`).join('')}</ul></nav>`, 'dic')
  const $ = s => c.arrel.querySelector(s), cerca = $('input'), llista = $('.llista-paraules'), ent = $('.entrada')
  const delTema = p => !est.t || p.t.includes(est.t)
  const enllac = p => `<li><a href="#diccionari/paraula/${p.s}" ${est.p === p ? 'aria-current="true"' : ''}>${p.p}</a></li>`
  function pintaLlista() {
    marca(c.arrel, 't', est.t); marca(c.arrel, 'l', est.q ? '' : est.l)
    c.arrel.querySelectorAll('[data-l]').forEach(b => b.disabled = !PAR.some(p => p.l === b.dataset.l && delTema(p)))
    if (!est.q) { let l = PAR.filter(p => p.l === est.l && delTema(p)); llista.innerHTML = `<h2 class="gran-ll">${est.l} ${est.l.toLowerCase()}</h2><ul>${l.map(enllac).join('')}</ul>`; return }
    const q = norm(est.q).trim(), dins = PAR.filter(p => p.cerca.includes(q) || (q.length > 4 && dist(q, norm(p.p)) < 2)), l = dins.filter(delTema).sort((a, b) => b.cerca.startsWith(q) - a.cerca.startsWith(q))
    if (l.length) { llista.innerHTML = `<ul>${l.map(enllac).join('')}</ul>`; return }
    if (dins.length) { llista.innerHTML = `<p>En aquest tema no hi és, però la tenim en un altre:</p><ul>${dins.map(enllac).join('')}</ul>`; return }
    const s = q.length > 2 ? PAR.map(p => [Math.min(...p.cerca.split(' ').concat(p.cerca).map(x => dist(q, x))), p]).filter(x => x[0] <= Math.max(1, Math.floor(q.length / 3))).sort((a, b) => a[0] - b[0]).slice(0, 5).map(x => x[1]) : []
    llista.innerHTML = `${s.length ? `<p>Volies dir…?</p><ul>${s.map(enllac).join('')}</ul>` : ''}<div class="no-hi-es"><p>Aquesta paraula encara no és al nostre diccionari. Comprova si l’has escrita correctament o busca-la al DIEC.</p><p>${c.fletxa('a')}<a class="fort" href="${DIEC(est.q.trim())}" target="_blank" rel="noopener">Busca «${esc(est.q.trim())}» al DIEC ↗${NOVA}</a></p></div>`
  }
  const bloc = (cl, t, x) => x ? `<div class="${cl}"><h3>${t}</h3><p class="llarg">${x}</p></div>` : ''
  const dib = p => dibuixos[p.p] ? `<div class="dib-paraula">${c.lloc(dibuixos[p.p] + '.png')}</div>` : ''
  function pintaParaula(p) {
    const rel = (p.r || []).map(r => perSlug[slug(r)]).filter(Boolean), v = presentacio(S, p.v)
    c.titol(p.p + ' · Diccionari')
    ent.innerHTML = `<article class="paraula">${dib(p)}<h2>${p.p}</h2><div class="blau"><h3>Què vol dir?</h3><p class="llarg">${p.d}</p></div>${bloc('ex', 'Per exemple…', p.x)}${bloc('facil', 'Dit fàcil…', p.f)}${bloc('compte', 'Compte!', p.n)}
      ${rel.length ? `<div class="rel"><h3>Paraules relacionades</h3><ul>${rel.map(enllac).join('')}</ul></div>` : ''}${v ? `<p class="on"><b>On ho hem treballat?</b> ${v}</p>` : ''}</article>`; c.omple()
  }
  const pintaVerbs = () => { c.titol('Què em demana la professora?'); ent.innerHTML = `<section class="verbs"><h2 class="subt">Què em demana la professora?</h2><p class="llarg">Obre el verb que no tinguis clar.</p>${VERBS.map(v => `<details name="verb"><summary><b>${v.p}</b><span>${v.d}</span></summary><div class="llarg"><p><i>Enunciat:</i> ${v.e}</p><p class="blau"><i>Una bona resposta:</i> ${v.x}</p></div></details>`).join('')}</section>`; ent.querySelectorAll('summary').forEach(s => s.onclick = () => ent.querySelectorAll('details').forEach(d => { if (d !== s.parentNode) d.open = false })) }
  cerca.oninput = () => { est.q = cerca.value; pintaLlista() }
  c.arrel.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return
    if ('l' in b.dataset) { est.l = b.dataset.l; est.q = cerca.value = ''; pintaLlista(); portaA(llista) }
    if ('t' in b.dataset) { est.t = b.dataset.t; const t = S.temes.find(t => t.codi === est.t); adreca('#diccionari' + (t ? '/tema/' + t.id : '')); primera(); pintaLlista() } })
  const primera = () => { if (!PAR.some(p => p.l === est.l && delTema(p))) est.l = PAR.find(delTema).l }
  c.omple()
  let vist = false
  return { ves: ([x, y]) => {
    if (x === 'paraula' && perSlug[y]) { est.p = perSlug[y]; if (!est.q) est.l = est.p.l; if (!delTema(est.p)) est.t = ''; pintaLlista(); pintaParaula(est.p); if (vist) portaA(ent) }
    else if (x === 'verbs') { est.p = null; pintaLlista(); pintaVerbs(); portaA(ent) }
    else { const t = x === 'tema' && S.temes.find(t => t.id === y); if (t) est.t = t.codi; primera(); est.p = null; pintaLlista(); if (!ent.innerHTML || !vist) { const p = PAR.find(p => p.l === est.l && delTema(p)); pintaParaula(p); c.titol('Diccionari') } }
    vist = true } }
})

/* ==================== SOS HISTÒRIA ==================== */
const TIPUS = [['N', 'No entenc res!', 'Els continguts més bàsics'], ['M', 'Se m’embolica tot!', 'Conceptes que s’assemblen'], ['P', 'Però… per què?', 'Causes i conseqüències'], ['Q', 'Qui era qui?', 'Personatges i relacions'], ['A', 'Això va passar abans o després?', 'Dates i ordre dels fets'], ['E', 'Ho estava entenent malament?', 'Errors habituals']]
Q.apartat('sos', c => { const { S } = c
  const tot = [], perSlug = {}
  DUBTES.forEach((g, i) => g.l.forEach(d => { d.g = g; d.t0 = g.t; d.s = slug(d.q); d.cerca = norm([d.q, d.t, d.i, d.n, d.k, d.a, (d.d || []).join(' ')].filter(Boolean).join(' ')); d.titol = norm(d.q + ' ' + (d.a || '') + ' ' + (d.d || []).join(' ')); d.mots = [...new Set(d.titol.split(/[^a-z0-9]+/).filter(w => w.length > 2))]; perSlug[d.s] = d; tot.push(d) }))
  const est = { t: c.t ? c.t.codi : '', c: '', q: '', obert: null, bloc: null, errors: false }
  const drec = `<ul class="tres">${[['No entenc una paraula', '#diccionari', 'Diccionari'], ['Necessito veure-ho dibuixat', '#atles', 'Atles del coneixement'], ['Vull tornar a mirar l’explicació', '#sos/presentacions', 'Presentacions del tema']].map(([a, h, b]) => `<li>${a} ${c.fletxa('a')} <a href="${h}">${b}</a></li>`).join('')}</ul>`
  const encara = `<h2>Encara no ho entens?</h2><p>Cap problema! Apunta el dubte a la llibreta i pregunta-m’ho a classe.</p><p>Si tu tens aquest dubte, segurament algun company també el té i no s’atreveix a preguntar-lo.</p>${drec}`
  c.arrel.innerHTML = c.llibreta(
    `<header class="cap-ap">${c.lloc('sos.png')}<div><h1 tabindex="-1">SOS Història</h1><p>Allò que no has entès, que has oblidat o que no t’has atrevit a preguntar.</p></div></header>
    <div class="llarg intro"><p>Estàs estudiant i hi ha alguna cosa que no et quadra? Se’t barregen els personatges? No entens per què va passar una cosa o quina diferència hi ha entre dos conceptes?</p><p>Tranquil, probablement no ets l’únic.</p><p>Busca el teu dubte i intentarem resoldre’l amb poques paraules, exemples i alguna comparació que t’ajudi a entendre-ho millor.</p></div>
    <p class="postit pi-groc petit-pi">Preguntar no és cap tonteria. Quedar-te amb el dubte quan el pots resoldre, una mica sí.</p>
    <label class="cerca-gran">Què és el que no entens?<input type="search" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
    ${filtreTema(S, 'Dubtes generals de Ciències Socials', 'Tots els temes')}
    <div class="tipus" role="group" aria-label="Tipus de dubte">${TIPUS.map(([k, n, d]) => `<button type="button" data-c="${k}"><b>${n}</b><span>${d}</span></button>`).join('')}</div>
    <a class="boto-vermell" href="#sos/compte">Compte, que això ho confons!</a>`,
    `<div class="dubtes-sos"></div><aside class="postit pi-verd encara">${encara}</aside>`, 'sos-ll')
  const $ = s => c.arrel.querySelector(s), cerca = $('input'), out = $('.dubtes-sos')
  const p = (cl, t, x) => x ? `<div class="${cl}">${t ? `<h4>${t}</h4>` : ''}${x.split('\n').map(y => `<p>${y}</p>`).join('')}</div>` : ''
  const paraules = d => (d.d || []).map(w => `<a href="#diccionari/paraula/${slug(w)}">${w}</a>`).join(', ')
  const repas = d => { const v = presentacio(S, d.v), w = paraules(d), m = d.m && S.dades.atles ? `<a href="#atles/${d.m}">mira-ho a l’Atles</a>` : ''; const l = [v && 'Presentació: ' + v, w && 'Diccionari: ' + w, m && 'Dibuixat: ' + m].filter(Boolean); return l.length ? `<div class="repas"><h4>Vols repassar-ho?</h4><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></div>` : '' }
  const resposta = d => `<div class="resposta llarg">${p('blau', '', d.t)}${p('imagina', 'Imagina’t que…', d.i)}${p('compte', 'Compte!', d.n)}${p('queda', 'Queda’t amb això.', d.k)}${repas(d)}<button type="button" class="copia" data-copia="${d.s}">Copia l’enllaç d’aquesta pregunta</button></div>`
  const dubte = d => `<li class="dubte" id="q-${d.s}"><h3><button type="button" data-q="${d.s}" aria-expanded="${est.obert === d}">${d.q}</button></h3>${est.obert === d ? resposta(d) : ''}</li>`
  const delFiltre = d => (!est.t || d.g.t === est.t) && (!est.c || d.c.includes(est.c))
  /* Cerca: totes les paraules han de sortir a la pregunta o a la resposta; si no n'hi ha cap, es perdonen errades */
  const BUIDES = /^(que|qui|per|com|els|les|una|uns|amb|del|dels|van|era|eren|vol|dir|son|hi|ha|es|el|la|de|en|i|a|un|no|si|al|quina|quin|diferencia|entre)$/
  function busca(q) { const w = norm(q).split(/[^a-z0-9]+/).filter(x => x && !BUIDES.test(x)); if (!w.length) return norm(q).trim() ? tot.filter(d => d.titol.includes(norm(q).trim())) : []
    const punts = d => w.reduce((n, x) => n + (d.titol.includes(x) ? 3 : d.cerca.includes(x) ? 1 : -99), 0)
    const r = tot.map(d => [punts(d), d]).filter(x => x[0] > 0); if (r.length) return r.sort((a, b) => b[0] - a[0]).map(x => x[1])
    return tot.filter(d => w.every(x => d.titol.includes(x) || d.mots.some(m => semblants(x, m)))) }
  function pinta() {
    marca(c.arrel, 't', est.t); marca(c.arrel, 'c', est.c)
    if (est.errors) { out.innerHTML = `<section class="errors"><h2 class="subt">Compte, que això ho confons!</h2><p class="llarg">Obre la frase i veuràs per què està malament.</p><ul>${ERRORS.filter(e => !est.t || e.g === est.t).map(e => `<li><details><summary>${e.e}</summary><div class="llarg"><p>${e.c}</p>${e.v ? `<p class="on">${presentacio(S, e.v)}</p>` : ''}</div></details></li>`).join('')}</ul></section>`; return }
    if (est.q.trim() || est.c) { const l = (est.q.trim() ? busca(est.q) : tot).filter(delFiltre)
      out.innerHTML = l.length ? `<p class="quants">${l.length === 1 ? 'Un dubte' : l.length + ' dubtes'}${est.c ? ` · ${TIPUS.find(x => x[0] === est.c)[1]}` : ''} <button type="button" class="treu">Treu els filtres</button></p><ul>${l.map(dubte).join('')}</ul>`
        : `<div class="no-hi-es">${encara}</div><button type="button" class="treu">Treu els filtres</button>`; return }
    const noms = Object.fromEntries(TOTS(S, 'Dubtes generals de Ciències Socials'))
    if (est.bloc) { const g = est.bloc; out.innerHTML = `<p><button type="button" class="treu" data-g="-1">← Tots els blocs</button></p><h2 class="tema-sos t-${g.t}">${g.g}</h2><ul>${g.l.map(dubte).join('')}</ul>`; return }
    let ult = ''; out.innerHTML = DUBTES.filter(g => !est.t || g.t === est.t).map(g => { const cap = g.t !== ult ? `<h2 class="tema-sos t-${g.t}">${noms[g.t]}</h2>` : ''; ult = g.t
      return `${cap}<section class="bloc-sos"><h3><button type="button" data-g="${DUBTES.indexOf(g)}">${g.g}<small>${g.l.length} dubtes</small></button></h3></section>` }).join('')
  }
  const obre = (d, mou) => { est.obert = d; if (d) { est.bloc = d.g; c.titol(d.q); adreca('#sos/pregunta/' + d.s) } pinta(); c.omple()
    const e = d && document.getElementById('q-' + d.s); if (e) { if (mou) e.scrollIntoView({ block: 'center' }); e.querySelector('button').focus({ preventScroll: true }) } }
  cerca.oninput = () => { est.q = cerca.value; est.errors = false; est.obert = null; pinta() }
  c.arrel.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const D = b.dataset
    if (D.t !== undefined) { est.t = D.t; est.obert = est.bloc = null; const t = S.temes.find(t => t.codi === est.t); adreca('#sos' + (t ? '/tema/' + t.id : '')); pinta() }
    else if (D.c) { est.c = est.c === D.c ? '' : D.c; est.errors = false; est.obert = null; pinta(); portaA(out) }
    else if (D.g) { est.bloc = DUBTES[+D.g] || null; est.obert = null; if (!est.bloc) adreca('#sos'); pinta(); const n = out.querySelector('button'); n.focus({ preventScroll: true }); if (n.getBoundingClientRect().top < 0 || matchMedia('(max-width:820px)').matches) out.scrollIntoView() }
    else if (D.q) { const d = perSlug[D.q]; const y = b.getBoundingClientRect().top; obre(est.obert === d ? null : d); const n = out.querySelector(`[data-q="${D.q}"]`); scrollBy(0, n.getBoundingClientRect().top - y); n.focus({ preventScroll: true }) }
    else if (D.copia) { const u = location.href.split('#')[0] + '#sos/pregunta/' + D.copia; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => b.textContent = 'Enllaç copiat!', () => prompt('Copia l’enllaç:', u)) }
    else if (b.classList.contains('treu')) { est.q = cerca.value = est.c = ''; est.obert = null; pinta() } })
  c.omple()
  return { ves: ([x, y]) => { est.errors = false
    if (x === 'pregunta' && perSlug[y]) { est.q = cerca.value = est.c = est.t = ''; est.errors = false; return obre(perSlug[y], true) }
    if (x === 'compte') { est.errors = true; est.obert = null; c.titol('Compte, que això ho confons!'); pinta(); return portaA(out) }
    if (x === 'presentacions') { out.innerHTML = `<h2 class="subt">Presentacions</h2>${S.temes.map(t => `<h3 class="de-tema">${t.nom}</h3><ol class="presentacions">${t.presentacions.map(p => `<li><a href="${p.pdf}" target="_blank" rel="noopener">${p.nom}</a></li>`).join('')}</ol>`).join('')}`; return portaA(out) }
    const t = x === 'tema' && S.temes.find(t => t.id === y); est.t = t ? t.codi : ''; est.obert = est.bloc = null; c.titol('SOS Història'); pinta() } }
})
window.Apartats = { norm, slug, esc, presentacio, NOVA, adreca, marca, portaA }
})()
