/* Taller de repàs · motor de l'Atles del coneixement. Serveix per a totes les sales.
   Dades: Quadern.mapes({…}) i Quadern.atles([…]). Cada recurs té una adreça pròpia: #atles/italia-1494, o només #italia-1494.
   k (com es dibuixa): mapa · temps · vides · esquema · cadena · taula · resum. tip (on surt): resum, geo, his, temps, esquema, causes, taula, lamina. */
(() => {
'use strict'
const Q = window.Quadern, REC = [], MAP = {}
Q.atles = l => REC.push(...l); Q.mapes = m => Object.assign(MAP, m)
const { slug, presentacio, NOVA } = window.Apartats
const COL = ['#ffe27a', '#aae2e2', '#ffc1bf', '#c3e6bd', '#dccdec', '#ffd3a8']
/* [[Paraula]] o [[Paraula|text]] → enllaç al Diccionari */
const txt = s => String(s || '').replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, a, b) => `<a class="mot" href="#diccionari/paraula/${slug(a)}">${b || a}</a>`)
const FLETXA = '<svg class="trac fl-c" viewBox="0 0 88 50" aria-hidden="true"><path d="M4 26C24 20 52 21 80 26M66 15C72 18 77 22 82 26C76 30 70 34 65 39"/></svg>'
const AVALL = '<svg class="trac fl-a" viewBox="0 0 40 50" aria-hidden="true"><path d="M20 2C17 16 18 30 20 45M9 34C13 38 17 42 20 46C24 42 28 37 31 33"/></svg>'

