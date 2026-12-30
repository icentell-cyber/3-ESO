'use strict'
/* La sala de votacions. Els vots van al full de recollida: aquí no es desa ni es mostra cap resultat */
const urna = $('#urna'); let codi = '', obert = null
const tancada = t => urna.innerHTML = '<h3>La sala és tancada</h3><p style="margin-top:12px">' + t + '</p>'
const porta = (err = '') => {
  urna.innerHTML = '<form><h3>Entra amb el teu codi</h3><p style="margin:10px 0 18px">El codi és personal i només es pot fer servir una vegada.</p><label>Codi<input name="codi" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" style="max-width:260px;display:block;text-transform:uppercase"></label><div class="accions"><button class="boto">Entra</button><p class="error" role="alert">' + net(err) + '</p></div></form>'
  $('form', urna).onsubmit = async e => {
    e.preventDefault(); codi = e.target.codi.value.trim().toUpperCase(); if (!codi) return
    $('button', urna).disabled = true
    try { obert = await crida({ accio: 'entra', codi }); papereta() } catch (x) { porta(falla(x)) }
  }
}
const papereta = () => {
  const { categories: C, produccions: P } = obert
  if (!P.length || !C.length) return tancada('Encara no hi ha produccions per votar.')
  urna.innerHTML = '<form><h3>La teva papereta</h3><p style="margin:10px 0 18px">Tria una pel·lícula per a cada categoria. En pots deixar en blanc. ' + (obert.tipus === 'alumnat' ? 'La del teu equip no hi surt.' : 'El Premi del públic només el vota l’alumnat.') + '</p>' + C.map((c, i) => '<label style="margin-top:18px">' + net(c) + '<select name="c' + i + '"><option value="">En blanc</option>' + P.map(p => '<option value="' + net(p.id) + '">' + net(p.titol) + ' · ' + net(p.productora) + '</option>').join('') + '</select></label>').join('') + '<div class="accions"><button class="boto">Diposita el vot</button><p class="error" role="alert"></p></div></form>'
  $('form', urna).onsubmit = async e => {
    e.preventDefault(); const vots = {}, er = $('.error', urna); C.forEach((c, i) => { const v = e.target['c' + i].value; if (v) vots[c] = v })
    if (!Object.keys(vots).length) return er.textContent = 'Has de triar almenys una pel·lícula.'
    if (!confirm('Un cop dipositat, el vot no es pot canviar. El vols dipositar?')) return
    const b = $('button', urna); b.disabled = true
    try { await crida({ accio: 'vota', codi, vots }); urna.innerHTML = '<h3>Vot dipositat</h3><p style="margin-top:12px">Gràcies. Els guanyadors es coneixeran a la gala.</p>' }
    catch (x) { er.textContent = falla(x); b.disabled = false }
  }
}
EDICIO.connexio ? porta() : tancada('Les votacions en línia estan pendents de configurar. S’obriran després del visionament de tots els tràilers.')
