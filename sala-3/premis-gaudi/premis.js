'use strict'
const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)]
const net = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

/* Dades de l'edició */
const D = { roma: '', nivell: EDICIO.nivell, lliurament: 'abans del visionament', max: EDICIO.maxGuardons === 1 ? 'un guardó' : EDICIO.maxGuardons + ' guardons' }
$$('[data-ed]').forEach(e => e.textContent = D[e.dataset.ed])

/* Connexió amb el full de recollida. Només funciona si edicio.js en té l'adreça */
async function crida(dades) {
  const r = await fetch(EDICIO.connexio, { method: 'POST', body: JSON.stringify(dades) })   // text/plain: Apps Script no accepta altres capçaleres
  const j = await r.json(); if (!j.ok) throw Object.assign(new Error(j.error || 'Error'), { clar: true }); return j
}
const falla = e => e.clar ? e.message : 'No s’ha pogut connectar. Comproveu la connexió i torneu-ho a provar.'

if ($('#menu')) {
  const pes = EDICIO.jurat, llorer = '<svg class="llorer" viewBox="0 0 400 300" role="img" aria-label="Selecció oficial"><use href="#ll"/><g fill="currentColor" text-anchor="middle" font-family="Alfa"><text x="200" y="128" font-size="31">SELECCIÓ</text><text x="200" y="168" font-size="31">OFICIAL</text><text x="200" y="200" font-size="17">Premis Gaudí</text></g></svg>'
  /* Selecció oficial */
  const fr = EDICIO.produccions
  $('#films').innerHTML = fr.length ? '<div class="films">' + fr.map(f => '<article class="film ombra"><div class="tk">' + (f.cartell ? '<img src="' + net(f.cartell) + '" alt="Cartell de ' + net(f.titol) + '" loading="lazy">' : '') + '<div>' + llorer + '<h3>' + net(f.titol) + '</h3><p>' + net(f.productora) + ' · ' + net(f.genere) + '</p><p>' + net(f.sinopsi) + '</p>' + (f.video ? '<p><a class="boto" href="' + net(f.video) + '" target="_blank" rel="noopener">Mira el tràiler</a></p>' : '') + '</div></div></article>').join('') + '</div>'
    : '<div class="espera ombra"><div class="tk">' + llorer + '<p class="entrada">Aquest lloc espera les vostres pel·lícules. Cada una hi tindrà el títol, la productora, el gènere i la sinopsi.</p><p class="entrada">Si voleu, podeu fer-ne el cartell: és voluntari. Els vídeos només es publicaran amb autorització.</p></div></div>'
  /* Categories */
  const [primer, ...resta] = Object.entries(EDICIO.categories), to = ['', 'groc', 'verd']
  $('#categories').innerHTML = '<div class="gran ombra">' + primer[1].map(x => '<div class="tk groc"><strong>' + net(x) + '</strong></div>').join('') + '</div><div class="cartellera">' + resta.map(([n, c]) => '<h3>' + net(n) + '</h3><ul class="tira">' + c.map((x, i) => '<li class="tk ' + to[(i + (i / 3 | 0)) % 3] + '">' + net(x) + '</li>').join('') + '</ul>').join('') + '</div>'
  /* Jurat */
  $('#balanca').innerHTML = '<div class="tk groc" style="flex:' + pes.alumnat + '"><b>' + pes.alumnat + '%</b>Alumnat</div><div class="tk corall" style="flex:' + pes.professorat + '"><b>' + pes.professorat + '%</b>Professorat</div>'
  $('#estat-vots').innerHTML = EDICIO.connexio ? '<p><strong>Sala de votacions.</strong> S’obre quan s’han vist tots els tràilers. Cal un codi personal.</p><a class="boto" href="votacions.html">Entra a votar</a>'
    : '<p><strong>Votacions en línia: pendents de configurar.</strong> S’obriran després del visionament.</p><span class="boto" role="link" aria-disabled="true">Encara no es pot votar</span>'
  /* Palmarès */
  $('#arxiu').innerHTML = !PALMARES.length ? '<article style="display:block"><p class="entrada">Encara no hi ha cap guardó. Aquí quedaran les pel·lícules premiades de cada edició.</p></article>' : PALMARES.map(p => '<article><div><p class="any" style="font-size:44px">' + net(p.edicio) + '</p></div>' + (p.guardons.length ? '<table><thead><tr><th>Categoria</th><th>Pel·lícula</th><th>Productora</th><th><span class="ocult">Distintiu</span></th></tr></thead><tbody>' + p.guardons.map(g => '<tr><td>' + net(g.categoria) + '</td><td>' + net(g.titol) + '</td><td>' + net(g.productora) + '</td><td>' + (g.distintiu ? '<img src="' + net(g.distintiu) + '" alt="Distintiu del premi">' : '') + '</td></tr>').join('') + '</tbody></table>' : '<p class="entrada">' + 'Els guardons es coneixeran el dia de la gala.</p>') + '</article>').join('')

  /* Bases */
  const det = $$('.bases details'), ob = $('.bases .obrir')
  ob.onclick = () => { const o = ob.getAttribute('aria-expanded') !== 'true'; det.forEach(d => d.open = o); ob.setAttribute('aria-expanded', o); ob.textContent = o ? 'Tanca tots els articles' : 'Obre tots els articles' }

  /* Menú: marca la secció que s'està llegint */
  const enll = $$('#menu a'), ul = $('#menu ul')
  const ull = new IntersectionObserver(v => v.forEach(x => {
    if (!x.isIntersecting) return
    enll.forEach(a => { const s = a.hash === '#' + x.target.id; s ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); if (s) ul.scrollTo({ left: a.offsetLeft - ul.clientWidth / 2 + a.offsetWidth / 2 }) })
  }), { rootMargin: '-30% 0px -65%' })
  enll.forEach(a => ull.observe($(a.hash)))

  /* Fitxa d'inscripció */
  const f = $('form'), con = !!EDICIO.connexio, ms = $('#missatge'), ints = $('#integrants'); let brut = false
  $('#camp-grup').insertAdjacentHTML('beforeend', EDICIO.grups.length ? '<select name="grup" required><option value="">Trieu el grup</option>' + EDICIO.grups.map(g => '<option>' + net(g) + '</option>').join('') + '</select>' : '<input name="grup" maxlength="20" required autocomplete="off">')
  $('#avis').innerHTML = con ? 'Quan l’envieu, la fitxa arribarà a la vostra professora. Aquesta pàgina no guarda les dades.' : '<strong>Aquesta fitxa no s’envia sola.</strong> Ompliu-la, deseu-la en PDF i lliureu-la al Classroom. Si tanqueu la pàgina abans, s’esborra.'
  $('#envia').hidden = $('#camp-clau').hidden = !con; if (con) $('#pdf').classList.add('segon')
  const afegeix = () => {
    const n = ints.children.length + 1; if (n > 12) return
    ints.insertAdjacentHTML('beforeend', '<div class="integrant"><input name="nom" maxlength="80" autocomplete="off" placeholder="Nom i cognoms" aria-label="Nom i cognoms, integrant ' + n + '"><input name="feina" maxlength="120" autocomplete="off" placeholder="Responsabilitat" aria-label="Responsabilitat, integrant ' + n + '"><button type="button" aria-label="Treu l’integrant ' + n + '">×</button></div>')
  }
  afegeix(); afegeix(); afegeix()
  $('#mes').onclick = () => { afegeix(); $$('input[name=nom]', ints).at(-1).focus() }
  ints.onclick = e => { if (e.target.tagName === 'BUTTON' && ints.children.length > 1) e.target.parentNode.remove() }
  f.oninput = () => brut = true
  addEventListener('beforeunload', e => { if (brut) e.preventDefault() })
  const recull = () => {
    const v = Object.fromEntries(['grup', 'productora', 'titol', 'genere', 'tema', 'sinopsi', 'clau'].map(k => [k, f.elements[k].value.trim()]))
    v.integrants = $$('.integrant').map(d => $$('input', d).map(i => i.value.trim())).filter(x => x[0]); return v
  }
  const complet = v => {
    const buit = $$('[required]', f).find(e => !e.value.trim()); ms.className = 'error'
    if (buit) { ms.textContent = 'Falta omplir un camp: ' + buit.closest('label').firstChild.textContent.trim().toLowerCase() + '.'; buit.focus(); return }
    if (!v.integrants.length) { ms.textContent = 'Falten els noms dels integrants.'; $('input[name=nom]', ints).focus(); return }
    if (con && document.activeElement?.id === 'envia' && !v.clau) { ms.textContent = 'Falta la clau del certamen.'; f.elements.clau.focus(); return }
    ms.className = ''; ms.textContent = ''; return true
  }
  $('#pdf').onclick = () => {
    const v = recull(); if (!complet(v)) return
    const c = (t, x) => '<dt>' + t + '</dt><dd>' + net(x) + '</dd>'
    $('#full').innerHTML = '<div class="c"><h1>Premis Gaudí · IE Coma Ruga</h1><p>Certamen de Cinema Històric</p><p><strong>Fitxa d’inscripció</strong></p></div><dl>' + c('Grup classe', v.grup) + c('Productora', v.productora) + c('Integrants i responsabilitats', v.integrants.map(i => i[0] + (i[1] ? ': ' + i[1] : '')).join('\n')) + c('Títol provisional', v.titol) + c('Gènere', v.genere) + c('Tema històric', v.tema) + c('Sinopsi', v.sinopsi) + '</dl><p class="peu">El títol, el gènere i la sinopsi són provisionals.</p>'
    const t = document.title; document.title = 'Inscripcio ' + v.productora.replace(/[^\p{L}\p{N} _-]/gu, ''); document.body.classList.add('fitxa')
    addEventListener('afterprint', () => { document.body.classList.remove('fitxa'); document.title = t }, { once: true }); print()
  }
  f.onsubmit = async e => {
    e.preventDefault(); if (!con) return
    const v = recull(), b = $('#envia'); b.focus(); if (!complet(v)) return
    b.disabled = true; ms.textContent = 'S’està enviant…'
    try { await crida({ accio: 'inscripcio', ...v }); brut = false; ms.textContent = 'Inscripció rebuda. Bon rodatge!' }
    catch (x) { ms.className = 'error'; ms.textContent = falla(x); b.disabled = false }
  }
}
