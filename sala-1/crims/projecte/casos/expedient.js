/* Motor comú dels expedients. Els continguts de cada cas són al seu dades.js */
(() => {
  const app = document.getElementById('app')
  const CLAU = 'crims-exp-' + CAS.num + '-consultats'
  const total = CAS.carpetes.reduce((n, c) => n + c.documents.length, 0)
  let vistos = new Set()
  try { vistos = new Set(JSON.parse(localStorage.getItem(CLAU)) || []) } catch {}
  const desa = () => { try { localStorage.setItem(CLAU, JSON.stringify([...vistos])) } catch {} }
  const clau = (c, d) => c.id + '/' + d.id
  const consultats = c => c.documents.filter(d => vistos.has(clau(c, d))).length
  const P = '../../imatges/'
  const pendent = que => `<p class="pendent"><span>${que} pendent d’incorporar a l’expedient</span></p>`
  const text = t => Array.isArray(t) ? t.map(x => `<p>${x}</p>`).join('') : t
  const manuscrits = new Set(["Beatrice","Lorenzo","Giuliano","Tommaso","Brunelleschi","Ghiberti","Alberti","Santa Maria del Fiore"])
  const ploma = nom => manuscrits.has(nom) ? ' data-ploma="' + nom + '"' : ''

  // Imatge, o espai reservat amb el nom del fitxer i les proporcions mentre no hi és
  const foto = (m, nom = true) => m.llest ? `<img src="${m.src}" alt="${nom ? m.alt : ''}">` : `<span class="reserva" style="--r:${m.proporcio.replace(':', '/')}">${nom ? `<span><small>Espai reservat</small><b>${m.fitxer.replace(/-/g, '-<wbr>')}</b><small>Proporció ${m.proporcio}</small></span>` : ''}</span>`
  const retrat = d => `<figure class="retrat"><span class="paperfoto">${foto(d.retrat)}</span>${d.retrat.peu ? `<figcaption>${d.retrat.peu}</figcaption>` : ''}</figure>`
  const imatges = d => d.imatges ? `<div class="obres n${d.imatges.length}">${d.imatges.map((m, i) => `<figure style="--r:${(m.proporcio || '3:4').replace(':', '/')}">${m.llest ? `<button type="button" class="amplia" data-img="${i}"><span class="paperfoto">${foto(m)}</span><span class="lupa">Amplia i examina</span></button>` : `<span class="paperfoto">${foto(m)}</span>`}${m.peu ? `<figcaption>${m.peu}</figcaption>` : ''}</figure>`).join('')}</div>` : ''
  const marca = si => si ? '<span class="vist">Consultat</span>' : ''

  // Objectes físics de les sis carpetes
  const OBJECTE = {
    carpeta: c => `<span class="paperfoto gira">${foto(c.documents.find(d => d.id === 'reconstruccio').imatges[0], false)}</span>`,
    fitxes: c => `<span class="ventall">${c.documents.map(d => `<span class="mini"><i class="grapa"></i>${foto(d.retrat, false)}<em${ploma(d.nom.split(' ')[0])}>${d.nom.split(' ')[0]}</em></span>`).join('')}</span>`,
    retrats: c => `<span class="tira">${c.documents.map(d => `<span class="paperfoto">${foto(d.retrat, false)}<em${ploma(d.nom.split(' ').pop())}>${d.nom.split(' ').pop()}</em></span>`).join('')}</span>`,
    sobre: c => `<span class="cordill"></span><span class="etiquetes">${c.documents.map(d => `<b>${d.codi}</b>`).join('')}</span>`,
    llibre: () => '<span class="lamina"><b>Fonts<br>i obres</b></span>',
    tribunal: () => '<span class="cinta"></span><span class="lacre">Tribunal</span>'
  }

  const pas = c => c.fitxa ? 'Pas '+(CAS.carpetes.indexOf(c)+1) : 'Carpeta '+c.num
  const objectiu = c => c.objectiu ? '<span class="objectiu"><b>Objectiu.</b> '+c.objectiu+'</span>' : ''
  const nomPas = c => (c.fitxa ? pas(c)+'. ' : '') + c.titol
  const taulaFitxa = rows => '<div class="graella"><table>'+rows.map((row,i)=>'<tr>'+row.map(x=>i?'<td>'+x+'</td>':'<th scope="col">'+x+'</th>').join('')+'</tr>').join('')+'</table></div>'
  function quadern(c){
    if(!c.fitxa)return ''
    const [nom,blocs,canva]=c.fitxa, seg=CAS.carpetes[CAS.carpetes.indexOf(c)+1]
    return `<section class="quadern-pas" id="feina" tabindex="-1">
    <div class="full-camp">
    <div class="ref-camp">Exp. ${CAS.num} · ${CAS.ciutat}<span>Activitats a la<br> llibreta</span></div>
    <h2><small>Tasques del ${pas(c)}:</small> ${nom}</h2>
    <p class="consigna"><b>Copia a la llibreta</b> el títol, els apartats numerats, les frases i les taules. Completa els buits amb paraules teves. Les notes a mà només s’han de llegir.</p>
    ${blocs.map(([t,guia,...items],i)=>`<section class="entrada-camp"><h3><span>${String(i+1).padStart(2,'0')}.</span> ${t}</h3><p class="indicacio">${guia}</p><div class="model-camp">${items.map(x=>Array.isArray(x)?taulaFitxa(x):'<p class="linia">'+x+'</p>').join('')}</div></section>`).join('')}
    ${canva?`<aside><h3>Canva en parella · No ho copiïs</h3><p>${canva}</p><a href="#${c.id}/${c.documents[0].id}">Obre el guió de les 10 diapositives →</a></aside>`:''}
    </div>
    </section><a class="continua" href="${seg?'#'+seg.id:'#'}">${seg?nomPas(seg):'Torna a l’expedient'} →</a>`
  }







  function inici() {
    const fets = CAS.carpetes.reduce((n, c) => n + consultats(c), 0)
    return `<nav class="torna"><a href="../../"><span aria-hidden="true">←</span> Torna a l’arxiu general</a></nav>
<header class="cap"><div class="kraft"><span class="pestanya">Exp. ${CAS.num} · ${CAS.ciutat}</span><div class="full-cap">
<p class="franja"><span>Arxiu d’Investigacions Històriques</span></p>
<div class="cos-cap"><div class="esquerra"><span class="paperfoto"><img src="${CAS.foto.src}" alt="${CAS.foto.alt}"><span class="ma"${ploma(CAS.foto.nota)}>${CAS.foto.nota}</span></span></div>
<div class="dreta"><p class="numexp">Expedient ${CAS.num}</p><h1 id="titol" tabindex="-1">${CAS.titol}</h1><span class="tampo">${CAS.estat}</span>
<dl>${CAS.fitxa.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}<div class="nomes-lector"><dt>Estat</dt><dd>${CAS.estat}</dd></div></dl></div></div><i class="gota" aria-hidden="true"></i></div></div></header>
<main><h2 class="nomes-lector">Carpetes de l’expedient</h2><ul class="carpetes">${CAS.carpetes.map(c => {
      const n = consultats(c), t = c.documents.length
      return `<li><a class="obj ${c.objecte}" href="#${c.id}"><span class="llom" aria-hidden="true">${pas(c)}</span><span class="figura" aria-hidden="true">${OBJECTE[c.objecte](c)}</span><span class="placa"><strong>${nomPas(c)}</strong>${objectiu(c)}<span class="compta${n === t ? ' tot' : ''}">${n} de ${t} ${t === 1 ? 'document consultat' : 'consultats'}</span></span></a></li>`
    }).join('')}</ul></main>
<footer><p>Heu consultat <strong>${fets} de ${total}</strong> documents. Les marques es desen només en aquest navegador.</p><button type="button" id="reinicia"${fets ? '' : ' disabled'}>Reinicia les marques</button>
${CAS.credits.length ? `<details><summary>Crèdits de les imatges</summary><ul>${CAS.credits.map(x => `<li>${x}</li>`).join('')}</ul></details>` : ''}</footer>`
  }

  const barra = (c, d) => `<nav class="barra" aria-label="Navegació de l’expedient"><a href="#"><span aria-hidden="true">←</span> Expedient ${CAS.num}</a>${d && (c.fitxa || c.documents.length > 1) ? `<a href="#${c.id}">${pas(c)}</a>` : ''}${c.fitxa?`<a href="#${c.id}/fitxa">Tasques del ${pas(c)}</a>`:""}<span class="on">${CAS.titol}</span></nav>`

  function carpeta(c) {
    return `${barra(c)}<main class="espai ${c.objecte}"><header class="cap-carpeta"><h1 id="titol" tabindex="-1">${nomPas(c)}</h1>${objectiu(c)}</header>

<ul class="taula n${c.documents.length}">${c.documents.map(d => `<li><a class="peca ${d.tipus} ${d.paper || ''}" href="#${c.id}/${d.id}">${miniatura(d)}<span class="nom">${d.codi ? `<b>${d.codi}</b>` : ''}<span>${d.nom}${d.autor ? `<small>${d.autor}</small>` : ''}</span></span>${marca(vistos.has(clau(c, d)))}</a></li>`).join('')}</ul>${quadern(c)}</main>`
  }
  function miniatura(d) {
    if(d.portada) return `<span class="vista-peca"><span class="paperfoto"><img alt="" src="${P}${d.portada}.webp"></span></span>`
    const m = d.retrat || (d.imatges && (d.tipus === 'obra' || d.imatges[0].llest) ? d.imatges[0] : null)
    if (m) return `<span class="vista-peca"><span class="paperfoto">${foto(m, false)}</span></span>`
    return `<span class="vista-peca"><span class="paperet ${d.paper}"></span></span>`
  }

  function interrogatori(d) {
    const q = d.interrogatori.length ? d.interrogatori : Array(4).fill(null)
    return `<section><h2>Interrogatori</h2><ol class="preguntes">${q.map((x, i) => `<li><button type="button" aria-expanded="false" aria-controls="r${i}"><span>${x ? x.pregunta : `Pregunta ${i + 1}, pendent d’incorporar`}</span><i aria-hidden="true"></i></button><div class="resposta" id="r${i}" hidden>${x ? text(x.resposta) : pendent('Resposta')}</div></li>`).join('')}</ol></section>`
  }
  const llista = (e, tag, que, n) => e.length ? `<${tag} class="punts">${e.map(x => `<li>${x}</li>`).join('')}</${tag}>` : `<${tag} class="punts buits">${Array(n).fill(`<li>${pendent(que)}</li>`).join('')}</${tag}>`

  function contingut(c, d) {
    const cap = `<header class="cap-doc"><p>${d.codi ? `Prova ${d.codi}` : pas(c)}<span>Expedient ${CAS.num}</span></p><h1 id="titol" tabindex="-1">${d.nom}</h1>${d.autor ? `<p class="autor">${d.autor}</p>` : ''}</header>`
    if (d.tipus === 'fitxa') return `<article class="paper fitxa"><p class="franja"><span>Fitxa policial</span><span>Expedient ${CAS.num}</span></p><div class="dalt">${retrat(d)}<div><h1 id="titol" tabindex="-1">${d.titol || d.nom}</h1><dl>${d.dades.map(([k, v]) => `<div><dt>${k}</dt><dd>${v || '<em>Pendent d’incorporar</em>'}</dd></div>`).join('')}</dl></div></div>
${'text' in d ? `<section>${d.text ? text(d.text) : pendent('Informació')}</section>` : ''}${c.avis ? `<p class="avis">${c.avis}</p>` : ''}${d.interrogatori ? interrogatori(d) : ''}${d.recerca ? `<section><h2>Encàrrecs de recerca</h2>${llista(d.recerca, 'ol', 'Encàrrec', 2)}</section>` : ''}</article>`
    if (d.tipus === 'llista') return `<article class="paper ${d.paper}">${cap}${llista(d.elements, d.numerada ? 'ol' : 'ul', d.numerada ? 'Pregunta' : 'Element', d.numerada ? 5 : 4)}${d.nota ? `<p class="avis">${d.nota}</p>` : ''}</article>`
    return `<article class="paper ${d.paper || 'antic'}">${cap}${imatges(d)}<div class="cos-doc">${d.text ? text(d.text) : pendent(d.codi ? 'Transcripció de la prova' : 'Text')}</div></article>`
  }

  function document_(c, d) {
    const i = c.documents.indexOf(d), ant = c.documents[i - 1], seg = c.documents[i + 1], un = c.documents.length === 1
    const enllac = (x, t, cl) => x ? `<a class="${cl}" href="#${c.id}/${x.id}"><small>${t}</small>${x.codi ? x.codi + '. ' : ''}${x.nom}</a>` : '<span></span>'
    return `${barra(c, d)}<main class="lectura ${c.objecte}${un ? ' sol' : ''}">${un ? '' : `<aside class="index"><h2>${pas(c)}<span>${c.titol}</span></h2><ul>${c.documents.map(x => `<li><a href="#${c.id}/${x.id}"${x === d ? ' aria-current="page"' : ''}>${x.codi ? `<b>${x.codi}</b>` : ''}<span>${x.nom}</span>${vistos.has(clau(c, x)) ? '<i title="Consultat"><span class="nomes-lector">Consultat</span></i>' : ''}</a></li>`).join('')}</ul></aside>`}
<div class="columna">${contingut(c, d)}${un ? '' : `<nav class="passa" aria-label="Documents de la carpeta">${enllac(ant, 'Anterior', 'ant')}${enllac(seg, 'Següent', 'seg')}</nav>`}${c.fitxa?`<a class="continua" href="#${c.id}/fitxa">Torna a les tasques del ${pas(c)} →</a>`:""}</div></main>`
  }

  let primer = true
  function pinta() {
    if (visor.open) visor.close()
    const [idC, idD] = decodeURIComponent(location.hash.slice(1)).split('/')
    const c = CAS.carpetes.find(x => x.id === idC)
    const d = c && (c.documents.find(x => x.id === idD) || (!c.fitxa && c.documents.length === 1 ? c.documents[0] : null))
    if (d) { vistos.add(clau(c, d)); desa() }
    app.innerHTML = d ? document_(c, d) : c ? carpeta(c) : inici()
    actual = d
    document.title = (d ? (d.codi ? d.codi + '. ' : '') + d.nom + ' · ' : c ? c.titol + ' · ' : '') + `Expedient ${CAS.num} · ${CAS.titol}`
    if (c?.fitxa && idD==='fitxa') {const bloc = document.getElementById('feina'); bloc.focus({preventScroll:true}); bloc.scrollIntoView({block:'start'})}
    else if (!primer) { scrollTo(0,0); document.getElementById('titol').focus({preventScroll:true}) }
    primer = false
  }

  // Visor d'obres d'art: amplia, redueix i mou la imatge amb ratolí, dits, botons o teclat
  document.body.insertAdjacentHTML('beforeend', `<dialog id="visor" aria-labelledby="v-peu"><div class="v-barra"><p id="v-peu"></p><button type="button" data-z="1">Amplia</button><button type="button" data-z="-1">Redueix</button><button type="button" data-z="0">Sencera</button><button type="button" data-z="x" class="tanca">Tanca</button></div><div class="v-marc" tabindex="0" role="application" aria-label="Imatge ampliable: tecles + i − per ampliar i reduir, fletxes per moure-la"><img alt="" draggable="false"></div><p class="v-ajuda">Roda del ratolí o botons per ampliar. Arrossegueu la imatge per moure-la.</p></dialog>
<dialog id="confirma" aria-labelledby="c-t"><h2 id="c-t">Voleu esborrar les marques?</h2><p>Tots els documents tornaran a sortir com a no consultats. El contingut de l’expedient no canvia.</p><div><button type="button" value="si">Esborra les marques</button><button type="button" value="no">Cancel·la</button></div></dialog>`)
  const visor = document.getElementById('visor'), marc = visor.querySelector('.v-marc'), img = marc.querySelector('img'), confirma = document.getElementById('confirma')
  let actual = null, z = 1, x = 0, y = 0
  const limits = () => { const w = img.offsetWidth * z, h = img.offsetHeight * z, W = marc.clientWidth, H = marc.clientHeight; x = w <= W ? (W - w) / 2 : Math.min(0, Math.max(W - w, x)); y = h <= H ? (H - h) / 2 : Math.min(0, Math.max(H - h, y)); img.style.transform = `translate(${x}px,${y}px) scale(${z})` }
  const zoom = (nz, px = marc.clientWidth / 2, py = marc.clientHeight / 2) => { nz = Math.min(8, Math.max(1, nz)); x = px - (px - x) * nz / z; y = py - (py - y) * nz / z; z = nz; limits() }
  const accio = a => a === 'x' ? visor.close() : a === '0' ? (z = 1, limits()) : zoom(z * (a === '1' ? 1.5 : 1 / 1.5))
  visor.addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (b) accio(b.dataset.z) })
  marc.addEventListener('wheel', e => { e.preventDefault(); const r = marc.getBoundingClientRect(); zoom(z * Math.exp(-e.deltaY * .0016), e.clientX - r.left, e.clientY - r.top) }, { passive: false })
  marc.addEventListener('dblclick', e => { const r = marc.getBoundingClientRect(); zoom(z < 4 ? z * 2 : 1, e.clientX - r.left, e.clientY - r.top) })
  const dits = new Map()
  marc.addEventListener('pointerdown', e => { marc.setPointerCapture(e.pointerId); dits.set(e.pointerId, e) })
  marc.addEventListener('pointermove', e => {
    const a = dits.get(e.pointerId); if (!a) return
    const r = marc.getBoundingClientRect(), altre = [...dits.values()].find(p => p.pointerId !== e.pointerId)
    if (altre) { const d0 = Math.hypot(a.clientX - altre.clientX, a.clientY - altre.clientY), d1 = Math.hypot(e.clientX - altre.clientX, e.clientY - altre.clientY); if (d0) zoom(z * d1 / d0, (e.clientX + altre.clientX) / 2 - r.left, (e.clientY + altre.clientY) / 2 - r.top) } else { x += e.clientX - a.clientX; y += e.clientY - a.clientY; limits() }
    dits.set(e.pointerId, e)
  })
  for (const t of ['pointerup', 'pointercancel']) marc.addEventListener(t, e => dits.delete(e.pointerId))
  marc.addEventListener('keydown', e => { const m = { ArrowLeft: [70, 0], ArrowRight: [-70, 0], ArrowUp: [0, 70], ArrowDown: [0, -70] }[e.key]; if (m) { x += m[0]; y += m[1]; limits(); e.preventDefault() } else if (e.key === '+' || e.key === '=') accio('1'); else if (e.key === '-') accio('-1'); else if (e.key === '0') accio('0') })
  img.addEventListener('load', () => { z = 1; limits() })
  addEventListener('resize', () => visor.open && limits())

  app.addEventListener('click', e => {
    const q = e.target.closest('.preguntes button')
    if (q) { const o = q.getAttribute('aria-expanded') !== 'true'; q.setAttribute('aria-expanded', o); document.getElementById(q.getAttribute('aria-controls')).hidden = !o }
    const a = e.target.closest('.amplia')
    if (a) { const m = actual.imatges[a.dataset.img]; img.src = m.src; img.alt = m.alt; document.getElementById('v-peu').textContent = m.peu; visor.showModal(); z = 1; limits(); marc.focus(); visor.addEventListener('close', () => a.focus(), { once: true }) }
    if (e.target.id === 'reinicia') confirma.showModal()
  })
  confirma.addEventListener('click', e => { const v = e.target.value; if (v === 'si') { vistos.clear(); desa(); confirma.close(); pinta() } else if (v === 'no' || e.target === confirma) confirma.close() })
  addEventListener('hashchange', pinta)
  pinta()
})()
