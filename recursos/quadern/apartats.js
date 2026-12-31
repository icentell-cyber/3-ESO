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
const marca = (d, atr, v) => d.querySelectorAll(`[data-${atr}]`).forEach(b => b.setAttribute('aria-pressed', b.dataset[atr] === v))
const portaA = e => { if (e && matchMedia('(max-width:820px)').matches) e.scrollIntoView({ block: 'start', behavior: 'smooth' }) }

/* A tots dos apartats, l'índex és a l'esquerra i el que cliques surt a la pàgina de la dreta. */
const PISTA = (c, x) => `<p class="pista-a">${c.fletxa('b')} ${x}</p>`
const cercador = (l, x) => `<label class="cerca-gran">${l}<input type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${x}"></label>`

/* ==================== DICCIONARI ==================== */
Q.apartat('diccionari', c => { const { S } = c
  PAR.sort((a, b) => a.p.localeCompare(b.p, 'ca'))
  const per = {}; PAR.forEach(p => { p.s = slug(p.p); p.l = norm(p.p)[0].toUpperCase(); p.cerca = norm(p.p + ' ' + (p.a || '')); per[p.s] = p })
  const LL = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].filter(l => PAR.some(p => p.l === l)), dibuixos = S.dibuixosParaules || {}
  let l = 'A', ara = null
  c.arrel.innerHTML = c.llibreta(`<header class="cap-ix"><h1 tabindex="-1">Diccionari</h1><p>Busca una paraula o tria una lletra.</p></header>
    ${cercador('Quina paraula no entens?', 'Per exemple: ' + ((S.exemples || [])[0] || 'mecenes'))}
    <nav class="lletres" aria-label="Lletres">${LL.map(x => `<button type="button" data-l="${x}">${x}</button>`).join('')}</nav>
    <div class="llista-ix" aria-live="polite"></div>
    <a class="extra-ix" href="#diccionari/verbs"><b>Paraules dels exàmens</b><span>Explica, justifica, compara… Què t’estic demanant?</span></a>`, '<div class="mostra-a" aria-live="polite"></div>', 'ix')
  const $ = s => c.arrel.querySelector(s), cerca = $('input'), llista = $('.llista-ix'), out = $('.mostra-a')
  const enllac = p => `<li><a href="#diccionari/paraula/${p.s}" ${p === ara ? 'aria-current="true"' : ''}>${p.p}</a></li>`
  function pinta() { const q = norm(cerca.value).trim(); marca(c.arrel, 'l', q ? '' : l)
    if (!q) { llista.innerHTML = `<ul>${PAR.filter(p => p.l === l).map(enllac).join('')}</ul>`; return }
    const r = PAR.filter(p => p.cerca.includes(q)).sort((a, b) => b.cerca.startsWith(q) - a.cerca.startsWith(q))
    if (r.length) { llista.innerHTML = `<ul>${r.map(enllac).join('')}</ul>`; return }
    const s = q.length > 2 ? PAR.map(p => [Math.min(...p.cerca.split(' ').concat(p.cerca).map(x => dist(q, x))), p]).filter(x => x[0] <= Math.max(1, Math.floor(q.length / 3))).sort((a, b) => a[0] - b[0]).slice(0, 5).map(x => x[1]) : []
    llista.innerHTML = s.length ? `<p>Volies dir…?</p><ul>${s.map(enllac).join('')}</ul>` : `<p class="no-hi">No la tenim. <a href="${DIEC(cerca.value.trim())}" target="_blank" rel="noopener">Busca «${esc(cerca.value.trim())}» al DIEC${NOVA}</a></p>` }
  const bloc = (cl, t, x) => x ? `<div class="${cl}"><h3>${t}</h3><p>${x}</p></div>` : ''
  const paraula = p => { const v = presentacio(S, p.v); c.titol(p.p + ' · Diccionari')
    out.innerHTML = `<article class="full-ix">${dibuixos[p.p] && S.tinta ? `<img class="dib-ix" src="${S.tinta}${dibuixos[p.p]}.webp" alt="" hidden onload="this.hidden=false">` : ''}<h2 tabindex="-1">${p.p}</h2><p class="gran-ix">${p.d}</p>${bloc('ex', 'Per exemple', p.x)}${bloc('facil', 'Dit fàcil', p.f)}${bloc('compte', 'Compte!', p.n)}${v ? `<p class="on"><b>A classe:</b> ${v}</p>` : ''}</article>` }
  const verbs = () => { c.titol('Paraules dels exàmens'); out.innerHTML = `<article class="full-ix"><h2 tabindex="-1">Paraules dels exàmens</h2><p class="gran-ix">Mira el verb de la pregunta: et diu què has de fer.</p><dl class="verbs-ix">${VERBS.map(v => `<div><dt>${v.p}</dt><dd>${v.d}<span><i>Pregunta:</i> ${v.e}</span><span><i>Resposta:</i> ${v.x}</span></dd></div>`).join('')}</dl></article>` }
  cerca.oninput = pinta
  c.arrel.addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b) { l = b.dataset.l; cerca.value = ''; pinta() } })
  let vist = false
  return { ves: ([x, y]) => { const p = x === 'paraula' && per[y]; ara = p || null
    if (p) { if (!cerca.value) l = p.l; paraula(p) } else if (x === 'verbs') verbs(); else { out.innerHTML = PISTA(c, 'Clica una paraula i la veuràs aquí.'); c.titol('Diccionari') }
    pinta(); if (vist && (p || x === 'verbs')) { portaA(out); out.querySelector('h2').focus({ preventScroll: true }) }; vist = true } }
})

