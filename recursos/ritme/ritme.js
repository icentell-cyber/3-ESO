/* Al teu ritme · motor comú a totes les sales. Les dades de cada tema són a sala-X/ritme/.
   Adreces: #pas i #cat (els dos camins) · #pas/temps/llegeix/2 (camí / part / pas / pantalla).
   No es desa ni s'envia cap dada de l'alumne: només les estrelles, en aquest navegador. */
(() => {
'use strict'
let D, arrel, so
const CAMINS = { pas: ['Pas a pas', 'Paraules, imatges i jocs. Una cosa cada vegada.'], cat: ['Aprenc català', 'El mateix tema, amb paraules traduïdes a la teva llengua.'] }
const PASSOS = [['paraules', 'Paraules', 'hear_,_to'], ['llegeix', 'Llegeix', 'read_book_,_to'], ['juga', 'Juga', 'playing_cards'], ['llibreta', 'Llibreta', 'pencil_and_paper']]
const LL = { es: 'Castellano', fr: 'Français', ar: 'العربية', uk: 'Українська', ru: 'Русский' }
const JOCS = { escolta: ['Escolta i toca', 'hear_,_to'], sillabes: ['Fes la paraula', 'write_,_to'], parelles: ['Parelles', 'look_,_to'], relaciona: ['Uneix', 'talk_3_,_to'], ordena: ['Ordena', 'order_1_,_to'], classifica: ['On va?', 'point_,_to'], completa: ['Completa la frase', 'pencil'], frase: ['Fes la frase', 'talk_1_,_to'] }
const mem = { get: k => { try { return JSON.parse(localStorage.getItem('ritme:' + k)) } catch { return null } }, set: (k, v) => { try { localStorage.setItem('ritme:' + k, JSON.stringify(v)) } catch {} } }
const $ = s => arrel.querySelector(s), $$ = s => [...arrel.querySelectorAll(s)]
const barreja = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
const net = t => t.replace(/\*/g, ''), fort = t => t.replace(/\*([^*]+)\*/g, '<mark>$1</mark>')
const src = k => D.imatges[k] ? (D.img || 'img/') + k + '.webp' : (D.picto || '../../recursos/ritme/picto/') + k.replace(/[_,]+/g, '-').replace(/-$/, '') + '.svg'
const fons = u => (window.RITME_FITXERS || {})[u] || u
const pic = (k, peu) => `<span class="pic ${D.imatges[k] ? 'obra' : 'picto'}"><img src="${fons(src(k))}" alt="${D.imatges[k] ? D.imatges[k][0] : ''}">${peu && D.imatges[k] ? `<small>${D.imatges[k][1]}</small>` : ''}</span>`
const SO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
const veu = (t, c = '') => `<button type="button" class="so ${c}" data-veu="${net(t).replace(/"/g, '&quot;')}" aria-label="Escolta">${SO}${c === 'gran' ? '<span>Escolta</span>' : ''}</button>`
const digues = t => { const f = D.veu[net(t)]; if (so) so.pause(); if (!f) return; so = new Audio(fons((D.veus || 'veu/') + f + '.mp3')); so.play().catch(() => {}) }
const estrelles = n => `<span class="estrelles" role="img" aria-label="${n || 0} de 3 estrelles">${[1, 2, 3].map(i => `<svg viewBox="0 0 24 24" class="${i <= n ? 'si' : ''}"><path d="M12 2l3 6.6 7 .8-5.200 4.800 1.500 7L12 17.600 5.700 21.200l1.500-7L2 9.400l7-.8z"/></svg>`).join('')}</span>`
const llengua = () => mem.get('llengua') || ''

/* ---------- Pantalles ---------- */
function inici() { return `<header class="cap"><h1 tabindex="-1">Al teu ritme</h1><p>${D.nom}</p></header><p class="avis">La professora et diu quin camí has de fer.</p><div class="camins">${Object.entries(CAMINS).map(([k, c]) => `<a class="cami c-${k}" href="#${k}">${pic(k === 'pas' ? 'point_,_to' : 'talk_3_,_to')}<strong>${c[0]}</strong><span>${c[1]}</span></a>`).join('')}</div>` }
function cami(c) { return `<header class="cap"><h1 tabindex="-1">${CAMINS[c][0]}</h1><p>${D.nom}</p></header>${c === 'cat' ? tria() : ''}<ol class="parts">${D.parts.map((p, i) => { const f = fet(c, p); return `<li><a href="#${c}/${p.id}">${pic(p.img)}<b class="n">${i + 1}</b><strong>${p.nom}</strong>${estrelles(f)}</a></li>` }).join('')}</ol>` }
const fet = (c, p) => { const n = p[c].jocs.map((_, i) => mem.get(`${D.id}/${c}/${p.id}/${i}`) || 0); return n.every(x => x) ? Math.round(n.reduce((a, b) => a + b) / n.length) : n.some(x => x) ? 1 : 0 }
const tria = () => `<label class="llengua">La meva llengua <select data-ll><option value="">Tria-la</option>${Object.entries(LL).map(([k, n]) => `<option value="${k}" ${k === llengua() ? 'selected' : ''}>${n}</option>`).join('')}<option value="x" ${llengua() === 'x' ? 'selected' : ''}>Una altra · Other</option></select></label>`
/* Llengües que no tenim: s'obre el traductor de Google amb el text ja posat i l'alumne hi tria la seva */
const trad = (t, o) => { const l = llengua(); return !l ? '' : l === 'x' ? `<a class="trad" target="_blank" rel="noopener" href="https://translate.google.com/?sl=ca&op=translate&text=${encodeURIComponent(net(t))}">Tradueix</a>` : `<span class="trad" lang="${l}" ${l === 'ar' ? 'dir="rtl"' : ''}>${o[l]}</span>` }
const menu = (c, p, a) => `<nav class="passos" aria-label="Passos"><ol>${PASSOS.map(([id, n, i], k) => `<li><a href="#${c}/${p.id}/${id}" ${id === a ? 'aria-current="page"' : ''}>${pic(i)}<span><b>${k + 1}</b> ${n}</span></a></li>`).join('')}</ol></nav>`
const punts = (n, k) => `<p class="punts" aria-label="${k + 1} de ${n}">${Array.from({ length: n }, (_, i) => `<i class="${i < k ? 'fet' : i === k ? 'ara' : ''}"></i>`).join('')}</p>`
const nav = (ant, seg, t = 'Endavant') => `<nav class="nav">${ant ? `<a class="boto clar" href="${ant}">← Enrere</a>` : '<span></span>'}${seg ? `<a class="boto" href="${seg}">${t} →</a>` : ''}</nav>`

function paraules(c, p) { const l = p[c].mots
  return `${c === 'cat' ? tria() : ''}<p class="ordre">${veu('Toca cada paraula i escolta-la.')} Toca cada paraula i escolta-la.</p><ul class="mots">${l.map(m => `<li><button type="button" class="mot" data-veu="${m.m}">${pic(m.i)}<strong>${m.s ? sil(m) : m.m}</strong></button>${c === 'cat' ? `<p>${trad(m.m, m.t)}</p><p class="ex">${veu(m.f)} ${m.f}</p>` : ''}</li>`).join('')}</ul>${nav('#' + c, `#${c}/${p.id}/llegeix`, 'Llegeix')}` }
const article = m => { const x = m.s.join(''); return m.m.slice(0, m.m.length - x.length) }
const sil = m => `<span class="art">${article(m)}</span><span class="sil">${m.s.map((x, i) => `<i class="s${i % 3}">${x}</i>`).join('')}</span>`
function llegeix(c, p, k) { const l = c === 'pas' ? p.pas.idees : p.cat.text, base = `#${c}/${p.id}/llegeix/`
  if (k >= l.length) k = l.length - 1
  const x = l[k], seg = k + 1 < l.length ? base + (k + 1) : `#${c}/${p.id}/juga`
  const cos = x.q ? `<div class="pregunta"><h2 tabindex="-1">${x.q} ${veu(x.q)}</h2><div class="tries">${barreja(x.op).map(o => `<button type="button" class="tria" data-op="${o === x.op[0] ? 1 : ''}">${pic(o[0])}<strong>${o[1]}</strong></button>`).join('')}</div><p class="res" role="status"></p></div>`
    : `<div class="idea ${x.par ? 'doble' : ''}">${x.par ? x.par.map(o => `<figure>${pic(o[0])}<figcaption>${o[1]}</figcaption></figure>`).join('') : pic(x.i, 1)}<div><p class="text">${fort(x.t)}</p>${veu(x.t, 'gran')}${c === 'cat' && llengua() ? `<details><summary>En la meva llengua</summary>${trad(x.t, x.tr)}</details>` : ''}</div></div>`
  return `${c === 'cat' ? tria() : ''}${punts(l.length, k)}${cos}${nav(k ? base + (k - 1) : `#${c}/${p.id}/paraules`, seg, k + 1 < l.length ? 'Endavant' : 'Juga')}` }
function juga(c, p) { const l = p[c].jocs
  return `<p class="ordre">Tria un joc.</p><ul class="jocs">${l.map((j, i) => `<li><a href="#${c}/${p.id}/juga/${i + 1}">${pic(JOCS[j.k][1])}<strong>${JOCS[j.k][0]}</strong>${estrelles(mem.get(`${D.id}/${c}/${p.id}/${i}`))}</a></li>`).join('')}</ul>${nav(`#${c}/${p.id}/llegeix`, `#${c}/${p.id}/llibreta`, 'Llibreta')}` }
function model(m) { const e = (x, t) => `<div>${x === 'Déu' ? '<b class="mot-c">Déu</b>' : pic(x)}<span>${t}</span></div>`
  return m.k === 'linia' ? `<div class="m-linia">${m.l.map(x => e(...x)).join('')}</div>` : m.k === 'cercles' ? `<div class="m-cercles">${m.l.map(x => e(...x)).join('')}</div>` : m.k === 'meitats' ? `<div class="m-meitats">${m.l.map(x => e(...x)).join('')}</div><p>${m.p}</p>` : `<div class="m-obra">${pic(m.i)}${m.l.map(x => `<p>${x}</p>`).join('')}</div>` }
function llibreta(c, p) { const f = `<a class="boto fitxa" href="${fons((D.fitxes || 'fitxes/') + p.id + '-' + c + '.pdf')}" target="_blank" rel="noopener" ${window.RITME_FITXERS ? `download="${p.id}-${c}.pdf"` : ''}>${pic('print')} Obre la fitxa per imprimir</a>`
  const seg = D.parts[D.parts.indexOf(p) + 1], fi = nav(`#${c}/${p.id}/juga`, seg ? `#${c}/${seg.id}` : '#' + c, seg ? 'Part ' + (D.parts.indexOf(seg) + 1) : 'Totes les parts')
  if (c === 'cat') return `<h2>Escriu a la llibreta</h2><ol class="fes"><li>${pic('write_,_to')}<p>Copia les vuit paraules. Al costat, escriu-les en la teva llengua.</p></li><li>${pic('pencil')}<p>Copia i acaba aquestes frases.</p></li></ol><ul class="frases">${p.cat.frases.map(x => `<li><p>${x[0].replace('…', '')} <span class="buit"></span></p><details><summary>Mira el model</summary>${x[0].replace('…', '')} <b>${x[1]}</b>.</details></li>`).join('')}</ul><ol class="fes" start="3"><li>${pic('talk_1_,_to')}<p>Llegeix les frases en veu alta a un company o una companya.</p></li></ol>${f}${fi}`
  const l = p.pas.lli
  return `<div class="dues"><section><h2>${l.t}</h2><ol class="fes">${l.s.map(s => `<li>${pic(s[0])}<p>${s[1]} ${veu(s[1])}</p></li>`).join('')}</ol></section><section class="model"><h3>Queda així</h3>${model(l.m)}</section></div><section class="apres"><h2>He après que…</h2><ul>${p.pas.apres.map(x => `<li>${veu(x)} ${x}</li>`).join('')}</ul></section>${f}${fi}` }

/* ---------- Jocs ---------- */
const BE = ['Molt bé!', 'Sí!', 'Perfecte!']
function joc(c, p, n) { const j = p[c].jocs[n - 1], clau = `${D.id}/${c}/${p.id}/${n - 1}`, mots = p[c].mots; let err = 0, k = 0
  const marc = (dins, tot) => { $('.joc').innerHTML = (tot ? punts(tot, k) : '') + dins + '<p class="res" role="status"></p>'; lliga() }
  const diu = (t, be) => { const r = $('.res'); r.textContent = t; r.className = 'res ' + (be ? 'be' : 'mal') }
  const encert = (b, f) => { b && b.classList.add('ok'); diu(BE[k % 3], 1); setTimeout(f, 1100) }
  const falla = b => { err++; b.classList.add('no'); diu('Torna-ho a provar.'); setTimeout(() => b.classList.remove('no'), 500) }
  const fi = () => { const e = err === 0 ? 3 : err < 3 ? 2 : 1; mem.set(clau, Math.max(e, mem.get(clau) || 0)); const s = p[c].jocs[n]
    $('.joc').innerHTML = `<div class="final"><h2 tabindex="-1">Molt bé!</h2>${estrelles(e)}<p>Has acabat el joc.</p><nav class="nav"><button type="button" class="boto clar" data-torna>Torna-hi</button><a class="boto" href="#${c}/${p.id}/${s ? 'juga/' + (n + 1) : 'llibreta'}">${s ? 'Un altre joc' : 'Llibreta'} →</a></nav></div>`; $('[data-torna]').onclick = pinta; $('.final h2').focus({ preventScroll: true }) }
  const ronda = (l, f) => { const v = () => k < l.length ? f(l[k], () => { k++; v() }) : fi(); v() }
  const J = {
    escolta() { ronda(barreja(mots).slice(0, 5), (m, seg) => { marc(`<h2>Escolta i toca la imatge.</h2>${veu(m.m, 'gran')}<div class="tries tres">${barreja([m, ...barreja(mots.filter(x => x.i !== m.i)).slice(0, 2)]).map(x => `<button type="button" class="tria" data-i="${x.i}" aria-label="${D.imatges[x.i] ? D.imatges[x.i][0] : x.m}">${pic(x.i)}</button>`).join('')}</div>`, 5); digues(m.m)
      $$('.tria').forEach(b => b.onclick = () => { if (b.dataset.i !== m.i) return falla(b); $$('.tria').forEach(x => x.disabled = true); encert(b, seg); $('.res').textContent = m.m }) }) },
    sillabes() { ronda(barreja(mots).slice(0, 4), (m, seg) => { let i = 0; marc(`<h2>Fes la paraula. ${veu(m.m)}</h2><div class="una">${pic(m.i)}</div><p class="ranures"><span class="art">${article(m)}</span>${m.s.map(() => '<b></b>').join('')}</p><div class="peces">${barreja(m.s.map((s, x) => [s, x])).map(([s]) => `<button type="button">${s}</button>`).join('')}</div>`, 4); digues(m.m)
      $$('.peces button').forEach(b => b.onclick = () => { if (b.textContent !== m.s[i]) return falla(b); const r = $$('.ranures b')[i]; r.textContent = m.s[i]; r.className = 's' + i % 3; b.disabled = true; if (++i === m.s.length) { digues(m.m); encert(null, seg) } }) }) },
    parelles() { const l = barreja(mots).slice(0, 4), carta = barreja(l.flatMap((m, x) => [[x, pic(m.i), 'Imatge'], [x, `<strong>${m.m}</strong>`, m.m]])); let ob = [], fets = 0, bloc = 0
      marc(`<h2>Busca la imatge i la paraula.</h2><div class="cartes">${carta.map(([x, h]) => `<button type="button" data-x="${x}" aria-label="Carta tapada"><span>${h}</span></button>`).join('')}</div>`)
      $$('.cartes button').forEach((b, q) => b.onclick = () => { if (bloc || b.classList.contains('ob')) return; b.classList.add('ob'); b.setAttribute('aria-label', carta[q][2]); ob.push(b); if (ob.length < 2) return
        const [a, z] = ob; ob = []; if (a.dataset.x === z.dataset.x) { a.classList.add('ok'); z.classList.add('ok'); digues(l[a.dataset.x].m); diu(BE[fets % 3], 1); if (++fets === 4) setTimeout(fi, 1300) }
        else { bloc = 1; err += .34; setTimeout(() => { [a, z].forEach(t => { t.classList.remove('ob'); t.setAttribute('aria-label', 'Carta tapada') }); bloc = 0 }, 1300) } }) },
    relaciona() { const l = j.l; let a = null, fets = 0; marc(`<h2>${j.q || 'Uneix la imatge i la paraula.'}</h2><p>Toca una imatge i després el nom.</p><div class="uneix"><div>${barreja(l.map((x, i) => i)).map(i => `<button type="button" data-a="${i}">${pic(l[i][0])}</button>`).join('')}</div><div>${barreja(l.map((x, i) => i)).map(i => `<button type="button" data-b="${i}">${l[i][1]}</button>`).join('')}</div></div>`)
      $$('[data-a]').forEach(b => b.onclick = () => { $$('[data-a]').forEach(x => x.classList.remove('tr')); b.classList.add('tr'); a = b })
      $$('[data-b]').forEach(b => b.onclick = () => { if (!a) return diu('Primer toca una imatge.'); if (a.dataset.a !== b.dataset.b) return falla(b); digues(l[b.dataset.b][1]); [a, b].forEach(x => { x.disabled = true; x.classList.remove('tr'); x.classList.add('ok', 'u' + fets) }); a = null; diu(BE[fets % 3], 1); if (++fets === l.length) setTimeout(fi, 1200) }) },
    ordena() { let i = 0; marc(`<h2>${j.q} ${veu(j.q)}</h2><div class="tries tres">${barreja(j.l).map(x => `<button type="button" class="tria" data-t="${x[1]}">${pic(x[0])}<strong>${x[1]}</strong></button>`).join('')}</div>`)
      $$('.tria').forEach(b => b.onclick = () => { if (b.dataset.t !== j.l[i][1]) return falla(b); b.disabled = true; b.classList.add('ok'); b.insertAdjacentHTML('beforeend', `<b class="n">${++i}</b>`); digues(b.dataset.t); diu(BE[i % 3], 1); if (i === j.l.length) setTimeout(fi, 1300) }) },
    classifica() { ronda(barreja(j.l), (x, seg) => { marc(`<h2>On va? ${veu(x[1])}</h2><div class="una">${pic(x[0])}<p class="text">${x[1]}</p></div><div class="caixes"><button type="button" data-c="a">${j.a}</button><button type="button" data-c="b">${j.b}</button></div>`, j.l.length); digues(x[1])
      $$('[data-c]').forEach(b => b.onclick = () => { if (b.dataset.c !== x[2]) return falla(b); $$('[data-c]').forEach(t => t.disabled = true); encert(b, seg) }) }) },
    completa() { ronda(j.l, (x, seg) => { const [a, z] = x[0].split('____'); marc(`<h2>Quina paraula hi falta?</h2><p class="text gran">${a}<span class="buit"></span>${z}</p><div class="peces">${barreja(x.slice(1)).map(t => `<button type="button">${t}</button>`).join('')}</div>`, j.l.length)
      $$('.peces button').forEach(b => b.onclick = () => { if (b.textContent !== x[1]) return falla(b); $('.buit').textContent = x[1]; $('.buit').classList.add('ple'); $$('.peces button').forEach(t => t.disabled = true); digues(x[0].replace('____', x[1])); k; b.classList.add('ok'); diu(BE[k % 3], 1); setTimeout(seg, 2600) }) }) },
    frase() { ronda(j.l, (x, seg) => { const w = x.split(' '); let i = 0; marc(`<h2>Fes la frase. ${veu(x + '.')}</h2><p class="ranures frase">${w.map(() => '<b></b>').join('')}</p><div class="peces">${barreja(w).map(t => `<button type="button">${t}</button>`).join('')}</div>`, j.l.length)
      $$('.peces button').forEach(b => b.onclick = () => { if (b.textContent !== w[i]) return falla(b); const r = $$('.ranures b')[i]; r.textContent = w[i]; r.className = 'ple'; b.disabled = true; if (++i === w.length) { digues(x + '.'); diu(BE[k % 3], 1); setTimeout(seg, 2400) } }) }) }
  }
  const pinta = () => { err = 0; k = 0; J[j.k]() }
  return pinta }

/* ---------- Navegació ---------- */
const barra = p => `<header class="barra"><a href="../#top">← Sala ${D.sala}</a>${p.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}<button type="button" class="maj" aria-pressed="${!!mem.get('maj')}">MAJÚSCULES</button></header>`
function lliga() { $$('[data-veu]').forEach(b => b.onclick = () => digues(b.dataset.veu)); $$('[data-ll]').forEach(s => s.onchange = () => { mem.set('llengua', s.value); visita() }) }
function visita() { if (so) so.pause()
  const [c, a, b, n] = location.hash.slice(1).split('/'), p = CAMINS[c] && D.parts.find(x => x.id === a), cr = []
  let h, t = 'Al teu ritme', despres
  if (c && CAMINS[c]) cr.push(['#', 'Al teu ritme'])
  if (p) { cr.push(['#' + c, CAMINS[c][0]]); const pas = PASSOS.some(x => x[0] === b) ? b : 'paraules'; t = p.nom
    let cos; if (pas === 'juga' && +n >= 1 && p[c].jocs[n - 1]) { cos = `<div class="joc"></div><p class="surt"><a href="#${c}/${p.id}/juga">← Tots els jocs</a></p>`; despres = joc(c, p, +n) } else cos = { paraules, llegeix, juga, llibreta }[pas](c, p, +n || 0)
    h = `<h1 class="petit" tabindex="-1"><b class="n">${D.parts.indexOf(p) + 1}</b> ${p.nom}</h1>${menu(c, p, pas)}<section class="full">${cos}</section>` }
  else if (CAMINS[c]) { h = cami(c); t = CAMINS[c][0] } else h = inici()
  document.title = t + ' · Sala ' + D.sala; document.body.className = CAMINS[c] ? 'de-' + c : ''; document.documentElement.classList.toggle('majuscules', !!mem.get('maj'))
  arrel.innerHTML = barra(cr) + `<main>${h}</main><footer>Pictogrames: Mulberry Symbols, Steve Lee (CC BY-SA 4.0). Veu: UPC Ona, FestCat (CC BY-SA 3.0). ${D.credits || ''}</footer>`
  $('.maj').onclick = e => { const v = !mem.get('maj'); mem.set('maj', v); e.currentTarget.setAttribute('aria-pressed', v); document.documentElement.classList.toggle('majuscules', v) }
  $$('[data-op]').forEach(x => x.onclick = () => { const r = $('.res'), be = x.dataset.op; x.classList.add(be ? 'ok' : 'no'); r.textContent = be ? 'Molt bé!' : 'Torna-ho a provar.'; r.className = 'res ' + (be ? 'be' : 'mal'); if (!be) setTimeout(() => x.classList.remove('no'), 500) })
  lliga(); if (despres) despres(); scrollTo(0, 0); if (visita.feta) $('h1').focus({ preventScroll: true }); visita.feta = true }
window.Ritme = { obre: d => { D = d; arrel = document.getElementById('ritme'); addEventListener('hashchange', visita); visita() } }
})()
