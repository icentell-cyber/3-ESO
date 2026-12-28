// Expedients (les dades són a casos.js)
document.getElementById('ciutats').innerHTML = CIUTATS.map(c => `
<section class="ciutat ${c.id}" aria-labelledby="c-${c.id}">
  <header class="cap-ciutat"><img src="${c.gravat}" alt="${c.altGravat}" width="900" height="375" loading="lazy"><h3 id="c-${c.id}">${c.nom}</h3><p>${c.govern}</p></header>
  <ul>${c.casos.map(k => {
    const dins = `<span class="lateral" aria-hidden="true">${c.nom}</span><span class="cartro">
      <span class="foto"><img src="${k.foto}" alt="${k.alt}" width="640" height="480" loading="lazy"><i></i><i></i><i></i><i></i></span>
      <img class="clip" src="imatges/clip.svg" alt=""><span class="segell" aria-hidden="true">Confidencial</span>
      <span class="num">EXP. ${k.num}</span><span class="titol">${k.titol}</span></span>`
    return '<li>' + (k.disponible
      ? `<a class="expedient" href="${k.pagina}">${dins}</a>`
      : `<button class="expedient" type="button" data-obre="custodia" data-cas="EXP. ${k.num} — ${k.titol}">${dins}</button>`) + '</li>'
  }).join('')}</ul>
</section>`).join('')

// Finestres: s'obren amb data-obre="id" i es tanquen amb la creu, clicant fora o amb Esc
document.addEventListener('click', e => {
  const obre = e.target.closest('[data-obre]')
  if (obre) {
    const d = document.getElementById(obre.dataset.obre)
    if (obre.dataset.cas) document.getElementById('cas-triat').textContent = obre.dataset.cas
    d.showModal()
    const full = d.querySelector('.full'); full.scrollTop = 0
    document.documentElement.classList.add('finestra-oberta')
    d.addEventListener('close', () => { document.documentElement.classList.remove('finestra-oberta'); obre.focus({ preventScroll: true }) }, { once: true })
    return
  }
  const tanca = e.target.closest('[data-tanca]')
  if (tanca) tanca.closest('dialog').close()
})
document.querySelectorAll('dialog').forEach(d => {
  let fora = false
  d.addEventListener('pointerdown', e => { fora = e.target === d })
  d.addEventListener('click', e => { if (fora && e.target === d) d.close() })
})

// Llista de comprovació de la llibreta: les marques es guarden només en aquest navegador
const CLAU = 'crims-renaixement-llibreta'
const caselles = [...document.querySelectorAll('#llista input')]
const recompte = document.getElementById('recompte')
const pinta = () => { recompte.textContent = caselles.filter(c => c.checked).length + ' de ' + caselles.length }
try { const g = JSON.parse(localStorage.getItem(CLAU)) || []; caselles.forEach((c, i) => { c.checked = !!g[i] }) } catch {}
const desa = () => { pinta(); try { localStorage.setItem(CLAU, JSON.stringify(caselles.map(c => c.checked))) } catch {} }
caselles.forEach(c => c.addEventListener('change', desa))
document.getElementById('esborra').addEventListener('click', () => { caselles.forEach(c => { c.checked = false }); desa() })
pinta()