/* ---------- Dibuixar cada mena de recurs ---------- */
const D = {
  lamina(r, S) { return `<p class="intro-r">${txt(r.intro)}</p><img class="img-a lam-a" src="${S.tinta}${r.id}.webp" alt="${r.tit}"><dl class="pt-a">${r.pt.map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>` },
  imatge(r) { return `<p class="intro-r">${txt(r.intro)}</p><img class="img-a" src="${r.img}" alt="${r.tit}">` },
  mapa(r) { const m = MAP[r.base], X = p => (m.ax * p[0] + m.bx).toFixed(1), Y = p => (m.ay * p[1] + m.by).toFixed(1), vb = r.vista ? [+X(r.vista), +Y([0, r.vista[1]]), X([r.vista[2], 0]) - X(r.vista), Y([0, r.vista[3]]) - Y([0, r.vista[1]])] : [0, 0, m.w, m.h], u = vb[2] / 960
    const km = [100, 200, 500, 1000, 5000].filter(k => k * m.km < vb[2] / 4).pop(), sx = vb[0] + 26 * u, sy = vb[1] + vb[3] - 26 * u
    const zones = (r.jocs || [{ id: '', z: r.z || {} }]).map((j, i) => `<g class="joc-z" data-joc="${j.id}" ${i ? 'hidden' : ''}>${Object.entries(j.z).map(([k, z]) => { const d = k === 'll' ? m.ll : m.z[k]; return `<g class="zona" ${z.x ? `tabindex="0" role="button" aria-label="${z.n}"` : ''} data-n="${z.n}" data-x="${(z.x || '').replace(/"/g, '&quot;')}"><path d="${d}" fill="${z.c}"/><path d="${d}" fill="url(#llapis)"/></g>` }).join('')}</g>`).join('')
    const linia = p => 'M' + p.map(q => X(q) + ' ' + Y(q)).join('L')
    const corba = p => { const P = p.map(q => [+X(q), +Y(q)]); if (P.length < 3) return linia(p); let s = `M${P[0]}`; for (let i = 1; i < P.length - 1; i++) { const f = i === P.length - 2 ? P[i + 1] : [(P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2]; s += `Q${P[i]} ${f}` } return s }
    const punt = (q, i) => { const [dx, dy, an] = q.l || [11, 5, 'start'], x = +X(q.p), y = +Y(q.p); return `<g class="punt" tabindex="0" role="button" data-i="${i}" data-c="${q.c || ''}" data-a="${q.a || ''}" aria-label="${q.n}"><circle cx="${x}" cy="${y}" r="${17 * u}" fill="#0000"/><circle class="pt" cx="${x}" cy="${y}" r="${(q.g ? 9 : 6.5) * u}"/><text x="${x + dx * u}" y="${y + dy * u}" text-anchor="${an || 'start'}" font-size="${(q.g ? 24 : 20) * u}">${q.n}</text></g>` }
    const lleg = (r.jocs || [{ id: '', z: r.z || {} }]).map((j, i) => Object.keys(j.z).length ? `<ul class="llegenda-m" data-joc="${j.id}" ${i ? 'hidden' : ''}>${Object.values(j.z).filter(z => !z.m).map(z => `<li><i style="background:${z.c}"></i>${z.n}</li>`).join('')}</ul>` : '').join('') + (r.capes && !r.jocs ? `<ul class="llegenda-m">${r.capes.filter(c => c.col).map(c => `<li><i class="r" style="border-color:${c.col};border-top-style:${c.d ? 'dashed' : 'solid'}"></i>${c.n}</li>`).join('')}</ul>` : '')
    const boto = (atr, l) => `<div class="tries capes" role="group" aria-label="Què vols veure?">${l.map(([a, n], i) => `<button type="button" data-${atr}="${a}" aria-pressed="${i === 0 || atr === 'capa-m'}">${n}</button>`).join('')}</div>`
    return `<div class="mapa-full"><div class="esq">${r.jocs ? boto('joc-b', r.jocs.map(j => [j.id, j.b])) : ''}${r.capes ? boto(r.una ? 'capa' : 'capa-m', (r.una ? [['', 'Tot']] : []).concat(r.capes.map(c => [c.id, c.n]))) : ''}${r.anys ? `<div class="barra-t"><label>Any: <output>${r.anys[r.anys.length - 1]}</output><input type="range" min="0" max="${r.anys.length - 1}" value="${r.anys.length - 1}" step="1"></label></div>` : ''}${m.ara && r.ara ? '<div class="tries capes"><button type="button" data-ara aria-pressed="false">Mostra les fronteres d’avui</button></div>' : ''}
      <svg class="mapa-svg" viewBox="${vb.map(n => n.toFixed(0)).join(' ')}" ${r.base === 'italia' ? 'style="max-width:820px"' : ''} role="group" aria-label="${r.tit}"><defs><pattern id="llapis" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 2H7M0 5.5H7" stroke="#fff" stroke-width="1.3" opacity=".34"/></pattern><pattern id="mar" width="26" height="13" patternUnits="userSpaceOnUse"><path d="M0 7Q6 3 13 7T26 7" fill="none" stroke="#8ec1d6" stroke-width="1.1" opacity=".55"/></pattern></defs>
      <rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="#dff0f5"/><rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="url(#mar)"/><path class="terra" d="${m.terra}"/>${zones}${m.ara ? `<path class="ara" d="${m.ara}" ${r.ara ? 'hidden' : 'hidden'}/>` : ''}
      ${(r.rutes || []).map(t => `<path class="ruta" data-c="${t.c}" d="${corba(t.p)}" stroke="${t.col || (r.capes.find(c => c.id === t.c) || {}).col}" stroke-width="${4.4 * u}" ${t.d || (r.capes.find(c => c.id === t.c) || {}).d ? `stroke-dasharray="${11 * u} ${9 * u}"` : ''}/>`).join('')}
      ${(r.et || []).map(([a, b, t, s, c]) => `<text class="et" ${c !== undefined ? `data-joc="${c}"` : ''} x="${X([a, 0])}" y="${Y([0, b])}" font-size="${(s || 21) * u}">${t.split('|').map((l, i) => `<tspan x="${X([a, 0])}" dy="${i ? '1.05em' : 0}">${l}</tspan>`).join('')}</text>`).join('')}${(r.punts || []).map(punt).join('')}
      <g class="escala"><path d="M${sx} ${sy - 7 * u}V${sy}H${sx + km * m.km}V${sy - 7 * u}" stroke-width="${2 * u}"/><text x="${sx}" y="${sy - 13 * u}" font-size="${16 * u}">${km} km${r.aprox ? ' (aprox.)' : ''}</text><path d="M${vb[0] + vb[2] - 34 * u} ${vb[1] + 66 * u}V${vb[1] + 30 * u}M${vb[0] + vb[2] - 42 * u} ${vb[1] + 42 * u}L${vb[0] + vb[2] - 34 * u} ${vb[1] + 28 * u}L${vb[0] + vb[2] - 26 * u} ${vb[1] + 42 * u}" stroke-width="${2.4 * u}"/><text x="${vb[0] + vb[2] - 34 * u}" y="${vb[1] + 22 * u}" text-anchor="middle" font-size="${18 * u}">N</text></g></svg></div>
      <div class="dre"><div class="info" aria-live="polite"><p>${txt(r.intro)}</p><p class="petit">Clica un ${r.punts ? 'punt' : 'territori'} del mapa per saber-ne més.</p></div>${lleg}${(r.nota || []).map((n, i) => `<p class="avis postit ${['pi-groc', 'pi-rosa', 'pi-verd'][i % 3]}">${txt(n)}</p>`).join('')}</div></div>` },
  temps(r) { const n = r.carrils.length, T = r.carrils.flatMap((c, i) => c.f.map(f => ({ ...f, i }))).sort((a, b) => a.a - b.a)
    return `<p class="intro-r">${txt(r.intro)}</p><div class="temps" style="--n:${n}">${n > 1 ? `<div class="caps"><span></span>${r.carrils.map((c, i) => `<h3 style="--s:${COL[i]}">${c.n}</h3>`).join('')}</div>` : ''}<ol>${Object.values(T.reduce((o, f) => ((o[(f.q || f.a + '').trim() + f.a] ||= []).push(f), o), {})).sort((x, y) => x[0].a - y[0].a).map(l => `<li style="--s:${COL[l[0].i]}"><b class="any">${l[0].q || l[0].a}</b>${l.map(f => `<div class="fet" style="--c:${f.i + 2};--s:${COL[f.i]}"><strong>${f.t}</strong>${n > 1 ? `<em class="ocult">${r.carrils[f.i].n}</em>` : ''}<p>${txt(f.x)}</p></div>`).join('')}</li>`).join('')}</ol></div>${notes(r)}` },
  vides(r) { const L = r.fins - r.de, pc = a => ((a - r.de) / L * 100).toFixed(2) + '%', marques = []; for (let a = Math.ceil(r.de / 50) * 50; a <= r.fins; a += 50) marques.push(a)
    return `<p class="intro-r">${txt(r.intro)}</p><div class="vides"><div class="escala-v" aria-hidden="true">${marques.map(a => `<span style="left:${pc(a)}">${a}</span>`).join('')}</div><ul>${r.p.map((p, i) => `<li><button type="button" data-v="${i}" aria-expanded="false"><span class="barra-v" style="left:${pc(p.a)};width:${((p.b - p.a) / L * 100).toFixed(2)}%;background:${COL[p.g || 0]}"></span><span class="nom-v" style="left:${pc(p.a)}">${p.n} <small>${p.q || p.a + '-' + p.b}</small></span></button><p class="fitxa-v" hidden>${txt(p.x)}</p></li>`).join('')}</ul>${r.grups ? `<ul class="llegenda-m">${r.grups.map((g, i) => `<li><i style="background:${COL[i]}"></i>${g}</li>`).join('')}</ul>` : ''}</div>${notes(r)}` },
  esquema(r) { return `<p class="intro-r">${txt(r.intro)}</p><div class="esq-c"><div class="centre">${txt(r.centre)}</div><div class="branques" style="--n:${r.br.length > 4 ? Math.ceil(r.br.length / 2) : r.br.length}">${r.br.map((b, i) => `<section class="branca" style="--s:${COL[i % 6]}">${AVALL}<h3>${b.h}</h3>${b.s ? b.s.map(s => `<h4>${s.h}</h4><ul>${s.p.map(x => `<li>${txt(x)}</li>`).join('')}</ul>`).join('') : `<ul>${b.p.map(x => `<li>${txt(x)}</li>`).join('')}</ul>`}${mes(b.x)}</section>`).join('')}</div>${r.peu ? `<div class="peu-e">${AVALL}<p>${txt(r.peu)}</p></div>` : ''}</div>${notes(r)}` },
  cadena(r) { return `<p class="intro-r">${txt(r.intro)}</p><ol class="cadena" style="--k:${r.br.length % 3 ? 4 : 3}" data-k="${r.br.length % 3 ? 4 : 3}">${r.br.map((b, i) => `<li style="--s:${COL[i % 6]}"><div><h3>${b.h}</h3><p>${txt(b.p)}</p>${mes(b.x)}</div>${i < r.br.length - 1 ? FLETXA + AVALL : ''}</li>`).join('')}</ol>${notes(r)}` },
  taula(r) { return `<p class="intro-r">${txt(r.intro)}</p><div class="taula-m"><table><thead><tr><td></td>${r.cols.map((c, i) => `<th scope="col" style="--s:${COL[i % 6]}">${c}</th>`).join('')}</tr></thead><tbody>${r.files.map(f => `<tr><th scope="row">${f[0]}</th>${f.slice(1).map((c, i) => `<td data-col="${r.cols[i].replace(/<[^>]+>/g, '')}">${txt(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${notes(r)}` },
  resum(r, S) { return `<p class="intro-r">${txt(r.intro)}</p><div class="resum">${r.bl.map((b, i) => `<section style="--s:${COL[i % 6]}"><h3>${b.h}</h3><ul>${b.p.map(x => `<li>${txt(x)}</li>`).join('')}</ul>${b.v ? `<p class="pag">${presentacio(S, b.v).replace(/>«[^»]+», /, '>')}</p>` : ''}</section>`).join('')}</div><div class="essencial"><h3>Si només t’enrecordes d’una cosa…</h3><p>${txt(r.clau)}</p></div>${notes(r)}` }
}
const mes = x => x ? `<p class="mes">${txt(x)}</p>` : ''
const notes = r => (r.nota || []).length ? `<div class="notes-r">${r.nota.map((n, i) => `<p class="avis postit ${['pi-groc', 'pi-rosa', 'pi-verd'][i % 3]}">${txt(n)}</p>`).join('')}</div>` : ''

/* L'índex és a l'esquerra i no canvia mai. Un clic, i el recurs surt a la pàgina de la dreta. No s'obre res més. */
const GRUPS = [['Resums', 'Tot el tema en un full', ['resum']], ['Mapes', 'On va passar?', ['his', 'geo']], ['Línies del temps', 'Quan va passar?', ['temps']], ['Esquemes', 'Per què va passar i com es relaciona tot?', ['causes', 'esquema']], ['Làmines', 'Com ho puc reconèixer?', ['lamina']], ['Taules', 'En què s’assemblen i en què són diferents?', ['taula']]]
Q.apartat('atles', c => { const { S } = c, per = {}; REC.forEach(r => { if (r.k !== 'lamina') per[r.id] = r })
  /* Els mapes muts de les presentacions surten com un recurs més, amb la imatge i l'enllaç */
  const muts = (S.mapesPresentacions || []).filter(m => m.mut).map(m => ({ id: m.mut, k: 'imatge', tip: 'his', t: m.t, tit: m.n, intro: m.x, img: m.img, v: m.v })); muts.forEach(m => per[m.id] = m)
  /* Les làmines esperen el seu dibuix: només entren a la llista quan el fitxer ja hi és */
  const TOT = [...REC.filter(r => r.k !== 'lamina'), ...muts], temaDe = k => S.temes.find(t => t.codi === k)
  let t = '', ara = null
  c.arrel.innerHTML = c.llibreta('<div class="index-a"></div>', '<div class="mostra-a" aria-live="polite"></div>', 'atl')
  const $ = s => c.arrel.querySelector(s), index = $('.index-a'), out = $('.mostra-a'), dreta = $('.dreta')
  function pinta() { const l = TOT.filter(r => r.t.includes(t))
    index.innerHTML = `<header><h1 tabindex="-1">Atles del coneixement</h1><p>Tria un tema i clica el que vulguis veure.</p></header>
      <nav class="temes-a" aria-label="Tema">${S.temes.map(x => `<a href="#atles/tema/${x.id}" ${x.codi === t ? 'aria-current="true"' : ''}>${x.nom}</a>`).join('')}</nav>
      ${GRUPS.map(([n, d, tips], i) => { const g = tips.flatMap(k => l.filter(r => r.tip === k)); return g.length ? `<section class="grup-a" style="--s:${COL[i]}"><h2>${n}</h2><p>${d}</p><ul>${g.map(r => `<li><a href="#atles/${r.id}" ${r === ara ? 'aria-current="true"' : ''}>${r.tit.replace(/^Resum: ./, x => x.slice(-1).toUpperCase())}</a></li>`).join('')}</ul></section>` : '' }).join('')}` }
  /* «El naixement…», pàgines 11, 12 i 13 */
  const nets = r => { const g = {}; [].concat(r.v || []).forEach(v => { const [k, n] = v.split(' '); (g[k] ||= []).push(n) })
    return Object.entries(g).map(([k, l]) => { const p = S.temes.flatMap(t => t.presentacions).find(p => p.codi === k); return `«${p.nom}», ${l.length > 1 ? 'pàgines' : 'pàgina'} ${l.map(n => `<a href="${p.pdf}#page=${n}" target="_blank" rel="noopener">${n}${NOVA}</a>`).join(', ')}` }).join(' · ') }
  const buida = () => { ara = null; gran(false); out.innerHTML = `<p class="pista-a">${c.fletxa('b')} Clica una cosa de la llista i la veuràs aquí.</p>` }
  function gran(v) { dreta.classList.toggle('gran', v); document.documentElement.classList.toggle('atles-obert', v); const b = $('[data-gran]'); if (b) { b.textContent = v ? 'Tanca ✕' : 'Veure en gran'; b.setAttribute('aria-pressed', v) } }
  function obre(r) { ara = r
    out.innerHTML = `<article class="full-a k-${r.k}"><a class="amunt-a" href="#atles/tema/${temaDe(t).id}">← Torna a la llista</a><button type="button" class="gran-a" data-gran aria-pressed="false">Veure en gran</button><h2 tabindex="-1">${r.tit}</h2>${r.data ? `<p class="data-r">${r.data}</p>` : ''}${D[r.k](r, S)}
      <footer>${r.v ? `<p class="on"><b>On ho hem treballat?</b> ${nets(r)}</p>` : ''}${r.fonts ? `<p class="fonts">${r.fonts}</p>` : ''}</footer></article>`
    c.titol(r.tit); connecta(out.firstElementChild, r) }
  function connecta(e, r) { const q = s => e.querySelector(s), qq = s => [...e.querySelectorAll(s)]
    q('[data-gran]').onclick = () => { gran(!dreta.classList.contains('gran')); dreta.scrollTop = 0; q('[data-gran]').focus() }
    e.onkeydown = k => { if ((k.key === 'Enter' || k.key === ' ') && k.target.matches('.punt,.zona')) { k.preventDefault(); k.target.dispatchEvent(new MouseEvent('click', { bubbles: true })) } }
    qq('[data-v]').forEach(b => b.onclick = () => { const t = b.nextElementSibling, o = t.hidden; qq('.fitxa-v').forEach(x => x.hidden = true); qq('[data-v]').forEach(x => x.setAttribute('aria-expanded', false)); t.hidden = !o; b.setAttribute('aria-expanded', o) })
    if (r.k !== 'mapa') return
    const info = q('.info'), inici = info.innerHTML, tria = (n, x) => { info.innerHTML = `<h3>${n}</h3><p>${txt(x)}</p>` }
    const neta = () => qq('.actiu').forEach(x => x.classList.remove('actiu'))
    qq('.punt').forEach(g => g.onclick = () => { neta(); g.classList.add('actiu'); const p = r.punts[+g.dataset.i]; tria(p.n + (p.a ? ' · ' + (p.q || p.a) : ''), p.x) })
    qq('.zona').forEach(g => g.onclick = () => { if (!g.dataset.x) return; neta(); g.classList.add('actiu'); tria(g.dataset.n, g.dataset.x) })
    const capa = v => { qq('.punt,.ruta').forEach(x => { const cs = (x.dataset.c || '').split(' '); x.toggleAttribute('hidden', !v(cs)) }) }
    qq('[data-capa]').forEach(b => b.onclick = () => { qq('[data-capa]').forEach(x => x.setAttribute('aria-pressed', x === b)); const k = b.dataset.capa; capa(cs => !k || cs[0] === '' || cs.includes(k)); neta(); const cp = r.capes.find(x => x.id === k); if (cp && cp.x) tria(cp.n, cp.x); else info.innerHTML = inici })
    qq('[data-capa-m]').forEach(b => b.onclick = () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); const A = qq('[data-capa-m][aria-pressed=true]').map(x => x.dataset.capaM); capa(cs => cs[0] === '' || cs.some(k => A.includes(k))); const cp = r.capes.find(x => x.id === b.dataset.capaM); if (cp.x && b.getAttribute('aria-pressed') === 'true') tria(cp.n, cp.x) })
    qq('[data-joc-b]').forEach(b => b.onclick = () => { qq('[data-joc-b]').forEach(x => x.setAttribute('aria-pressed', x === b)); qq('[data-joc]').forEach(x => x.toggleAttribute('hidden', x.dataset.joc !== b.dataset.jocB)); const j = r.jocs.find(j => j.id === b.dataset.jocB); neta(); if (j.x) tria(j.b, j.x) })
    qq('.et[data-joc]').forEach(x => x.toggleAttribute('hidden', x.dataset.joc !== r.jocs[0].id))
    const ara = q('[data-ara]'); if (ara) ara.onclick = () => { const v = q('.ara').toggleAttribute('hidden'); ara.setAttribute('aria-pressed', !v); ara.textContent = v ? 'Mostra les fronteres d’avui' : 'Amaga les fronteres d’avui' }
    const t = q('input[type=range]'); if (t) t.oninput = () => { const a = r.anys[+t.value]; q('.barra-t output').textContent = a; t.setAttribute('aria-valuetext', a); let k = 0; qq('.punt').forEach(x => { const v = +x.dataset.a <= a; x.toggleAttribute('hidden', !v); k += v }); neta(); tria(`Cap al ${a}`, `Al mapa hi ha ${k === 1 ? 'una sola ciutat' : k + ' ciutats'} amb impremta. ${r.textAnys[a] || ''}`) } }

  const esc = e => { if (e.key === 'Escape' && dreta.classList.contains('gran')) gran(false) }; document.addEventListener('keydown', esc)
  REC.filter(r => r.k === 'lamina').forEach(r => { const i = new Image(); i.onload = () => { per[r.id] = r; TOT.push(r); TOT.sort((a, b) => (a.k === 'lamina') - (b.k === 'lamina') || (a.k === 'lamina' ? REC.indexOf(a) - REC.indexOf(b) : 0)); if (location.hash === '#atles/' + r.id) { t = r.t[0]; obre(r) } pinta() }; i.src = S.tinta + r.id + '.webp' })
  let vist = false
  return { ves: ([x, y]) => { const r = per[x]; gran(false)
    if (r) { if (!t || !r.t.includes(t)) t = [...r.t][0]; obre(r); pinta()
      if (matchMedia('(max-width:820px)').matches) dreta.scrollIntoView(); else scrollTo(0, 0); if (vist) out.querySelector('h2').focus({ preventScroll: true }) }
    else { const te = x === 'tema' && S.temes.find(z => z.id === y); t = te ? te.codi : t || S.temes[0].codi; buida(); pinta(); c.titol('Atles del coneixement'); if (vist && matchMedia('(max-width:820px)').matches) c.arrel.scrollIntoView(); if (vist) index.querySelector('[aria-current]')?.focus({ preventScroll: true }) }
    vist = true } }
})
Q.atles.recursos = REC
})()
