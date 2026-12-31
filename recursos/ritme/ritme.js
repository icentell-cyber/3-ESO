/* Al teu ritme · les sessions de classe amb una sola cosa cada vegada i amb veu.
   Adreça: ritme/#01/0 (presentació, diapositiva) · ritme/#01/a1 (activitat 1).
   Nivell (els números 1 2 3 de dalt a la dreta; es recorda en aquest navegador; també amb ?n=2):
   1 imatge, paraula i veu · 2 frases curtes i veu · 3 com el 2, amb traducció. No es desa ni s'envia cap dada de l'alumne. */
(() => {
'use strict'
let D, so, ses, llista, k = 0
const F = u => (window.RITME_FITXERS || {})[u] || u, $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)]
const mem = (c, v) => { try { if (v === undefined) return localStorage.getItem('ritme:' + c); localStorage.setItem('ritme:' + c, v) } catch { return null } }
const n = () => +(D.n || 1), barreja = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
const net = t => t.replace(/\*/g, ''), fort = t => t.replace(/\*([^*]+)\*/g, '<b>$1</b>'), at = t => net(t).replace(/"/g, '&quot;')
const V = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const SO = V('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'), ESQ = V('<path d="M15 5l-7 7 7 7"/>'), DRE = V('<path d="M9 5l7 7-7 7"/>'), OK = V('<path d="M5 13l5 5L19.500 7"/>'), TANCA = V('<path d="M6 6l12 12M18 6L6 18"/>'), IMP = V('<path d="M7 9V4h10v5M7 17H4v-7h16v7h-3M7 14h10v6H7z"/>'), TORNA = V('<path d="M5 12a7 7 0 1 0 2.500-5.300M5 4v4h4"/>')
const LL = { es: 'Castellano', fr: 'Français', ar: 'العربية', uk: 'Українська', ru: 'Русский', x: 'Other…' }
const so_ = (t, c = '') => `<button type="button" class="so ${c}" data-veu="${at(t)}" aria-label="Escolta">${SO}</button>`
function digues(t, b) { const f = D.veu[net(t)]; if (so) so.pause(); $$('.sona').forEach(x => x.classList.remove('sona')); if (!f) return; so = new Audio(F('veu/' + f + '.mp3')); b ||= $$('[data-veu]').find(x => x.dataset.veu === net(t)); if (b) { b.classList.add('sona'); so.onended = () => b.classList.remove('sona') } so.play().catch(() => b && b.classList.remove('sona')) }
/* Imatge: obra real (img) o dibuix (dibuixos). Un dibuix que encara no hi és no surt; a la mostra, se'n veu el nom. */
const im = (x, c = '') => D.dib[x] ? `<span class="im dib"><img src="${F('dibuixos/' + x + '.webp')}" alt="${D.dib[x]}" onerror="Ritme.falta(this,'${x}')"></span>` : `<span class="im ${c}"><img src="${F('img/' + x + '.webp')}" alt="${D.img[x][0]}"></span>`
const falta = (e, x) => { const p = e.parentNode; if (window.RITME_MOSTRA) p.innerHTML = `<span class="falta"><span>Dibuix pendent:<br>${x}</span></span>`; else p.remove() }
const cap = (d, t) => `<span class="tag">${t || d.tag}</span><header class="cap"><h1 tabindex="-1">${d.t}</h1></header>`
const ZN = [['milan', 1], ['venice', 2], ['florence', 3], ['papal', 4], ['naples', 5]]
const POS = { milan: [9.35, 45.05], venice: [12.500, 46], florence: [11.200, 43.450], papal: [12.900, 42.500], naples: [15.400, 40.900] }
const mapa = (col, num) => { const m = D.mapa, X = p => (m.ax * p[0] + m.bx).toFixed(0), Y = p => (m.ay * p[1] + m.by).toFixed(0)
  return `<div class="mapa"><svg viewBox="70 0 ${m.w - 70} ${m.h}" preserveAspectRatio="xMidYMid slice"><path d="${m.terra}" fill="#fff" stroke="#8f8fb8" stroke-width="1"/><g class="z" fill="#fff"><path d="${m.z.other}"/><path d="${m.z.aragon}"/></g>${ZN.map(([z, i]) => `<g data-z="${z}" tabindex="${num ? 0 : -1}" role="button" aria-label="${D.zones[z][0]}"><path class="z" d="${m.z[z]}" fill="${col ? D.zones[z][1] : '#fff'}"/><circle cx="${X(POS[z])}" cy="${Y(POS[z])}" r="25" fill="#16122b"/><text x="${X(POS[z])}" y="${+Y(POS[z]) + 10}" text-anchor="middle" font-family="Arimo" font-weight="700" font-size="29" fill="#d4ff3a">${i}</text></g>`).join('')}</svg></div>` }
const trad = d => { const l = mem('ll') || 'es'; return n() < 3 ? '' : `<div class="clau"><span>${LL[l]}</span>${l === 'x' ? `<p><a target="_blank" rel="noopener" href="https://translate.google.com/?sl=ca&op=translate&text=${encodeURIComponent(net(d.f.join(' ')))}">Google Translate →</a></p>` : `<p lang="${l}" ${l === 'ar' ? 'dir="rtl"' : ''}>${d.tr[l]}</p>`}</div>` }
const carta = ([x, t]) => `<button type="button" class="carta" data-veu="${at(t)}">${im(x)}<b>${SO}<span>${t}</span></b></button>`

/* ---------- Presentació ---------- */
const DIA = {
  portada: d => `<article class="d port"><img src="${F('img/' + d.i + '.webp')}" alt="${d.t}"><h1 class="oc" tabindex="-1"></h1>${so_(d.v)}</article>`,
  italia: d => `<article class="d ambmapa" style="--c:${d.c}">${cap(d)}${mapa(1)}<div class="cos">${n() === 1 ? `<div class="mot">${so_(d.v)}<b>${d.m}</b></div>` : `<div class="mot">${so_(d.f.join(' '))}<div class="text">${d.f.map(p => `<p style="font-size:2.900em;margin:0">${fort(p)}</p>`).join('')}</div></div>`}<div class="llegenda">${ZN.map(([z]) => `<button type="button" data-veu="${D.zones[z][0]}"><i style="background:${D.zones[z][1]}"></i><b>${D.zones[z][0]}</b>${SO}</button>`).join('')}</div>${trad(d)}</div></article>`,
  repas: d => `<article class="d repas" style="--c:${d.c}">${cap(d)}<div class="graella">${d.l.map(carta).join('')}</div></article>`,
  dia: d => `<article class="d lat" style="--c:${d.c}">${cap(d)}<div class="panell"><button type="button" class="quadre" data-veu="${at(d.m)}">${im(d.i)}</button><p class="peu"><i>${D.img[d.i][1]}</i></p></div><div class="cos">${n() === 1 ? `<div class="mot">${so_(d.v)}<b>${d.m}</b></div><div class="cartes">${d.l.map(carta).join('')}</div>` : `<div class="mot">${so_(d.f.join(' '))}<b style="font-size:4.600em">${d.m}</b></div><div class="text">${d.f.map(p => `<p>${fort(p)}</p>`).join('')}</div>${trad(d)}<div class="cartes">${d.l.map(carta).join('')}</div>`}</div></article>` }

/* ---------- Activitats ---------- */
const que = (a, d = '') => `<section class="que"><div class="mot">${so_(a.v)}<h2>Què has de fer</h2></div><p>${a.q}</p>${d}</section>`
const passos = a => `<ol>${a.s.map(([x, t], i) => `<li><b>${i + 1}.</b>${im(x)}<span>${t}</span></li>`).join('')}</ol>`
const acaba = a => { $('.d').insertAdjacentHTML('beforeend', `<div class="be"><div class="ok">${OK}</div><h2>MOLT BÉ!</h2><div><button type="button" class="bot cl" data-torna>${TORNA} Un altre cop</button><a class="bot" href="${F('fitxes/' + a.pdf + '.pdf')}" ${window.RITME_FITXERS ? 'download="' + a.pdf + '.pdf"' : 'target="_blank" rel="noopener"'}>${IMP} Per a la llibreta</a>${ses.act.indexOf(a) < ses.act.length - 1 ? `<a class="bot" style="background:var(--n)" href="#${ses.id}/a${ses.act.indexOf(a) + 2}">Continua ${DRE}</a>` : ''}</div></div>`); digues('Molt bé!'); $('[data-torna]').onclick = pinta }
/* Un error no compta. Al segon error, la resposta bona s'il·lumina. */
const triar = (cont, bo, seg) => { let e = 0; $$('button', cont).forEach(b => b.onclick = () => { if (b.dataset.i === bo) { cont.replaceChildren(...cont.children); $$('.ajuda', cont).forEach(x => x.classList.remove('ajuda')); seg(b) } else { b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 400); if (++e > 1) $(`[data-i="${bo}"]`, cont).classList.add('ajuda') } }) }
const ACT = {
  mapa(a) { let i = 0; const L = ZN.map(x => x[0]); $('.escena').innerHTML = `<article class="d act ambmapa">${cap(a)}${que(a)}${mapa(0, 1)}<section class="colors">${ZN.map(([z, x]) => `<button type="button" data-c="${z}" data-veu="${D.zones[z][0]}"><i style="background:${D.zones[z][1]}"><u>${x}</u></i><b>${D.zones[z][0]}</b>${SO}</button>`).join('')}</section></article>`
    const ara = v => { $$('[data-c]').forEach((b, x) => { b.classList.toggle('ara', x === i); b.classList.toggle('fet', x < i) }); if (v) digues(D.zones[L[i]][0], $$('[data-c]')[i]) }; let e = 0
    $$('.mapa [data-z]').forEach(g => { const f = () => { if (i >= 5) return; if (g.dataset.z !== L[i]) { if (++e > 1) $(`.mapa [data-z=${L[i]}]`).classList.add('crida'); return }
      e = 0; g.classList.remove('crida'); $('path', g).setAttribute('fill', D.zones[L[i]][1]); if (++i < 5) ara(1); else { ara(); setTimeout(() => acaba(a), 700) } }; g.onclick = f; g.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') f() } }); ara() },
  eix(a) { let i = 0; const L = a.l; $('.escena').innerHTML = `<article class="d act">${cap(a)}${que(a, passos(a))}<section class="full"><div class="eix">${L.map(x => `<div><div class="ran">${n() === 1 ? `<img class="ombra" src="${F('img/' + x[1] + '.webp')}" alt="">` : ''}</div><p class="any">${x[0]}<small></small></p></div>`).join('')}</div><div class="tria baix">${barreja(L).map(x => `<button type="button" data-i="${x[1]}"><img src="${F('img/' + x[1] + '.webp')}" alt="${x[2]}">${n() > 1 ? `<b>${x[2]}</b>` : ''}</button>`).join('')}</div></section></article>`
    const R = $$('.ran'), ara = () => R.forEach((r, x) => r.classList.toggle('ara', x === i)), seg = () => { ara(); if (i >= L.length) return setTimeout(() => acaba(a), 1500); triar($('.tria'), L[i][1], b => { R[i].innerHTML = `<img src="${F('img/' + L[i][1] + '.webp')}" alt="">`; R[i].classList.add('ple'); $$('.any small')[i].textContent = L[i][2]; b.disabled = true; digues(L[i][2]); i++; seg() }) }; seg() },
  taula(a) { let i = 0; const C = a.f.flatMap(f => [[f[0], f[1], a.h[0]], [f[0], f[2], a.h[1]]]); $('.escena').innerHTML = `<article class="d act">${cap(a)}${que(a, passos(a))}<section class="full"><div class="t3"><div class="h"><b>Potència</b></div>${a.h.map(h => `<div class="h"><b>${h}</b></div>`).join('')}${a.f.map(f => `<div><b>${f[0]}</b></div><div class="ran"></div><div class="ran"></div>`).join('')}</div><div class="baix"><div class="mot" style="gap:1.500em;margin-bottom:1.200em"><span class="ps"></span><b style="font-size:3em" class="pt"></b></div><div class="tria"></div></div></section></article>`
    const R = $$('.ran'), seg = v => { R.forEach((r, x) => r.classList.toggle('ara', x === i)); if (i >= C.length) { $('.baix').innerHTML = ''; return setTimeout(() => acaba(a), 1300) }
      const [lloc, x, h] = C[i], fr = x[2]; $('.ps').innerHTML = so_(fr, 'pet'); $('.pt').textContent = n() === 1 ? x[1] : `${lloc}: ${h.toLowerCase()}`; $('.tria').innerHTML = barreja(C.filter(z => z[2] === h).map(z => z[1])).map(z => `<button type="button" data-i="${z[0]}"><img src="${F('img/' + z[0] + '.webp')}" alt="${z[1]}" style="height:11.500em">${n() > 1 ? `<b>${z[1]}</b>` : ''}</button>`).join(''); lliga(); if (v || n() === 1 && i) digues(fr)
      triar($('.tria'), x[0], () => { R[i].innerHTML = `<img src="${F('img/' + x[0] + '.webp')}" alt="${x[1]}">`; R[i].classList.add('ple'); i++; seg(1) }) }; seg() },
  preguntes(a) { let i = 0; $('.escena').innerHTML = `<article class="d act">${cap(a)}${que(a, passos(a))}<section class="full"></section></article>`
    const seg = v => { if (i >= a.l.length) return acaba(a); const p = a.l[i], t = n() === 1 ? p[0] : p[1]; $('.full').innerHTML = `<div class="preg"><p class="punts">${a.l.map((_, x) => `<i class="${x < i ? 'fet' : x === i ? 'ara' : ''}"></i>`).join('')}</p><div class="mot" style="justify-content:center">${so_(t)}<h2>${t}</h2></div><div class="tria" style="margin-top:auto">${barreja(p[2]).map(z => `<button type="button" data-i="${z[0]}"><img src="${F('img/' + z[0] + '.webp')}" alt="${z[1]}"><b>${z[1]}</b></button>`).join('')}</div></div>`; lliga(); if (v) digues(t)
      triar($('.tria'), p[2][0][0], b => { b.classList.add('ajuda'); digues(p[2][0][1]); $$('.tria button').forEach(x => x.onclick = null); i++; setTimeout(() => seg(1), 1700) }) }; seg() }
}

/* ---------- Pàgina ---------- */
function lliga() { $$('.escena [data-veu]').forEach(b => b.onclick = () => digues(b.dataset.veu, b)) }
function mida() { const e = $('.escena'); if (!e) return; const w = innerWidth, h = innerHeight - 50, dret = h > w * 1.1; document.body.classList.toggle('dret', dret); e.style.fontSize = (dret ? w / 144 : Math.min(w / 144, h / 81)) + 'px' }
const pinta = () => { const x = llista[k]; if (so) so.pause()
  if (x.k in ACT) ACT[x.k](x); else $('.escena').innerHTML = DIA[x.k || 'dia'](x)
  lliga(); $('.escena').insertAdjacentHTML('beforeend', x.k in ACT ? '' : `<button type="button" class="fl e" aria-label="Enrere" ${k ? '' : 'hidden'}>${ESQ}</button><button type="button" class="fl r" aria-label="${k < llista.length - 1 ? 'Endavant' : 'Activitat 1'}">${DRE}</button>`)
  $$('.fl').forEach(b => b.onclick = () => b.classList.contains('r') ? seg() : vesA(k - 1)); const h = $('.escena h1'); if (h) h.focus({ preventScroll: true }) }
const seg = () => k < llista.length - 1 ? vesA(k + 1) : location.hash = `#${ses.id}/a1`
const vesA = i => { if (i >= 0 && i < llista.length && !(llista[k].k in ACT)) location.hash = `#${ses.id}/${i}` }
function visita() { const [s, p] = location.hash.slice(1).split('/'); ses = D.sessions.find(x => x.id === s) || D.sessions[0]; const a = p && p[0] === 'a' ? ses.act.find(x => x.pdf.endsWith(p.slice(1))) : null, abans = llista
  llista = a ? [a] : ses.dies; k = a ? 0 : Math.min(+p || 0, llista.length - 1)
  document.title = a ? a.t : ses.nom
  document.body.innerHTML = `<nav class="eina" aria-label="Eines"><a href="${D.torna}" aria-label="Torna a la sala">${TANCA}</a><b>${document.title}</b><span class="pg" ${a ? 'style="visibility:hidden"' : ''}>${k + 1} / ${llista.length}</span>${n() === 3 ? `<select aria-label="Llengua">${Object.entries(LL).map(([c, t]) => `<option value="${c}" ${c === (mem('ll') || 'es') ? 'selected' : ''}>${t}</option>`).join('')}</select>` : ''}<span class="niv" role="group" aria-label="Nivell">${[1, 2, 3].map(i => `<button type="button" aria-pressed="${i === n()}">${i}</button>`).join('')}</span>${a ? `<a href="${F('fitxes/' + a.pdf + '.pdf')}" ${window.RITME_FITXERS ? 'download="' + a.pdf + '.pdf"' : 'target="_blank" rel="noopener"'} aria-label="Imprimeix">${IMP}</a>` : ''}</nav><main class="escena"></main>`
  $$('.niv button').forEach((b, i) => b.onclick = () => { D.n = i + 1; mem('n', D.n); visita() }); const sl = $('.eina select'); if (sl) sl.onchange = () => { mem('ll', sl.value); visita() }
  mida(); pinta(); if (n() === 1 && !a && visita.feta && llista[k].v) digues(llista[k].v); visita.feta = true }
window.Ritme = { falta, obre: d => { D = d; const q = new URLSearchParams(location.search).get('n'); if (/^[123]$/.test(q)) mem('n', q); D.n = q || mem('n') || 1; addEventListener('hashchange', visita); addEventListener('resize', mida)
  addEventListener('keydown', e => { if (e.target.closest('select')) return; if (e.key === 'ArrowRight' && !(llista[k].k in ACT)) seg(); if (e.key === 'ArrowLeft') vesA(k - 1) }); visita() } }
})()
