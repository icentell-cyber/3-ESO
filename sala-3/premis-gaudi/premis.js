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

if ($('.festival')) {
  const pes = EDICIO.jurat, llorer = '<svg class="llorer" viewBox="0 0 400 300" role="img" aria-label="Selecció oficial"><use href="#ll"/><g fill="currentColor" text-anchor="middle" font-family="Limelight"><text x="200" y="128" font-size="31">SELECCIÓ</text><text x="200" y="168" font-size="31">OFICIAL</text><text x="200" y="200" font-size="17">Premis Gaudí</text></g></svg>'
  /* Selecció oficial */
  const fr = EDICIO.produccions
  $('#films').innerHTML = fr.length ? '<div class="films">' + fr.map(f => '<article class="film ombra"><div class="tk">' + (f.cartell ? '<img src="' + net(f.cartell) + '" alt="Cartell de ' + net(f.titol) + '" loading="lazy">' : '') + '<div>' + llorer + '<h3>' + net(f.titol) + '</h3><p>' + net(f.productora) + ' · ' + net(f.genere) + '</p><p>' + net(f.sinopsi) + '</p>' + (f.video ? '<p><a class="boto" href="' + net(f.video) + '" target="_blank" rel="noopener">Mira el tràiler</a></p>' : '') + '</div></div></article>').join('') + '</div>'
    : '<div class="espera ombra"><div class="tk">' + llorer + '<p class="entrada">Aquest lloc espera les vostres pel·lícules. Cada una hi tindrà el títol, la productora, el gènere i la sinopsi.</p><p class="entrada">Si voleu, podeu fer-ne el cartell: és voluntari. Els vídeos només es publicaran amb autorització.</p></div></div>'
  /* Categories: cada grup de premis té la seva pantalla */
  const grups = Object.entries(EDICIO.categories), to = ['', 'groc', 'verd']
  $('#categories').innerHTML = '<ul class="portes ombra">' + grups.map(([n, c], i) => '<li><a class="tk ' + (i ? '' : 'groc') + '" href="#premis-' + (i + 1) + '"><span>' + net(n) + '<small>' + (c.length === 1 ? net(c[0]) : c.length + ' premis') + '</small></span></a></li>').join('') + '<li><a class="tk verd" href="#diploma"><span>El diploma<small>Com és</small></span></a></li></ul>'
  $('#grups-premis').outerHTML = grups.map(([n, c], i) => '<section class="pantalla fons-corall" id="premis-' + (i + 1) + '" data-pare="guardons" hidden><div class="ample"><h2 tabindex="-1">' + net(n) + '</h2><ul class="tira ombra' + (c.length === 1 ? ' sola' : '') + '">' + c.map((x, k) => '<li class="tk ' + to[(k + (k / 3 | 0)) % 3] + '">' + net(x) + '</li>').join('') + '</ul></div></section>').join('')
  /* Jurat */
  $('#balanca').innerHTML = '<div class="tk groc" style="flex:' + pes.alumnat + '"><b>' + pes.alumnat + '%</b>Alumnat</div><div class="tk corall" style="flex:' + pes.professorat + '"><b>' + pes.professorat + '%</b>Professorat</div>'
  $('#estat-vots').innerHTML = EDICIO.connexio ? '<p><strong>Sala de votacions.</strong> Cal un codi personal.</p><a class="boto" href="votacions.html">Entra a votar</a>'
    : '<p><strong>Votacions en línia: pendents de configurar.</strong> S’obriran després del visionament.</p><span class="boto" role="link" aria-disabled="true">Encara no es pot votar</span>'
  /* Palmarès */
  $('#arxiu').innerHTML = !PALMARES.length ? '<article style="display:block"><p class="entrada">Encara no hi ha cap guardó. Aquí quedaran les pel·lícules premiades de cada edició.</p></article>' : PALMARES.map(p => '<article><div><p class="any" style="font-size:44px">' + net(p.edicio) + '</p></div>' + (p.guardons.length ? '<table><thead><tr><th>Categoria</th><th>Pel·lícula</th><th>Productora</th><th><span class="ocult">Distintiu</span></th></tr></thead><tbody>' + p.guardons.map(g => '<tr><td>' + net(g.categoria) + '</td><td>' + net(g.titol) + '</td><td>' + net(g.productora) + '</td><td>' + (g.distintiu ? '<img src="' + net(g.distintiu) + '" alt="Distintiu del premi">' : '') + '</td></tr>').join('') + '</tbody></table>' : '<p class="entrada">' + 'Els guardons es coneixeran el dia de la gala.</p>') + '</article>').join('')

  /* Pantalles: només se'n veu una */
  const pantalles = $$('main > section'), torna = $('#torna'); let origen = {}, ara = ''
  const mostra = () => {
    let id = location.hash.slice(1); if (!pantalles.some(p => p.id === id)) id = !marques.intro && !Object.values(marques).some(Boolean) ? 'intro-1' : 'passos'
    const p = $('#' + id)
    // una pantalla d'ajuda torna al pas des d'on s'ha obert
    if (ara && ara !== id && p.dataset.pare && !p.dataset.pas && !p.dataset.intro && (/^pas-/.test(ara) || ara === 'prova')) origen[id] = ara
    else if (ara === 'consulta') delete origen[id]
    pantalles.forEach(x => x.hidden = x !== p); const abans = ara; ara = id
    if (p.dataset.intro === '4') { marques.intro = true; desa(); pinta() }
    const dalt = id === 'passos' || !!p.dataset.intro, pare = origen[id] || p.dataset.pare
    torna.href = dalt ? '../#cultures-precolombines' : '#' + pare
    const nomPare = dalt ? '' : pare === 'consulta' ? 'Consulta' : /^pas-/.test(pare) ? 'Torna al pas ' + pare.slice(4) : pare === 'prova' ? 'Torna a les preguntes' : pare === 'passos' ? 'Els nou passos' : $('h2', $('#' + pare))?.textContent
    torna.textContent = '← ' + (dalt ? 'Torna a la sala 3' : nomPare)
    $('.retorn', p)?.remove()   // a les pantalles d'ajuda, un botó ben visible per tornar al pas
    if (id !== 'fitxa' && !p.dataset.pas && /^(pas-|prova)/.test(pare)) $('.ample', p).insertAdjacentHTML('beforeend', '<nav class="anar retorn"><a class="boto llest" href="#' + pare + '">← ' + nomPare + '</a></nav>')
    $('#v-passos').hidden = id === 'passos' || !!p.dataset.intro || pare === 'passos'; $('#v-consulta').hidden = id === 'consulta' || !!p.dataset.intro || pare === 'consulta'
    document.title = $('h2', p).textContent + ' · ' + 'Premis Gaudí IE Coma Ruga'
    scrollTo(0, 0); if (abans) $('h2', p).focus({ preventScroll: true })
  }
  addEventListener('hashchange', mostra)

  /* Passos: les caselles es recorden en aquest navegador (només si estan marcades o no) */
  const CLAU = 'premis-gaudi-passos', passos = $$('[data-pas]'); let marques = {}
  try { marques = JSON.parse(localStorage.getItem(CLAU)) || {} } catch {}
  const fet = n => { const c = $$('input[type=checkbox]', $('#pas-' + n)); return c.every(x => x.checked) }
  const desa = () => { try { localStorage.setItem(CLAU, JSON.stringify(marques)) } catch {} }
  const pinta = () => {
    const f = passos.map((_, i) => fet(i + 1)), seg = f.indexOf(false) + 1
    $$('[data-fet]').forEach(a => { a.classList.toggle('fet', f[a.dataset.fet - 1]); a.classList.toggle('ara', +a.dataset.fet === seg) })
    passos.forEach((p, i) => { $('.segell', p).hidden = !f[i]; $('.anar .boto:last-child', p).classList.toggle('llest', f[i]) })
    const n = f.filter(Boolean).length, b = $('#seguent')
    b.href = '#pas-' + (seg || f.length); b.textContent = !seg ? 'Aneu a la gala →' : n || seg > 1 ? 'Continueu pel pas ' + seg + ' →' : 'Comenceu pel pas 1 →'
    $('#on-sou').textContent = !seg ? 'Heu acabat tots els passos!' : n ? 'Teniu ' + n + (n === 1 ? ' pas fet' : ' passos fets') + ' de ' + f.length + '.' : 'Aneu per ordre. Quan acabeu un pas, passeu al següent.'
  }
  passos.forEach((p, i) => $$('input[type=checkbox]', p).forEach((c, k) => {
    c.checked = !!marques[i + 1 + '.' + k]
    c.onchange = () => { marques[i + 1 + '.' + k] = c.checked; desa(); pinta() }
  }))
  pinta(); mostra()

  /* Comprovació del pas 1: una pregunta cada vegada */
  const PREG = [
    ['Quant ha de durar el tràiler?', ['1 minut', 'Entre 3 i 5 minuts', '10 minuts'], 1, 'Mireu el tiquet «Un tràiler».'],
    ['De què ha d’anar?', ['Del que vulguem', 'D’un tema de la Sala III', 'De l’edat mitjana'], 1, 'Mireu el tiquet «Un tema».'],
    ['Podem inventar-nos personatges?', ['Sí, però el context històric ha de ser correcte', 'Sí, i també podem inventar fets i dir que són reals', 'No, està prohibit'], 0, 'Mireu el tiquet «Història de debò».'],
    ['Què hi ha d’haver al final del vídeo?', ['Res', 'Un resum de la pel·lícula', 'Els crèdits: noms, fonts i ús de la IA'], 2, 'Mireu el tiquet «Crèdits finals».'],
    ['On lliurem el tràiler?', ['Al Classroom', 'A les xarxes socials', 'En un paper'], 0, 'Mireu el tiquet «Lliurament».']]
  const caixa = $('#preguntes')
  const pregunta = i => {
    if (i === PREG.length) { caixa.innerHTML = '<p class="gros">Molt bé! Ja sabeu què heu de fer.</p><p>Torneu al pas 1 i marqueu les caselles.</p>'; return }
    const [q, o, ok, pista] = PREG[i]
    caixa.innerHTML = '<p class="on">Pregunta ' + (i + 1) + ' de ' + PREG.length + '</p><h3 class="gros" tabindex="-1">' + q + '</h3><div class="opcions">' + o.map(x => '<button type="button">' + x + '</button>').join('') + '</div><p class="resposta"></p>'
    const r = $('.resposta', caixa), bs = $$('.opcions button', caixa)
    bs.forEach((b, k) => b.onclick = () => {
      if (k !== ok) { b.classList.add('mal'); b.disabled = true; r.innerHTML = '<strong>No és aquesta.</strong> Torneu-ho a provar. Pista: ' + pista + ' <a href="#essencial">Obriu l’essencial</a>'; return }
      b.classList.add('be'); bs.forEach(x => x.disabled = true); r.innerHTML = '<strong>Correcte!</strong> <button type="button" class="boto">' + (i + 1 < PREG.length ? 'Pregunta següent →' : 'Acabeu →') + '</button>'
      const s = $('button', r); s.onclick = () => { pregunta(i + 1); $('.gros', caixa).focus() }; s.focus()
    })
  }
  pregunta(0)

  /* Fitxa d'inscripció: cinc fulls, d'un en un */
  const f = $('form'), con = !!EDICIO.connexio, ms = $('#missatge'), ints = $('#integrants'), fulls = $$('.full', f); let brut = false, full = 0
  $('#camp-grup').insertAdjacentHTML('beforeend', EDICIO.grups.length ? '<select name="grup" required><option value="">Trieu el grup</option>' + EDICIO.grups.map(g => '<option>' + net(g) + '</option>').join('') + '</select>' : '<input name="grup" maxlength="20" required autocomplete="off">')
  $('#avis').innerHTML = con ? 'Ompliu els cinc fulls. A l’últim, envieu la fitxa a la professora.' : 'Ompliu els cinc fulls. A l’últim, <strong>deseu la fitxa en PDF i lliureu-la al Classroom</strong>: no s’envia sola. No tanqueu la pàgina abans.'
  $('#envia').hidden = $('#camp-clau').hidden = !con; if (con) $('#pdf').classList.add('segon')
  const afegeix = () => {
    const n = ints.children.length + 1; if (n > 12) return
    ints.insertAdjacentHTML('beforeend', '<div class="integrant"><input name="nom" maxlength="80" autocomplete="off" placeholder="Nom i cognoms" aria-label="Nom i cognoms, integrant ' + n + '"><input name="feina" maxlength="120" autocomplete="off" placeholder="De què s’encarrega" aria-label="De què s’encarrega, integrant ' + n + '"><button type="button" aria-label="Treu l’integrant ' + n + '">×</button></div>')
  }
  afegeix(); afegeix(); afegeix()
  $('#mes').onclick = () => { afegeix(); $$('input[name=nom]', ints).at(-1).focus() }
  ints.onclick = e => { if (e.target.tagName === 'BUTTON' && ints.children.length > 1) e.target.parentNode.remove() }
  f.oninput = () => { brut = true; ms.textContent = '' }
  addEventListener('beforeunload', e => { if (brut) e.preventDefault() })
  const recull = () => {
    const v = Object.fromEntries(['grup', 'productora', 'titol', 'genere', 'tema', 'sinopsi', 'clau'].map(k => [k, f.elements[k].value.trim()]))
    v.integrants = $$('.integrant').map(d => $$('input', d).map(i => i.value.trim())).filter(x => x[0]); return v
  }
  const dades = v => [['Grup classe', v.grup], ['Productora', v.productora], ['Integrants i responsabilitats', v.integrants.map(i => i[0] + (i[1] ? ': ' + i[1] : '')).join('\n')], ['Tema històric', v.tema], ['Títol provisional', v.titol], ['Gènere', v.genere], ['Sinopsi', v.sinopsi]]
  const llista = v => dades(v).map(([t, x]) => '<dt>' + t + '</dt><dd>' + net(x) + '</dd>').join('')
  const falta = () => {
    const b = $$('[required]', fulls[full]).find(e => !e.value.trim())
    if (b) { ms.className = 'error'; ms.textContent = 'Encara falta: ' + b.closest('label').firstChild.textContent.trim().toLowerCase() + '.'; b.focus(); return true }
    if (full === 1) {
      const d = $$('.integrant'), n = d.map(x => $$('input', x))
      if (!n.some(x => x[0].value.trim())) { ms.textContent = 'Escriviu els noms de l’equip.'; n[0][0].focus(); return true }
      const s = n.find(x => x[0].value.trim() && !x[1].value.trim()); if (s) { ms.textContent = 'Encara falta: de què s’encarrega ' + s[0].value.trim() + '.'; s[1].focus(); return true }
    }
  }
  const vesFull = n => {
    full = n; ms.textContent = ''; fulls.forEach((x, i) => x.hidden = i !== n); const ult = n === fulls.length - 1
    $('#full-num').textContent = 'Full ' + (n + 1) + ' de ' + fulls.length
    $('#avis').hidden = n && !ult; if (ult) $('#avis').innerHTML = con ? 'Comproveu les dades i envieu la fitxa.' : 'Comproveu les dades. Després, <strong>deseu el PDF i lliureu-lo al Classroom</strong>.'; $('#enrere').style.visibility = n ? '' : 'hidden'; $('#endavant').hidden = ult; $('#finals').hidden = !ult
    if (ult) $('#resum').innerHTML = llista(recull())
  }
  vesFull(0)
  $('#endavant').onclick = () => { if (falta()) return; vesFull(full + 1); $('input,select,textarea', fulls[full])?.focus(); scrollTo(0, 0) }
  $('#enrere').onclick = () => { vesFull(full - 1); scrollTo(0, 0) }
  $('#pdf').onclick = () => {
    const v = recull()
    $('#full').innerHTML = '<div class="c"><h1>Premis Gaudí · IE Coma Ruga</h1><p>Certamen de Cinema Històric</p><p><strong>Fitxa d’inscripció</strong></p></div><dl>' + llista(v) + '</dl><p class="peu">El títol, el gènere i la sinopsi són provisionals.</p>'
    const t = document.title; document.title = 'Inscripcio ' + v.productora.replace(/[^\p{L}\p{N} _-]/gu, ''); document.body.classList.add('fitxa')
    addEventListener('afterprint', () => { document.body.classList.remove('fitxa'); document.title = t; ms.className = ''; ms.textContent = 'Ja teniu el PDF? Ara lliureu-lo al Classroom.' }, { once: true }); print()
  }
  f.onsubmit = async e => {
    e.preventDefault(); if (full < fulls.length - 1) return $('#endavant').click(); if (!con) return
    const v = recull(), b = $('#envia'); if (!v.clau) { ms.textContent = 'Falta la clau del certamen.'; return f.elements.clau.focus() }
    b.disabled = true; ms.className = ''; ms.textContent = 'S’està enviant…'
    try { await crida({ accio: 'inscripcio', ...v }); brut = false; ms.textContent = 'Inscripció rebuda. Bon rodatge!' }
    catch (x) { ms.className = 'error'; ms.textContent = falla(x); b.disabled = false }
  }
}