/* ==================== SOS HISTÒRIA ==================== */
Q.apartat('sos', c => { const { S } = c, tot = [], per = {}, blocs = {}
  DUBTES.forEach(g => { g.s = slug(g.g); blocs[g.s] = g; g.l.forEach(d => { d.g = g; d.s = slug(d.q); d.cerca = norm([d.q, d.t, d.i, d.n, d.k, d.a, (d.d || []).join(' ')].filter(Boolean).join(' ')); d.titol = norm(d.q + ' ' + (d.a || '') + ' ' + (d.d || []).join(' ')); d.mots = [...new Set(d.titol.split(/[^a-z0-9]+/).filter(w => w.length > 2))]; per[d.s] = d; tot.push(d) }) })
  const grups = [...S.temes.map(t => [t.codi, t.nom]), ['G', 'Per a tots els temes']]
  let ara = '', obert = null
  c.arrel.innerHTML = c.llibreta(`<header class="cap-ix"><h1 tabindex="-1">SOS Història</h1><p>Escriu el teu dubte o tria de què va.</p></header>
    ${cercador('Què és el que no entens?', 'Per exemple: ' + ((S.exemples || [])[1] || 'indulgències'))}<nav class="blocs-ix" aria-label="De què va el teu dubte?"></nav>`, '<div class="mostra-a" aria-live="polite"></div>', 'ix')
  const $ = s => c.arrel.querySelector(s), cerca = $('input'), nav = $('nav.blocs-ix'), out = $('.mostra-a')
  const actiu = s => s === ara ? 'aria-current="true"' : ''
  const index = () => nav.innerHTML = `<a class="confons" href="#sos/compte" ${actiu('compte')}>Això ho confon tothom!</a>` + grups.map(([k, n], i) => { const l = DUBTES.filter(g => g.t === k); return l.length ? `<section class="grup-a" style="--s:${['#ffc1bf', '#aae2e2', '#ffe27a'][i % 3]}"><h2>${n}</h2><ul>${l.map(g => `<li><a href="#sos/bloc/${g.s}" ${actiu(g.s)}>${g.g}</a></li>`).join('')}</ul></section>` : '' }).join('')
  const p = (cl, t, x) => x ? `<div class="${cl}">${t ? `<h4>${t}</h4>` : ''}${x.split('\n').map(y => `<p>${y}</p>`).join('')}</div>` : ''
  const resposta = d => { const v = presentacio(S, d.v); return `<div class="resposta">${p('blau', '', d.t)}${p('imagina', 'Imagina’t que…', d.i)}${p('compte', 'Compte!', d.n)}${p('queda', '', d.k)}${v ? `<p class="on"><b>A classe:</b> ${v}</p>` : ''}</div>` }
  const llista = l => `<ul class="dubtes-ix">${l.map(d => `<li id="q-${d.s}"><button type="button" data-q="${d.s}" aria-expanded="${d === obert}">${d.q}</button>${d === obert ? resposta(d) : ''}</li>`).join('')}</ul>`
  /* Cerca: totes les paraules han de sortir a la pregunta o a la resposta; si no n'hi ha cap, es perdonen errades */
  const BUIDES = /^(que|qui|per|com|els|les|una|uns|amb|del|dels|van|era|eren|vol|dir|son|hi|ha|es|el|la|de|en|i|a|un|no|si|al|quina|quin|diferencia|entre)$/
  function busca(q) { const w = norm(q).split(/[^a-z0-9]+/).filter(x => x && !BUIDES.test(x)); if (!w.length) return tot.filter(d => d.titol.includes(norm(q).trim()))
    const punts = d => w.reduce((n, x) => n + (d.titol.includes(x) ? 3 : d.cerca.includes(x) ? 1 : -99), 0)
    const r = tot.map(d => [punts(d), d]).filter(x => x[0] > 0); if (r.length) return r.sort((a, b) => b[0] - a[0]).map(x => x[1])
    return tot.filter(d => w.every(x => d.titol.includes(x) || d.mots.some(m => semblants(x, m)))) }
  function pinta() { index(); const q = cerca.value.trim(), full = (t, x) => out.innerHTML = `<article class="full-ix"><h2 tabindex="-1">${t}</h2>${x}</article>`
    if (q) { const l = busca(q).slice(0, 25); return l.length ? full(l.length === 1 ? 'He trobat un dubte' : 'He trobat aquests dubtes', llista(l)) : full('No l’he trobat', '<p class="gran-ix">Prova amb una altra paraula. Si no surt, apunta el dubte a la llibreta i pregunta-m’ho a classe.</p>') }
    if (ara === 'compte') return full('Això ho confon tothom!', `<p class="gran-ix">En vermell, la frase equivocada. A sota, la correcta.</p><ul class="errors-ix">${ERRORS.map(e => `<li><s>${e.e}</s><p>${e.c}</p></li>`).join('')}</ul>`)
    const g = blocs[ara]; if (g) return full(g.g, `<p class="gran-ix">Clica la pregunta que t’estiguis fent.</p>${llista(g.l)}`)
    out.innerHTML = PISTA(c, 'Tria un tema de la llista i aquí veuràs els dubtes.') }
  cerca.oninput = () => { ara = ''; obert = null; pinta() }
  c.arrel.addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; const d = per[b.dataset.q], y = b.getBoundingClientRect().top
    obert = obert === d ? null : d; if (!cerca.value.trim()) adreca(obert ? '#sos/pregunta/' + d.s : '#sos/bloc/' + d.g.s); pinta(); const n = out.querySelector(`[data-q="${d.s}"]`); scrollBy(0, n.getBoundingClientRect().top - y); n.focus({ preventScroll: true }) })
  let vist = false
  return { ves: ([x, y]) => { cerca.value = ''; obert = null; ara = ''
    if (x === 'pregunta' && per[y]) { obert = per[y]; ara = obert.g.s } else if (x === 'bloc' && blocs[y]) ara = y; else if (x === 'compte') ara = 'compte'
    pinta(); c.titol(obert ? obert.q : blocs[ara] ? blocs[ara].g : 'SOS Història')
    if (obert) document.getElementById('q-' + obert.s).scrollIntoView({ block: 'center' }); else if (vist && ara) { portaA(out); out.querySelector('h2').focus({ preventScroll: true }) }
    vist = true } }
})
window.Apartats = { verbs: VERBS, paraules: PAR, norm, slug, esc, presentacio, NOVA, adreca, marca, portaA }
})()
