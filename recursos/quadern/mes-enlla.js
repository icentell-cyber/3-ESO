/* Taller de repàs · motor de «Més enllà de l'aula». Serveix per a totes les sales.
   Dades: Quadern.mesEnlla('histories' | 'cine' | 'llibres' | 'online' | 'virtuals' | 'ciutats' | 'aprop', […]). Els fitxers de cada sala són a sala-X/taller/mes-enlla/.
   Un apartat sense contingut no surt. No es desa ni s'envia res de l'alumne. */
(() => {
'use strict'
const Q = window.Quadern, D = { histories: [], cine: [], llibres: [], online: [], virtuals: [], ciutats: [], aprop: [] }
Q.mesEnlla = (k, l) => D[k].push(...l)
/* id a l'adreça, codi de les històries, nom, subtítol, dibuix opcional */
const CAT = [
  ['sabies', 'sab', 'Sabies que…?', 'Curiositats que probablement desconeixies.'],
  ['escandols', 'sang', 'Sang, poder i escàndols', 'La cara més fosca de la història.'],
  ['un-dia', 'dia', 'Un dia a…', 'Com hauria estat la teva vida en aquella època?'],
  ['misteris', 'mis', 'Misteris de la història', 'Preguntes que encara avui generen debat.'],
  ['quadres', 'quadres', 'Històries darrere dels quadres', 'Allò que una obra d’art amaga.'],
  ['cine', '', 'Història de cine', 'Pel·lícules, documentals i coses per escoltar.'],
  ['llibres', '', 'Entre llibres', 'Còmics, novel·les i lectures recomanades.'],
  ['maletes', '', 'Fem les maletes!', 'Llocs que pots visitar presencialment o virtualment.'],
  ['avui', 'avui', 'I això, què té a veure amb mi?', 'El passat que encara forma part del nostre present.']]
Q.apartat('mes-enlla', c => { const { S } = c, { esc, presentacio, NOVA, adreca, slug, marca } = window.Apartats
  const per = {}; for (const k of ['histories', 'ciutats', 'aprop']) D[k].forEach(x => { x.k = k; per[x.id] = x })
  const ple = ([id, k]) => k ? D.histories.some(h => h.c === k) : id === 'maletes' ? D.ciutats.length + D.aprop.length + D.virtuals.length : D[id].length
  const CATS = CAT.filter(ple), cat = id => CATS.find(x => x[0] === id), catDe = h => CATS.find(x => x[1] === (h.c === 'vida' ? 'dia' : h.c)) || cat('maletes')
  let t = c.t ? c.t.codi : '', ara = null, vistes = []
  const val = x => !t || x.t === t || x.t === 'T'
  const text = s => s.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, a, b) => `<a class="mot" href="#diccionari/paraula/${slug(a)}">${b || a}</a>`)
  const fora = (u, n) => `<a href="${u}" target="_blank" rel="noopener">${n}${NOVA}</a>`
  const mapa = l => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(l)
  const foto = (i, cl = '', gran) => i ? `<figure class="foto-me ${cl}"><img src="${i.src}" width="${i.w}" height="${i.h}" alt="${esc(i.peu)}" ${gran ? '' : 'loading="lazy"'}>${gran ? `<figcaption>${i.peu}<small>${/domini/.test(i.c) ? 'Imatge: ' : 'Foto: '}${i.c}. Wikimedia Commons</small></figcaption>` : ''}</figure>` : ''
  const filtre = `<div class="tries" role="group" aria-label="Tema">${[['', 'Tots els temes'], ...S.temes.map(x => [x.codi, x.nom])].map(([k, n]) => `<button type="button" data-t="${k}">${n}</button>`).join('')}</div>`
  const sorpresa = `<button type="button" class="postit pi-verd sorpresa" data-s><i>Avui tinc cinc minuts…</i><span>Explica’m alguna cosa que no sàpiga!</span><b>Sorprèn-me!</b></button>`
  const enrere = k => `<p class="enrere"><a href="#mes-enlla${k ? '/' + k[0] : ''}">← ${k ? k[2] : 'Tota la llibreta'}</a></p>`
  const posa = (e, d, cl = '') => { c.arrel.innerHTML = c.llibreta(e, d, 'me ' + cl); marca(c.arrel, 't', t); c.omple() }
  const parteix = l => { const n = Math.ceil(l.length / 2); return [l.slice(0, n), l.slice(n)] }

  /* ---------- Portada ---------- */
  const mostra = { sabies: 'blau-ultramar', escandols: 'pazzi-missa', 'un-dia': 'dia-florencia', misteris: 'dona-gioconda', quadres: 'q-ambaixadors', maletes: 'florencia', avui: 'pamflets-mems' }
  const retall = ([id, k, nom, sub]) => { const h = per[(S.portadaMesEnlla || mostra)[id]] || D.histories.find(h => h.c === k && h.img)
    const extra = id === 'misteris' ? '<em class="segell-me">Cas obert</em>' : id === 'maletes' ? '<em class="segell-me rodo">Bon viatge</em>' : ''
    return `<li class="ret r-${id}"><a href="#mes-enlla/${id}">${h && !/cine|llibres/.test(id) ? foto(h.img) : id === 'llibres' ? `<span class="lloms" aria-hidden="true">${D.llibres.map(l => `<i style="--c:${l.col}"></i>`).join('')}</span>` : id === 'cine' ? '<span class="projeccio" aria-hidden="true"></span>' : ''}<span class="ret-t"><strong>${nom}</strong><span>${sub}</span></span>${extra}</a></li>` }
  function portada() { ara = null; c.titol('Més enllà de l’aula'); const [a, b] = [CATS.slice(0, 3), CATS.slice(3)]
    posa(`<header class="cap-ap">${c.lloc('mes-enlla.png')}<div><h1 tabindex="-1">Més enllà de l’aula</h1><p>La història que no ens ha donat temps d’explicar a classe.</p></div></header>
      <div class="llarg intro"><p>La història està plena d’assassinats, conspiracions, invents impossibles, decisions absurdes, descobriments extraordinaris i persones que van canviar el món.</p><p>Aquí trobaràs històries que potser no apareixeran a l’examen, però que probablement recordaràs durant molt més temps que algunes dates.</p><p>També hi trobaràs llibres, pel·lícules, documentals, museus i llocs que pots visitar.</p><p class="crit">Remena, tafaneja i deixa’t sorprendre!</p></div>
      <div class="dos-pi"><aside class="postit pi-groc"><h2>Això entra a l’examen?</h2><p>No. Pots continuar llegint tranquil·lament.</p></aside>${sorpresa}</div>
      <ul class="album">${a.map(retall).join('')}</ul>`, `${filtre}<ul class="album">${b.map(retall).join('')}</ul>`, 'me-portada') }

  /* ---------- Llistes d'històries ---------- */
  const targeta = h => `<li class="tj tj-${h.c}"><a href="#mes-enlla/${h.id}">${foto(h.img)}<span><strong>${h.h}</strong>${h.ara ? `<em>${h.ara[0]} / ${h.ara[1]}</em>` : `<em>${h.q || ''}</em>`}</span></a></li>`
  const vida = l => l.length ? `<section class="vida"><h2 class="subt">I com ho feien per…?</h2><p class="llarg">Depenia de si eren rics o pobres, homes o dones, del nord o del sud. No hi havia una sola manera de viure.</p>${l.map(v => `<details name="vida" id="v-${v.id}"><summary>${v.h}</summary><p class="llarg">${v.p[0]}</p></details>`).join('')}</section>` : ''
  function llista(k, obre) { const [id, cod, nom, sub] = k; ara = null; c.titol(nom)
    const l = D.histories.filter(h => h.c === cod && val(h)), v = id === 'un-dia' ? D.histories.filter(h => h.c === 'vida') : []
    const cap = `${enrere()}<header class="cap-me"><h1 tabindex="-1">${nom}</h1><p>${sub}</p></header>${filtre}`, u = x => `<ul class="tjs">${x.map(targeta).join('')}</ul>`
    const nota = { sang: 'Compte: a cada història t’expliquem què és un fet documentat, què és una acusació i què és un rumor.', dia: 'Són recreacions: tu ets inventat, però el món que t’envolta surt de documents i llibres d’història.', mis: 'No tots els misteris ho són igual. A cada cas hi ha el que se sap i el que no.', avui: 'Museu virtual, pregunta de tot el curs: <b>Qui decideix què sabem del món?</b>', quadres: 'Clica els números de cada obra. I amplia-la!' }[cod]
    const [a, b] = v.length ? [l.slice(0, 10), l.slice(10)] : parteix(l)
    posa(cap + (nota ? `<p class="llarg nota-me">${nota}</p>` : '') + u(a), v.length ? vida(v) + (b.length ? `<div class="alt-me">${u(b)}</div>` : '') : `<div class="alt-me">${u(b)}</div>`, 'me-' + id)
    const e = obre && document.getElementById('v-' + obre); if (e) { e.open = true; e.querySelector('summary').focus({ preventScroll: true }); e.scrollIntoView({ block: 'center' }) } }

  /* ---------- Una història ---------- */
  const paragrafs = l => l.map(p => `<p>${text(p)}</p>`).join('')
  const signe = { '+': ['molt', 'Molt acceptada'], '±': ['mig', 'Possible'], '-': ['poc', 'Poc probable'] }
  const hipotesi = s => { const g = signe[s[0]]; return g ? `<li class="h-${g[0]}"><b>${g[1]}</b> ${text(s.slice(1))}</li>` : `<li>${text(s)}</li>` }
  const zona = z => `<section><h2>${z[0]}</h2>${z.length > 2 || signe[z[1][0]] ? `<ul class="hipotesis">${z.slice(1).map(hipotesi).join('')}</ul>` : `<p>${text(z[1])}</p>`}</section>`
  const peu = h => { const v = presentacio(S, h.v); return `<footer class="peu-me">${v ? `<p><b>A classe:</b> ${v}</p>` : ''}${h.fonts ? `<p><b>Per saber-ne més i fonts consultades:</b> ${h.fonts.map(f => fora(f[1], f[0])).join(' · ')}</p>` : ''}</footer>` }
  const altra = h => `<nav class="accions-me" aria-label="Continua">${h.k === 'histories' ? '<button type="button" class="boto" data-s>Va, una altra!</button>' : ''}<a href="#mes-enlla/${catDe(h)[0]}${h.k === 'ciutats' ? '/ciutats' : ''}">← ${h.k === 'ciutats' ? 'Totes les ciutats' : catDe(h)[2]}</a></nav>`
  const curio = h => h.cur ? `<aside class="postit pi-groc cur-me"><h2>I encara més</h2><p>${text(h.cur)}</p></aside>` : ''
  const amplia = h => `<button type="button" class="treu amplia" data-gran="${h.id}">${h.punts ? 'Obre l’obra en gran' : 'Amplia la imatge'}</button>`
  const ample = h => h.img && h.img.w > h.img.h * 1.35
  function historia(h) { ara = h; vistes = [h.id, ...vistes.filter(x => x !== h.id)].slice(0, 25); c.titol(h.h); const k = catDe(h)
    const tit = `<header class="cap-h"><h1 tabindex="-1">${h.h}</h1>${h.q ? `<p class="preg">${h.q}</p>` : ''}</header>`
    if (h.punts) { const llegenda = `<ol class="detalls">${h.punts.map((p, i) => `<li><button type="button" data-p="${i}" aria-expanded="false"><b>${i + 1}</b>${p[1]}</button><p hidden>${p[2]}</p></li>`).join('')}</ol>`
      return posa(`${enrere(k)}<div class="obra ${ample(h) ? 'obra-ampla' : ''}"><div class="tela-me">${foto(h.img, '', 1).replace('<figcaption>', `${h.punts.map((p, i) => `<button type="button" class="num" data-p="${i}" style="left:${p[0][0]}%;top:${p[0][1]}%" aria-label="${i + 1}. ${esc(p[1])}">${i + 1}</button>`).join('')}</div></div><p class="credit">`).replace('</figcaption></figure>', '</p>').replace('<figure', '<div').replace('</figure>', '')}${amplia(h)}${ample(h) ? `<div class="llarg cos-me">${paragrafs(h.p)}</div>` : ''}`,
        `${tit}${ample(h) ? '' : `<div class="llarg cos-me">${paragrafs(h.p)}</div>`}<h2 class="subt sub-me">Mira-la de prop</h2>${llegenda}${curio(h)}${peu(h)}${altra(h)}`, 'me-obra') }
    const seg = h.est || h.grau || (h.c === 'dia' ? 'Recreació històrica documentada' : ''), segell = seg ? `<p class="segell-me gran-s">${seg}</p>` : ''
    if (h.z) { const mis = h.c === 'mis', ciu = h.k === 'ciutats'
      const cap = h.ara ? `<div class="comparat"><p><small>Abans</small>${h.ara[0]}</p>${c.fletxa('a')}<p><small>Ara</small>${h.ara[1]}</p></div>` : ''
      const Z = h.z.map(zona), n = mis ? 2 : ciu ? 2 : 1
      const mes = ciu ? `<p class="botons-me"><a class="boto" href="${mapa(h.h === 'París' ? 'Musée du Louvre, París' : h.h)}" target="_blank" rel="noopener">Obre-la a Google Maps${NOVA}</a>${h.o ? ` <a class="boto clar" href="#mes-enlla/${h.o}">Mira l’obra de prop</a>` : ''}</p>` : ''
      return posa(`${enrere(k)}${tit}${cap}${segell}<div class="amb-foto">${foto(h.img, 'recta', 1)}</div>${mis || ciu ? `<div class="llarg cos-me fitxa-z">${Z.slice(0, n).join('')}</div>` : curio(h)}`,
        `<div class="llarg cos-me fitxa-z">${(mis || ciu ? Z.slice(n) : Z).join('')}</div>${h.nota ? `<p class="llarg nota-me">${h.nota}</p>` : ''}${mes}${h.c === 'avui' ? '<aside class="postit pi-rosa"><p>Qui decideix què sabem del món? Pensa-hi amb aquest exemple.</p></aside>' : ''}${peu(h)}${altra(h)}`, 'me-' + k[0] + ' me-fitxa') }
    const temps = h.temps ? `<ol class="esposes">${h.temps.map(x => `<li><small>${x[0]}</small><b>${x[1]}</b><span>${x[2]}</span></li>`).join('')}</ol>` : ''
    posa(`${enrere(k)}${foto(h.img, 'gran-f', 1)}${amplia(h)}${segell}${curio(h)}`, `${tit}<div class="llarg cos-me">${paragrafs(h.p)}</div>${temps}${peu(h)}${altra(h)}`, 'me-' + k[0] + ' me-historia') }

  /* ---------- Cine i llibres ---------- */
  function cine() { ara = null; c.titol('Història de cine'); const l = D.cine.filter(val), G = [...new Set(l.map(x => x.g))]
    const entrada = x => `<li class="entrada-c"><div class="tall"><b>${x.any}</b><span>${x.dur}</span><span>${x.llengua}</span></div><div><h3>${x.h}</h3><p class="sub-c">${x.s}</p><p class="llarg">${x.p}</p><dl><dt>Què és</dt><dd>${x.tipus}</dd><dt>Edat</dt><dd>${x.edat}</dd><dt>Hi surt</dt><dd>${x.r} ${presentacio(S, x.v)}</dd><dt>És fidel?</dt><dd><span class="punts-f" role="img" aria-label="${x.fid[0]} sobre 5">${'●'.repeat(x.fid[0])}${'○'.repeat(5 - x.fid[0])}</span> ${x.fid[1]}</dd><dt>On</dt><dd>${fora(x.on[1], x.on[0])}</dd></dl></div></li>`
    const bloc = g => `<h2 class="subt">${g}</h2><ul class="cartellera">${l.filter(x => x.g === g).map(entrada).join('')}</ul>`
    posa(`${enrere()}<header class="cap-me"><h1 tabindex="-1">Història de cine</h1><p>Pel·lícules, documentals i coses per escoltar.</p></header>${filtre}<p class="llarg nota-me">Una pel·lícula no és un llibre d’història. Mira-la, gaudeix i després pregunta’t què s’han inventat.</p>${G.slice(0, 2).map(bloc).join('')}`, G.slice(2).map(bloc).join(''), 'me-cine') }
  const NIV = ['', ['Per començar', 'Lectures breus, còmics i llibres visuals.'], ['Si t’agrada llegir', 'Novel·les juvenils.'], ['Per als més aventurers', 'Lectures més llargues o més complexes.']]
  function llibres() { ara = null; c.titol('Entre llibres'); const l = D.llibres.filter(val)
    const llibre = x => `<li class="llibre"><span class="coberta" style="--c:${x.col}" aria-hidden="true"><b>${x.h}</b><i>${x.aut}</i></span><div><h3>${x.h}</h3><p class="sub-c">${[x.aut, x.ed, x.any, x.pag].filter(Boolean).join(' · ')}</p><p class="llarg">${x.p}</p><p class="sub-c"><b>${x.gen}.</b> ${x.llengua}. ${x.r} ${presentacio(S, x.v)}</p></div></li>`
    const niv = n => { const m = l.filter(x => x.g === n); return m.length ? `<h2 class="subt">${NIV[n][0]}</h2><p class="llarg">${NIV[n][1]}</p><ul class="prestatge">${m.map(llibre).join('')}</ul>` : '' }
    posa(`${enrere()}<header class="cap-me"><h1 tabindex="-1">Entre llibres</h1><p>Còmics, novel·les i lectures recomanades.</p></header>${filtre}${niv(1)}`, `${niv(2)}${niv(3)}${D.online.length ? `<h2 class="subt">Per llegir ara mateix</h2><ul class="llista-o">${D.online.map(o => `<li>${fora(o[2], o[0])}<span>${o[1]}. ${o[3]}.</span></li>`).join('')}</ul>` : ''}<aside class="postit pi-verd"><h2>I si no el tens?</h2><p>Demana’l a la biblioteca de l’institut o a la del teu poble. Amb el carnet de biblioteca també pots mirar si hi és en digital:</p><p>${c.fletxa('a')}${fora('https://biblioteca.ebiblio.cat/', 'Biblio Digital')}</p></aside>`, 'me-llibres') }

  /* ---------- Fem les maletes! ---------- */
  const SUB = [['a-casa', 'Sense sortir de casa'], ['ciutats', 'Si algun dia vas a…'], ['a-prop', 'Història a prop de casa']], TV = { v: 'Visita virtual', c: 'Col·lecció digital', i: 'Només informació' }
  function maletes(sub, focus) { ara = null; sub = SUB.some(s => s[0] === sub) ? sub : 'a-casa'; const nom = SUB.find(s => s[0] === sub)[1]; c.titol(nom)
    const cap = `${enrere()}<header class="cap-me"><h1 tabindex="-1">Fem les maletes!</h1><p>Llocs que pots visitar presencialment o virtualment.</p></header><nav class="tries menu-m" aria-label="Fem les maletes!">${SUB.map(s => `<a href="#mes-enlla/maletes/${s[0]}" ${s[0] === sub ? 'aria-current="page"' : ''}>${s[1]}</a>`).join('')}</nav>`
    if (sub === 'a-casa') { const ent = x => `<li class="tiquet"><small class="tv-${x[1]}">${TV[x[1]]}</small><h3>${x[0]}</h3><p class="llarg">${x[2]}</p><p>${fora(x[3], x[1] === 'v' ? 'Hi entro!' : x[1] === 'c' ? 'Obre la col·lecció' : 'Obre la pàgina')}</p></li>`, [a, b] = parteix(D.virtuals.filter(x => !t || x[4] === t || x[4] === 'T'))
      return posa(`${cap}${filtre}<p class="llarg nota-me">Tots són webs oficials. La majoria són en anglès o en italià: el navegador te les pot traduir.</p><ul class="tiquets">${a.map(ent).join('')}</ul>`, `<ul class="tiquets">${b.map(ent).join('')}</ul><aside class="postit pi-groc"><h2>Encara en vols més?</h2><p>Milers d’obres de museus de tot el món, amb un zoom que sembla mentida.</p><p>${c.fletxa('a')}${fora('https://artsandculture.google.com/', 'Google Arts &amp; Culture')}</p></aside>`, 'me-maletes') }
    if (sub === 'ciutats') { const l = D.ciutats.filter(val), [a, b] = parteix(l), post = x => `<li class="postal"><a href="#mes-enlla/${x.id}">${foto(x.img)}<strong>${x.h}</strong><span>${x.z[0][1].split(/(?<=[.!?]) /)[0]}</span></a></li>`
      return posa(`${cap}${filtre}<ul class="postals">${a.map(post).join('')}</ul>`, `<ul class="postals alt-me">${b.map(post).join('')}</ul>`, 'me-maletes') }
    const lloc = x => `<li class="lloc-prop" id="p-${x.id}">${foto(x.img, '', 1)}<div><h3>${x.h}</h3><p class="etq"><span>${x.on}</span><span>${x.epoca}</span></p><p class="llarg">${x.p}</p><p class="llarg que-es"><b>Què és de cada època?</b> ${x.i}</p><p class="sub-c">${fora(mapa(x.mapa), 'Google Maps')}${x.l ? ' · ' + fora(x.l[1], x.l[0]) : ''}${x.o ? ` · <a href="#mes-enlla/${x.o}">El misteri</a>` : ''}</p></div></li>`, [a, b] = parteix(D.aprop.filter(val))
    posa(`${cap}${filtre}<p class="llarg nota-me">Surts de Coma-ruga i… comença la història. Els temps són aproximats, en cotxe. Mira els horaris abans d’anar-hi.</p><ul class="llocs">${a.map(lloc).join('')}</ul>`, `<ul class="llocs">${b.map(lloc).join('')}</ul>`, 'me-maletes')
    const e = focus && document.getElementById('p-' + focus); if (e) e.scrollIntoView({ block: 'center' }) }

  /* ---------- Obra en gran: zoom, arrossegar i punts ---------- */
  function gran(h, i) { const d = document.createElement('dialog'); d.className = 'visor-me'; d.setAttribute('aria-label', h.h)
    d.innerHTML = `<div class="eines"><button type="button" data-z="-1" aria-label="Redueix">−</button><button type="button" data-z="1" aria-label="Amplia">+</button><button type="button" data-z="0">Sencera</button><b>${h.h}</b><button type="button" data-tanca>Tanca ✕</button></div><div class="finestra" tabindex="0" aria-label="Imatge ampliada. Mou-la amb les fletxes."><div class="obra-g"><img src="${h.img.src}" alt="${esc(h.img.peu)}">${(h.punts || []).map((p, n) => `<button type="button" class="num" data-p="${n}" style="left:${p[0][0]}%;top:${p[0][1]}%" aria-label="${n + 1}. ${esc(p[1])}">${n + 1}</button>`).join('')}</div></div><p class="nota-g" aria-live="polite">${h.punts ? 'Clica un número.' : h.img.peu}</p>`
    document.body.append(d); d.showModal(); const f = d.querySelector('.finestra'), o = d.querySelector('.obra-g'); let z = 1
    const mida = () => Math.min(f.clientWidth, f.clientHeight * h.img.w / h.img.h)
    const pinta = (nz, px = .5, py = .5) => { const cx = (f.scrollLeft + f.clientWidth * px) / o.offsetWidth, cy = (f.scrollTop + f.clientHeight * py) / o.offsetHeight; z = Math.max(1, Math.min(6, nz)); o.style.width = mida() * z + 'px'; f.scrollLeft = cx * o.offsetWidth - f.clientWidth * px; f.scrollTop = cy * o.offsetHeight - f.clientHeight * py }
    const punt = n => { const p = h.punts[n]; if (z < 2) pinta(2.4); f.scrollLeft = p[0][0] / 100 * o.offsetWidth - f.clientWidth / 2; f.scrollTop = p[0][1] / 100 * o.offsetHeight - f.clientHeight / 2; d.querySelector('.nota-g').innerHTML = `<b>${n + 1}. ${p[1]}</b> ${p[2]}`; d.querySelectorAll('.num').forEach((b, k) => b.setAttribute('aria-pressed', k === n)) }
    pinta(1); if (i !== undefined) punt(i)
    d.onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('tanca' in b.dataset) d.close(); else if (b.dataset.z) pinta(b.dataset.z === '0' ? 1 : z * (b.dataset.z > 0 ? 1.5 : 1 / 1.5)); else if (b.dataset.p) punt(+b.dataset.p) }
    f.addEventListener('wheel', e => { e.preventDefault(); const r = f.getBoundingClientRect(); pinta(z * (e.deltaY < 0 ? 1.2 : 1 / 1.2), (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height) }, { passive: false })
    let m = null; f.onpointerdown = e => { if (e.pointerType === 'mouse' && !e.target.closest('button')) { m = [e.clientX + f.scrollLeft, e.clientY + f.scrollTop]; f.setPointerCapture(e.pointerId); e.preventDefault() } }; f.onpointermove = e => { if (m) { f.scrollLeft = m[0] - e.clientX; f.scrollTop = m[1] - e.clientY } }; f.onpointerup = f.onpointercancel = () => m = null
    const re = () => pinta(z); addEventListener('resize', re); const surt = () => d.open && d.close(); addEventListener('hashchange', surt)
    d.onclose = () => { removeEventListener('resize', re); removeEventListener('hashchange', surt); d.remove(); c.arrel.querySelector('.amplia')?.focus({ preventScroll: true }) } }
  function detall(i) { const b = c.arrel.querySelectorAll('.detalls button'); b.forEach((x, k) => { const v = k === i && x.getAttribute('aria-expanded') !== 'true'; x.setAttribute('aria-expanded', v); x.nextElementSibling.hidden = !v }); c.arrel.querySelectorAll('.num').forEach((x, k) => x.setAttribute('aria-pressed', k === i && b[i].getAttribute('aria-expanded') === 'true')) }

  /* Sorprèn-me!: no repeteix cap de les últimes que has llegit */
  const atzar = () => { const tots = D.histories.filter(val), l = tots.filter(h => !vistes.includes(h.id)), p = l.length ? l : tots.filter(h => h !== ara); const h = p[Math.floor(Math.random() * p.length)]; vistes = [h.id, ...vistes].slice(0, 25); location.hash = '#mes-enlla/' + h.id }
  let ult = []
  const ves = p => { ult = p; const [x, y] = p, k = cat(x)
    if (x === 'tema') { const te = S.temes.find(z => z.id === y); t = te ? te.codi : ''; return portada() }
    if (k) return x === 'maletes' ? maletes(y) : x === 'cine' ? cine() : x === 'llibres' ? llibres() : llista(k)
    const h = per[x]; if (!h) return portada()
    if (h.k === 'aprop') return maletes('a-prop', h.id)
    if (h.c === 'vida') { vistes = [h.id, ...vistes].slice(0, 25); return llista(cat('un-dia'), h.id) }
    historia(h) }
  c.arrel.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset
    if ('s' in d) atzar()
    else if (d.t !== undefined) { const y = scrollY; t = d.t; if (!ult[0] || ult[0] === 'tema') { const te = S.temes.find(z => z.codi === t); adreca('#mes-enlla' + (te ? '/tema/' + te.id : '')) } ult[0] === 'tema' ? portada() : ves(ult); scrollTo(0, y); c.arrel.querySelector(`[data-t="${t}"]`)?.focus({ preventScroll: true }) }
    else if (d.gran) gran(per[d.gran])
    else if (d.p) detall(+d.p) })
  let primer = true
  return { ves: p => { ves(p); if (!primer && !(per[p[0]] && (per[p[0]].k === 'aprop' || per[p[0]].c === 'vida'))) { scrollTo(0, 0); c.arrel.querySelector('h1')?.focus({ preventScroll: true }) } primer = false } }
})
})()
