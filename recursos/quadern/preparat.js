/* PREPARA'T PER A LA PROVA · motor comú a totes les sales. Cada sala té la seva guia a sala-X/taller/preparat/guia.js
   #preparat                     portada
   #preparat/guia/H              què entra a l'examen (un bloc)
   #preparat/agenda              com m'organitzo
   #preparat/tecniques/resum     com s'estudia Història
   #preparat/repas/H             ja m'ho sé? (un bloc)   ·   #preparat/nota   vols millorar la nota?
   Tot es desa només en aquest navegador (taller:sala-N:preparat). No es demana cap nom ni s'envia res.
   Els pesos i els recursos de cada contingut són els de prova/configuracio.js: no es repeteixen aquí. */
(() => {
'use strict'
const Q = window.Quadern, AP = window.Apartats, { esc, slug, NOVA, presentacio } = AP
let CONF = window.Examen && window.Examen.conf, G = null
window.Examen = window.Examen || { sala: x => CONF = x }
Q.preparat = g => G = g
const llegeix = k => { try { return JSON.parse(localStorage.getItem(k)) || {} } catch { return {} } }
const dibuix = (S, n, c = '') => `<img class="dib-p ${c}" src="${(S.tintaComuna || S.tinta) + n}.webp" alt="" hidden onload="this.hidden=false" onerror="this.remove()">`

/* ---------- Tècniques: el text comú. Els exemples són a la guia de cada sala ---------- */
const TEC = [
 { id: 'subratllar', n: 'Subratllar', t: 'Com se subratlla?', per: 'Per trobar de pressa les idees importants quan repassis.', quan: 'La segona vegada que llegeixes un text, no la primera.', com: ['Llegeix el paràgraf sencer sense tocar res.', 'Pregunta’t de què parla i què en diu.', 'Marca només paraules clau: noms, dates, causes.', 'Llegeix només el que has marcat. S’entén?'], c: 'Si ho subratlles tot, no estàs seleccionant res. Estàs pintant el llibre.' },
 { id: 'resum', n: 'Resumir', t: 'Com es fa un resum?', per: 'Per comprovar que has entès un text i tenir-lo en poques línies.', quan: 'Quan ja has llegit i subratllat la presentació.', com: ['Tapa el text i digues-ne la idea principal.', 'Treu exemples, repeticions i detalls.', 'Escriu-ho amb frases teves.', 'Comprova que no hi falti cap causa important.'], c: 'Si el teu resum és tan llarg com el text, encara no és un resum.' },
 { id: 'esquema', n: 'Fer un esquema', t: 'Com es fa un esquema?', per: 'Per veure d’un cop d’ull com es relacionen les idees.', quan: 'Quan un tema té causes, fets i conseqüències.', com: ['Escriu el tema a dalt, en majúscules.', 'Fes-ne sortir tres o quatre branques.', 'A cada branca, només paraules clau.', 'Afegeix fletxes si una cosa en provoca una altra.'], c: 'Un esquema no té frases llargues. Si n’hi ha, és un resum amb fletxes.' },
 { id: 'taula', n: 'Fer una taula', t: 'Com es fa una taula comparativa?', per: 'Per no barrejar dues coses que s’assemblen.', quan: 'Quan a l’examen et poden dir «compara».', com: ['Tria què compares: una columna per a cada cosa.', 'Busca criteris que serveixin per a totes: qui, on, quan, com.', 'Omple totes les caselles amb poques paraules.', 'A sota, escriu una semblança i una diferència.'], c: 'Els criteris han de ser els mateixos per a tothom. Si no, no compares: descrius.' },
 { id: 'dates', n: 'Aprendre dates', t: 'Com s’estudien les dates?', per: 'Per saber què va abans, què va després i per què.', quan: 'Quan ja entens el tema. Les dates soles s’obliden.', com: ['Tria poques dates: les que ho canvien tot.', 'Posa-les en una línia del temps.', 'Entre dues dates, escriu què les connecta.', 'Explica la línia en veu alta, com una història.'], c: 'Saber que una cosa passa el 1517 està molt bé. Però si no saps què va passar, per què va passar i què va provocar, tenim un problema.' },
 { id: 'personatges', n: 'Aprendre personatges', t: 'Com s’estudien els personatges?', per: 'Per saber qui és qui i per què ens importa.', quan: 'Quan se t’emboliquen els noms.', com: ['Qui era?', 'Quan i on va viure?', 'Què va fer?', 'Per què és important?', 'Amb qui o amb què es relaciona?'], c: 'No t’aprenguis la seva vida. Aprèn què va canviar.' },
 { id: 'obra', n: 'Mirar una obra', t: 'Com s’analitza una obra d’art?', per: 'Per explicar què hi veus i què significa.', quan: 'Quan la pregunta porta una imatge d’un quadre, una escultura o un edifici.', com: ['Digues què és: autor, títol i època, si ho saps.', 'Descriu el que veus, sense opinar.', 'Busca-hi els trets del seu temps.', 'Relaciona-ho amb el que passava aleshores.'], c: 'Primer mira. Després torna a mirar. I després escriu.' },
 { id: 'font', n: 'Llegir una font', t: 'Com s’analitza una font històrica?', per: 'Per saber què ens diu un document i fins a quin punt ens en podem refiar.', quan: 'Quan tens un text, un mapa o un gravat de l’època.', com: ['Què tinc davant?', 'Qui ho va fer?', 'Quan ho va fer?', 'Per a qui ho va fer?', 'Què explica?', 'Quina intenció podia tenir?', 'Què no ens explica?'], c: 'Una font no és la veritat: és algú que t’explica la seva versió.' },
 { id: 'resposta', n: 'Respondre a l’examen', t: 'Com es respon una pregunta d’examen?', per: 'Per demostrar tot el que saps.', quan: 'Sempre. Practica-ho abans del dia de la prova.', com: ['Mira el verb: et diu què has de fer.', 'Pensa la resposta abans d’escriure.', 'Respon amb frases completes.', 'Afegeix-hi un perquè o un exemple.', 'Torna a llegir la pregunta. L’has contestada?'], c: '«Perquè sí» no és un argument històric.' },
 { id: 'comprovar', n: 'Saber si t’ho saps', t: 'Com puc saber si realment m’ho sé?', per: 'Per no descobrir el dia de l’examen que només et sonava.', quan: 'Al final de cada estona d’estudi, i un altre cop al cap de dos o tres dies.', com: ['Tanca els apunts.', 'Explica el tema en veu alta, com si hi hagués algú que no en sap res.', 'Escriu de memòria l’esquema.', 'Compara’l amb els apunts i marca en vermell què hi faltava.', 'Torna a estudiar només això, i repeteix-ho al cap d’uns dies.'], c: 'Que et soni no vol dir que ho sàpigues. Si ho pots explicar, ho saps.' }
]
const HTML = { be: (t, x) => `<div class="cas-p be-p"><h3>${t || 'Ben fet'}</h3>${x}</div>`, mal: (t, x) => `<div class="cas-p mal-p"><h3>${t || 'Mal fet'}</h3>${x}</div>` }
const llista = l => `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>`
const parells = l => `<dl class="fitxa-p">${l.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`
const figura = x => x.img ? `<figure class="fig-p"><img src="ludoteca/img/${x.img}.webp" alt="${esc(x.alt)}"><figcaption>${x.peu}</figcaption></figure>` : `<blockquote class="cita-p">${x.text}<footer>${x.peu}</footer></blockquote>`
/* Quina part de cada tècnica és exemple: rep les dades de la sala (e) */
const EXEMPLE = {
  subratllar: e => `<p class="que-fer">Prova-ho: clica les paraules que marcaries.</p><p class="subratlla">${e.text.split(' ').map((w, i) => `<button type="button" data-w="${i}" aria-pressed="false">${w}</button>`).join(' ')}</p><p><button type="button" class="boto" data-fes="compara">Compara-ho amb el meu</button></p><div class="resposta-p" aria-live="polite"></div>${HTML.mal('Mal fet: tot és important', `<p><mark>${e.text}</mark></p>`)}`,
  resum: e => `<div class="cas-p"><h3>El text</h3><p>${e.text}</p></div>${HTML.mal('Mal fet: gairebé una còpia', `<p>${e.mal}</p>`)}${HTML.be('Ben fet: idees i paraules pròpies', `<p>${e.be}</p>`)}`,
  esquema: e => `${HTML.mal('Mal fet: paràgrafs amb fletxes', `<p>${e.mal}</p>`)}<div class="cas-p be-p"><h3>Ben fet</h3><div class="esquema-p"><b>${e.titol}</b><ul>${e.b.map(([h, l]) => `<li><span>${h}</span><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></li>`).join('')}</ul></div></div>`,
  taula: e => `${HTML.mal('Mal fet: cada columna parla d’una cosa', `<p>${e.mal}</p>`)}<div class="cas-p be-p"><h3>Ben fet</h3><table class="taula-p"><thead><tr><td></td>${e.cols.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${e.f.map(f => `<tr><th scope="row">${f[0]}</th>${f.slice(1).map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table><p>${e.fi}</p>${e.a ? `<p><a href="#atles/${e.a}">Mira’n una altra a l’Atles</a></p>` : ''}</div>`,
  dates: e => `${HTML.mal('Mal fet: una llista de números', `<p>${e.f.map(x => x[0]).join(' · ')}</p>`)}${HTML.be('Ben fet: una història', `<ol class="linia-p">${e.f.map(([a, t, p]) => `<li><b>${a}</b> ${t}${p ? `<span>${p}</span>` : ''}</li>`).join('')}</ol>`)}<div class="cas-p"><h3>Practica-ho</h3><p>Què va passar abans? Posa-hi un número de l’1 al ${e.f.length}.</p><ul class="ordena">${e.o.map(i => `<li><label><select data-o="${i}"><option></option>${e.f.map((_, j) => `<option>${j + 1}</option>`).join('')}</select> ${e.f[i][1]}</label></li>`).join('')}</ul><button type="button" class="boto" data-fes="ordre">Comprova</button><p class="resposta-p" aria-live="polite"></p></div>`,
  personatges: e => `${HTML.mal('Mal fet: una biografia de memòria', `<p>${e.mal}</p>`)}${HTML.be(e.nom, parells(e.f))}`,
  obra: e => `${figura(e)}${HTML.mal('', `<p>${e.mal}</p>`)}${HTML.be('', parells(e.f))}`,
  font: e => `${figura(e)}${HTML.mal('', `<p>${e.mal}</p>`)}${HTML.be('', parells(e.f))}`,
  resposta: e => `<p class="preg-p">${e.q}</p><div class="cas-p mal-p"><h3>Insuficient</h3><p>${e.r[0][0]}</p><p class="nota-p">${e.r[0][1]}</p></div><div class="cas-p"><h3>Correcta</h3><p>${e.r[1][0]}</p><p class="nota-p">${e.r[1][1]}</p></div><div class="cas-p be-p"><h3>Excel·lent</h3><p>${e.r[2][0]}</p><p class="nota-p">${e.r[2][1]}</p></div>`,
  comprovar: e => `${HTML.mal('Et sona', `<p>${e.mal}</p>`)}${HTML.be('Ho saps', `<p>${e.be}</p>`)}<div class="cas-p"><h3>Preguntes per fer-te a tu</h3>${llista(e.q)}</div>`
}

/* ---------- L'agenda ---------- */
const DIES = ['dilluns', 'dimarts', 'dimecres', 'dijous', 'divendres', 'dissabte', 'diumenge'], MIN = [15, 20, 30, 45, 60], PARTIDA = 4
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const deIso = s => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d) }
const avui = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()) }
const mes = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const setmana = d => (d.getDay() + 6) % 7
const nomDia = s => deIso(s).toLocaleDateString('ca-ES', { weekday: 'long', day: 'numeric', month: 'long' })
/* Partides obligatòries que encara no tenen nota: es llegeixen de la memòria de la Ludoteca, sense tocar-la */
function pendents(S) { const m = llegeix(`taller:${S.id}:ludoteca`), out = []
  S.ludoteca.forEach(t => { const tots = t.jocs.length * 3, fets = Object.keys(m).filter(k => k.split('/')[0] === t.id && m[k] && m[k].nota != null).length; out.push({ t, tots, falten: Math.max(0, tots - fets) }) }); return out }
/* Una llista de tasques curtes, en l'ordre en què convé fer-les */
function tasques(S, curt) { const out = [], blocs = G.blocs, P = pendents(S), un = P.length === 1
  blocs.forEach((b, i) => { const n = CONF.blocs[b.id][0]
    out.push({ t: `${n}: ${curt ? 'llegeix el més important' : 'revisa la presentació i els teus apunts'}`, m: curt ? 7 : 15, h: '#preparat/guia/' + b.id, bloc: i })
    out.push({ t: `${n}: ${curt ? b.taulaCurta || 'mira la taula de l’Atles' : b.feina}`, m: curt ? 5 : 15, h: curt ? '#atles/' + b.atles : '#preparat/tecniques/' + b.tecnica, bloc: i })
    const p = un ? { t: P[0].t, falten: Math.floor(P[0].falten / blocs.length) + (i < P[0].falten % blocs.length ? 1 : 0) } : P[i]
    if (p) for (let q = p.falten; q > 0; q -= 3) { const k = Math.min(3, q); out.push({ t: `Ludoteca, ${p.t.nom}: ${k === 1 ? '1 partida' : k + ' partides'}`, m: k * PARTIDA, h: 'ludoteca.html#' + p.t.id, bloc: i, ob: 1, k }) } })
  return out }
const FINAL = [{ t: 'Repassa els errors dels jocs', m: 10, h: '#ludoteca' }, { t: 'Simulacre d’examen, primera part (exercicis 1 a 4)', m: 18, h: 'prova.html', ob: 1 }, { t: 'Simulacre d’examen, segona part (exercicis 5 a 8)', m: 18, h: 'prova.html', ob: 1 }, { t: 'Mira els errors del simulacre', m: 12, h: 'prova.html' }, { t: 'Repàs final: marca què saps i què no', m: 12, h: '#preparat/repas' }]
const ajunta = l => { const o = []; l.forEach(x => { const y = x.k && o.find(z => z.k && z.h === x.h); if (y) { y.k += x.k; y.m += x.m; y.t = y.t.replace(/: .*$/, ': ' + y.k + ' partides') } else o.push({ ...x }) }); return o }
const total = l => l.reduce((a, x) => a + x.m, 0)
function planifica(S, c) { const ex = deIso(c.data), falten = Math.round((ex - avui()) / 864e5)
  if (falten < 0) return { passat: 1 }
  if (falten <= 1) { // demà o avui: el més important, i dir la veritat sobre la resta
    const P = pendents(S), np = P.reduce((a, x) => a + x.falten, 0), blocs = tasques(S, 1).filter(x => !x.ob), ob = tasques(S, 1).filter(x => x.ob), m = +c.min, sim = FINAL.slice(1, 4), tot = [...blocs, ...ob, ...sim], sel = []; let q = m
    const posa = l => l.forEach(x => { if (x.m <= q) { sel.push(x); q -= x.m } })
    posa(blocs.filter((_, i) => i % 2 === 0)); const fsim = total(sim) <= q; if (fsim) posa(sim); posa(ob); posa(blocs.filter((_, i) => i % 2))
    return { urgent: 1, dema: falten === 1, sim: fsim, dies: [{ d: iso(avui()), l: ajunta(sel) }], manca: total(tot) - total(sel), np, min: m } }
  const dies = []; for (let i = 0; i < falten; i++) { const d = mes(avui(), i); if (c.dies.includes(setmana(d))) dies.push({ d: iso(d), l: [], q: +c.min }) }
  if (!dies.length) return { cap: 1 }
  const cap = dies.length * c.min, sim = c.min < 20 ? [1, 3, 5, 7].map(i => ({ t: `Simulacre d’examen: exercicis ${i} i ${i + 1}`, m: 10, h: 'prova.html', ob: 1 })) : FINAL.slice(1, 3), ple = [FINAL[0], ...sim, FINAL[3], FINAL[4]]
  const tot = total(tasques(S)) + total(ple); let l = tasques(S), f = ple, no = [], retall = 0
  if (tot > cap) { retall = 1; l = tasques(S, 1); f = [...sim, FINAL[3]]
    if (total(l) + total(f) > cap) { // no hi cap ni la versió curta: primer els continguts, després el simulacre, les taules i els jocs
      const lec = l.filter((x, i) => !x.ob && i === l.findIndex(y => y.bloc === x.bloc)), tau = l.filter(x => !x.ob && !lec.includes(x)), jocs = l.filter(x => x.ob); let q = cap; const si = new Set(), fi = []
      const pren = x => x.m <= q ? (q -= x.m, si.add(x), 1) : 0
      lec.forEach(pren); if (total(sim) <= q * .8) { q -= total(sim); fi.push(...sim) } else no.push({ t: 'el simulacre d’examen' })
      tau.forEach(x => pren(x) || no.push(x))
      let caben = Math.floor(q / PARTIDA), fora = 0; jocs.sort((x, y) => jocs.filter(z => z.h === x.h).indexOf(x) - jocs.filter(z => z.h === y.h).indexOf(y)).forEach(x => { const k = Math.min(caben, x.k); caben -= k; fora += x.k - k; if (k) { si.add(x); x.k = k; x.m = k * PARTIDA; x.t = x.t.replace(/: .*$/, ': ' + (k === 1 ? '1 partida' : k + ' partides')) } })
      if (fora) no.push({ t: `${fora} partides de la Ludoteca` })
      l = l.filter(x => si.has(x)); f = fi } }
  // el simulacre i els errors, al final; la resta, repartida sense amuntegar. Els jocs es poden partir
  let j = dies.length - 1; const cua = []; [...f].reverse().forEach(x => { while (j > 0 && dies[j].q < x.m) j--; if (dies[j].q >= x.m) { dies[j].q -= x.m; cua.unshift([j, x]) } else l.push(x) })
  const lliures = dies.reduce((a, d) => a + d.q, 0), ritme = Math.min(1, total(l) / Math.max(1, lliures) + .05)
  const omple = (d, topall) => { let u = 0; for (let i = 0; i < l.length && u < topall;) { const x = l[i], q = d.q - u; if (x.m <= q) { d.l.push(x); u += x.m; l.splice(i, 1) } else if (x.k && q >= PARTIDA) { const k = Math.floor(q / PARTIDA), nom = n => x.t.replace(/: .*$/, ': ' + (n === 1 ? '1 partida' : n + ' partides')); d.l.push({ ...x, k, m: k * PARTIDA, t: nom(k) }); x.k -= k; x.m = x.k * PARTIDA; x.t = nom(x.k); u += k * PARTIDA } else i++ } d.q -= u }
  dies.forEach(d => omple(d, d.q * ritme)); dies.forEach(d => d.q >= PARTIDA && omple(d, d.q))
  // si encara queda un bloc sense mirar, deixa el simulacre i fes lloc als continguts
  if (cua.length && l.some(x => /més important/.test(x.t))) { cua.forEach(([k, x]) => { dies[k].q += x.m }); cua.length = 0; no.push({ t: 'el simulacre d’examen' }); l.sort((x, y) => !!x.k - !!y.k); dies.forEach(d => omple(d, d.q)) }
  // un repàs que no ha cabut passa davant d'uns jocs
  l.filter(x => !x.ob).forEach(x => { const d = [...dies].reverse().find(d => d.q + d.l.filter(y => y.k).reduce((a, y) => a + y.m, 0) >= x.m); if (!d) return
    while (d.q < x.m) { const y = d.l.findLast(y => y.k); d.l.splice(d.l.indexOf(y), 1); d.q += y.m; l.push(y) } d.l.unshift(x); d.q -= x.m; l.splice(l.indexOf(x), 1) })
  dies.forEach(d => d.q >= PARTIDA && omple(d, d.q))
  const jf = l.filter(x => x.k).reduce((a, x) => a + x.k, 0); l.filter(x => !x.k).forEach(x => no.push(x)); const an = no.findIndex(x => /partid/.test(x.t)), mes2 = an < 0 ? 0 : parseInt(no.splice(an, 1)[0].t); if (jf + mes2) no.push({ t: `${jf + mes2} ${jf + mes2 === 1 ? 'partida' : 'partides'} de la Ludoteca` })
  cua.forEach(([k, x]) => dies[k].l.push(x))
  return { dies: dies.map(({ d, l }) => ({ d, l: ajunta(l) })), retall, no, cal: Math.ceil(tot / dies.length / 5) * 5, hores: tot, n: dies.length } }

/* ---------- L'apartat ---------- */
Q.apartat('preparat', c => { const { S, arrel } = c, K = `taller:${S.id}:preparat`; let M = llegeix(K); M.se = M.se || {}
  const desa = () => { try { localStorage.setItem(K, JSON.stringify(M)) } catch {} }
  const $ = s => arrel.querySelector(s), $$ = s => [...arrel.querySelectorAll(s)], nomBloc = id => CONF.blocs[id][0]
  const DIC = new Set(AP.paraules.map(p => p.p)), dic = p => DIC.has(p) ? `<a href="#diccionari/paraula/${slug(p)}">${p}</a>` : p
  const REC = k => { const x = CONF.continguts[k], v = presentacio(S, x.v.replace(/[a-z]$/, '')); return `<ul class="rec-p">${v ? `<li>Presentació: ${v}</li>` : ''}<li>Diccionari: ${x.d.map(p => `<a href="#diccionari/paraula/${slug(p)}">${p}</a>`).join(' i ')}</li><li>SOS Història: <a href="#sos/pregunta/${slug(x.s)}">${x.s}</a></li><li>Atles: <a href="#atles/${x.a}">esquema o taula del tema</a></li><li><a href="ludoteca.html#${x.l}">Jocs de la Ludoteca</a></li></ul>` }
  const torna = '<p class="torna-p"><a href="#preparat">Torna a l’índex</a></p>'
  const pestanyes = (r, ara) => `<nav class="pest-p" aria-label="Blocs">${G.blocs.map((b, i) => `<a href="#preparat/${r}/${b.id}" ${b.id === ara ? 'aria-current="page"' : ''}><span>${i + 1}</span> ${nomBloc(b.id)}</a>`).join('')}</nav>`
  const pinta = (html, t) => { arrel.innerHTML = html; c.titol(t); if (pinta.feta) { scrollTo(0, 0); const h = $('h1'); h && h.focus({ preventScroll: true }) } pinta.feta = 1 }

  /* Portada */
  const PARTS = [['guia', 'Què entra a l’examen?', 'El que has de saber, bloc a bloc.', 'groc'], ['agenda', 'Com m’organitzo?', 'Un pla amb els dies que tens.', 'rosa'], ['tecniques', 'Com s’estudia Història?', 'Deu tècniques amb exemples.', 'verd'], ['repas', 'Ja m’ho sé?', 'Marca què saps i què no.', 'groc'], ['nota', 'Vols millorar la nota?', 'És voluntari. Mira què pots fer.', 'rosa']]
  const portada = () => pinta(c.llibreta(`<header><h1 tabindex="-1">Prepara’t per a la prova</h1><p class="sub-p">Aprendre a estudiar també s’aprèn.</p></header>
    <div class="ma-p"><p>Tens les presentacions, els apunts, els mapes, els esquemes, els jocs… i segurament ara mateix estàs pensant que és impossible estudiar-ho tot.</p><p>Tranquil·litat!</p><p>Aquí trobaràs què has de saber, com pots organitzar-te i algunes tècniques perquè estudiar et sigui més fàcil.</p><p>I recorda que llegir tres vegades el mateix full i esperar que el cervell faci un miracle no és una tècnica d’estudi.</p><p class="signa-p">Indira</p></div>${dibuix(S, 'preparat', 'gran-p')}`,
    `<nav class="parts-p" aria-label="Què vols fer?">${PARTS.map(([id, n, d, k], i) => `<a class="postit pi-${k}" href="#preparat/${id}"><h2>${i + 1}. ${n}</h2><p>${d}</p></a>`).join('')}</nav>`, 'prep'), 'Prepara’t per a la prova')

  /* Què entra a l'examen? */
  const etiq = (k, t) => `<h2 class="etiq ${k}"><mark>${t}</mark></h2>`
  function guia(id) { const b = G.blocs.find(x => x.id === id) || G.blocs[0], dl = l => `<dl class="dl-p">${l.map(([a, d]) => `<div><dt>${dic(a)}</dt><dd>${d}</dd></div>`).join('')}</dl>`
    pinta(c.llibreta(`${torna}<h1 tabindex="-1">Què entra a l’examen?</h1>${pestanyes('guia', b.id)}<p class="llegenda-p"><mark class="g">Groc: imprescindible</mark> <mark class="b">Blau: ho has de saber explicar</mark> <mark class="v">Verd: per saber-ne més</mark></p>
      ${etiq('g', 'Imprescindible')}<h3>Conceptes que he de conèixer</h3>${dl(b.conceptes)}<h3>Personatges que he de saber situar</h3>${dl(b.personatges)}<h3>Fets i dates de referència</h3><ul class="dates-p">${b.dates.map(([a, t]) => `<li><b>${a}</b> ${t}</li>`).join('')}</ul>`,
      `${etiq('b', 'Ho has de saber explicar')}<h3>Què he de saber explicar</h3><p class="petit-p">Respon en veu alta i després obre la resposta.</p>${b.explicar.map(([q, r, k]) => `<details class="exp-p"><summary>${q}</summary><p>${r}</p><p class="petit-p">${presentacio(S, (/^\w\d \d+/.test(k) ? k : CONF.continguts[k].v).replace(/[a-z]$/, ''))}</p></details>`).join('')}
      <h3>Què he de saber comparar</h3><ul class="pics">${b.comparar.map(([t, a]) => `<li>${a ? `<a href="#atles/${a}">${t}</a>` : t}</li>`).join('')}</ul>
      <h3>Què he de saber interpretar</h3><div class="obres-p">${b.interpretar.map(([n, t, i]) => `<div>${i ? `<img src="ludoteca/img/${i}.webp" alt="" loading="lazy">` : ''}<p><b>${n}</b> ${t}</p></div>`).join('')}</div>
      ${etiq('v', 'Per saber-ne més')}<h3>Què no cal memoritzar</h3><ul class="pics">${b.no.map(x => `<li>${x}</li>`).join('')}</ul>
      <h3>Recursos que em poden ajudar</h3><ul class="pics">${b.recursos.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('')}<li><a href="#preparat/repas/${b.id}">Comprova què saps d’aquest bloc</a></li></ul>`, 'prep guia-p'), 'Què entra a l’examen?') }

  /* Com m'organitzo? */
  function agenda() { const a = M.agenda || { data: '', dies: [0, 1, 2, 3, 4], min: 30 }, p = a.pla
    const queda = a.data ? Math.round((deIso(a.data) - avui()) / 864e5) : null, fet = p && p.dies ? p.dies.flatMap(d => d.l) : []
    const dies = p && p.dies ? p.dies : [], op = d => dies.map((x, i) => `<option value="${i}" ${i === d ? 'selected' : ''}>${deIso(x.d).toLocaleDateString('ca-ES', { weekday: 'short', day: 'numeric' })}</option>`).join('')
    const avis = !p ? '' : p.passat ? '<p class="avis-p">Aquesta data ja ha passat. Tria’n una altra.</p>' : p.cap ? '<p class="avis-p">Amb aquests dies no tens cap estona abans de l’examen. Marca’n algun més.</p>'
      : p.urgent ? `<div class="postit pi-groc"><h2>${p.dema ? 'L’examen és demà' : 'L’examen és avui'} i encara no has començat?</h2><p>Bé, no era exactament el pla que teníem… Però aprofitarem el temps que queda.</p></div><p class="avis-p">${p.manca > 0 ? `Amb ${p.min} minuts no ho pots fer tot. He triat el més important.` : 'Et dona temps de fer el més important.'}${p.np ? ` Et falten ${p.np} partides obligatòries de la Ludoteca${p.sim ? '' : ' i el simulacre'}${p.dema ? ', i s’han de fer abans de les 23.59 h d’avui' : ''}.` : ''} No et quedis estudiant de nit: dormir també ajuda a recordar.</p>`
      : p.retall ? `<p class="avis-p">Tens ${p.n === 1 ? 'un dia' : p.n + ' dies'}, i per fer-ho tot calen ${p.cal} minuts cada dia. T’he preparat una versió curta amb el més important.${p.no.length ? ` Han quedat fora: ${p.no.slice(0, 5).map(x => x.t).join('; ')}.` : ''} Si pots, afegeix-hi un dia o dedica-hi més estona.</p>` : '<p class="avis-p be">Tens temps de fer-ho tot sense córrer.</p>'
    pinta(c.llibreta(`${torna}<h1 tabindex="-1">Com m’organitzo?</h1><form class="form-p"><label>Quin dia tens l’examen?<input type="date" name="data" required value="${a.data}" min="${iso(avui())}"></label>
      <fieldset><legend>Quins dies pots estudiar?</legend>${DIES.map((d, i) => `<label><input type="checkbox" name="dia" value="${i}" ${a.dies.includes(i) ? 'checked' : ''}> ${d}</label>`).join('')}</fieldset>
      <fieldset><legend>Quanta estona hi pots dedicar cada dia?</legend>${MIN.map(m => `<label><input type="radio" name="min" value="${m}" ${+a.min === m ? 'checked' : ''}> ${m} minuts</label>`).join('')}</fieldset>
      <button class="boto">${p ? 'Torna a fer el pla' : 'Fes-me el pla'}</button></form><p class="petit-p">L’agenda és voluntària i es queda en aquest aparell. No compta per a la nota.</p>${dibuix(S, 'preparat-agenda', 'mig-p')}`,
      `<h2 class="subt">El meu pla</h2>${avis}${dies.length ? `<p class="petit-p">${queda > 1 ? `Falten ${queda} dies. ` : ''}${fet.filter(x => x.ok).length} de ${fet.length} tasques fetes.</p><ol class="pla-p">${dies.map((d, i) => `<li><h3>${nomDia(d.d)} <small>${total(d.l)} min</small></h3>${d.l.length ? `<ul>${d.l.map((x, j) => `<li class="${x.ok ? 'ok' : ''}"><label><input type="checkbox" data-t="${i}.${j}" ${x.ok ? 'checked' : ''}><span>${x.ob ? '<em>Obligatori</em> ' : ''}${esc(x.t)}</span></label> <span class="eines-p"><a href="${x.h}">Obre</a>${dies.length > 1 ? `<select data-mou="${i}.${j}" aria-label="Passa a un altre dia: ${esc(x.t)}">${op(i)}</select>` : ''}</span></li>`).join('')}</ul>` : '<p class="petit-p">Dia lliure. Descansa.</p>'}</li>`).join('')}</ol>` : p ? '' : `<p>Digues-me quin dia tens l’examen i et preparo un pla amb els jocs, els repassos i el simulacre.</p>${dibuix(S, 'preparat-tecniques', 'gran-p')}`}`, 'prep agenda-p'), 'Com m’organitzo?')
    const f = $('.form-p'); f.onsubmit = e => { e.preventDefault(); const dt = f.data.value; if (!dt) return; const x = { data: dt, dies: [...f.querySelectorAll('[name=dia]:checked')].map(i => +i.value), min: +f.min.value }
      const urgent = Math.round((deIso(dt) - avui()) / 864e5) <= 1; x.pla = planifica(S, urgent ? { ...x, dies: [0, 1, 2, 3, 4, 5, 6] } : x); M.agenda = x; desa(); agenda(); if (matchMedia('(max-width:820px)').matches) $('.dreta').scrollIntoView() }
    const refes = () => { desa(); const y = scrollY; agenda(); scrollTo(0, y) }
    $$('[data-t]').forEach(i => i.onchange = () => { const [d, t] = i.dataset.t.split('.'); dies[d].l[t].ok = i.checked; refes(); $(`[data-t="${d}.${t}"]`).focus({ preventScroll: true }) })
    $$('[data-mou]').forEach(s => s.onchange = () => { const [d, t] = s.dataset.mou.split('.'); dies[s.value].l.push(...dies[d].l.splice(t, 1)); refes() }) }

  /* Com s'estudia Història? */
  function tecnica(id) { const i = Math.max(0, TEC.findIndex(t => t.id === id)), t = TEC[i], e = G.tecniques[t.id]
    const verbs = t.id === 'resposta' ? `<h3>Què et demana cada verb</h3><dl class="dl-p">${AP.verbs.filter((v, k) => AP.verbs.findIndex(w => w.p === v.p) === k).map(v => `<div><dt>${v.p}</dt><dd>${v.d}</dd></div>`).join('')}</dl><p><a href="#diccionari/verbs">Mira’n exemples al Diccionari</a></p>` : ''
    pinta(c.llibreta(`${torna}<p class="mida-petita">Com s’estudia Història?</p><nav class="tecs-p" aria-label="Tècniques">${TEC.map((x, k) => `<a href="#preparat/tecniques/${x.id}" ${k === i ? 'aria-current="page"' : ''}>${k + 1}. ${x.n}</a>`).join('')}</nav>
      <h1 tabindex="-1">${t.t}</h1><p><b>Per a què serveix?</b> ${t.per}</p><p><b>Quan convé?</b> ${t.quan}</p><h3>Com es fa?</h3><ol class="passos-p">${t.com.map(x => `<li>${x}</li>`).join('')}</ol><p class="consell-p">${t.c}</p>${verbs}`,
      `${e ? EXEMPLE[t.id](e) : ''}<p class="seg-p">${i < TEC.length - 1 ? `<a href="#preparat/tecniques/${TEC[i + 1].id}">Següent: ${TEC[i + 1].t}</a>` : '<a href="#preparat/repas">Ara comprova què saps</a>'}</p>`, 'prep tec-p tec-' + t.id), t.t)
    $$('[data-w]').forEach(b => b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'))
    const co = $('[data-fes=compara]'); if (co) co.onclick = () => { const n = $$('[data-w][aria-pressed=true]').length, tot = $$('[data-w]').length, R = e.clau.map(f => { const w = e.text.split(' '), x = f.split(' '), net = z => z.replace(/[.,;:]$/, ''), i = w.findIndex((_, k) => x.every((y, j) => net(w[k + j] || '') === net(y))); return [i, i + x.length - 1] }), clau = R.flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, k) => a + k)), s = new Set(clau)
      const tens = R.filter(([a, b]) => $$('[data-w][aria-pressed=true]').some(x => +x.dataset.w >= a && +x.dataset.w <= b)).length
      $('.resposta-p').innerHTML = `<p>${e.text.split(' ').map((w, k) => s.has(k) ? `<mark>${w}</mark>` : w).join(' ').replace(/<\/mark> <mark>/g, ' ')}</p><p class="nota-p">${!n ? 'Encara no has marcat res. Torna-ho a provar.' : n > tot * .45 ? 'N’has marcat massa. Queda’t només amb les paraules clau.' : `Coincidim en ${tens} de ${e.clau.length} idees.${tens < e.clau.length ? ' Mira quines t’has deixat.' : ' Molt bé!'}`}</p>` }
    const or = $('[data-fes=ordre]'); if (or) or.onclick = () => { const l = $$('[data-o]'), be = l.filter(s => +s.value === +s.dataset.o + 1).length; l.forEach(s => s.closest('li').className = s.value ? (+s.value === +s.dataset.o + 1 ? 'be' : 'mal') : ''); $('.cas-p .resposta-p').textContent = be === l.length ? 'Molt bé! Ara explica en veu alta què connecta cada fet amb el següent.' : `En tens ${be} de ${l.length} al seu lloc. Torna a mirar la línia i corregeix els altres.` } }

  /* Ja m'ho sé? */
  const EST = [['s', 'Ho sé explicar'], ['m', 'Em sona'], ['n', 'No ho entenc']]
  const compta = () => { const r = { s: 0, m: 0, n: 0, t: 0 }; G.blocs.forEach(b => b.se.forEach((_, i) => { r.t++; const e = M.se[b.id + i]; if (e) r[e]++ })); return r }
  function repas(id) { const b = G.blocs.find(x => x.id === id) || G.blocs[0], k = G.blocs.indexOf(b), mig = Math.ceil(b.se.length / 2)
    const fila = (i) => { const [t, cont] = b.se[i], e = M.se[b.id + i]; return `<li data-i="${i}"><p id="se${i}">${t}</p><div class="tria-p" role="radiogroup" aria-labelledby="se${i}">${EST.map(([v, n]) => `<label class="e-${v}"><input type="radio" name="se${i}" value="${v}" ${e === v ? 'checked' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2.5C6 2 2.5 7 3 13S8 22 13 21.5 22 17 21.500 11 18 3 9.500 4"/></svg><span>${n}</span></label>`).join('')}</div><div class="ajuda-p">${e && e !== 's' ? `<p>Pots repassar-ho aquí:</p>${REC(cont)}` : ''}</div></li>` }
    const inf = () => { const r = compta(), fets = r.s + r.m + r.n; return `<h2 class="subt">Com vaig?</h2><p>${fets ? `Ja domines <b class="v">${r.s}</b> ${r.s === 1 ? 'contingut' : 'continguts'}.<br>N’has de repassar <b class="g">${r.m}</b>.<br>Encara necessites ajuda amb <b class="r">${r.n}</b>.` : 'Marca cada frase amb sinceritat. Això no compta per a la nota.'}</p>${fets && fets < r.t ? `<p class="petit-p">Et falten ${r.t - fets} frases per marcar, entre tots els blocs.</p>` : ''}<p class="botons-p">${r.m + r.n ? '<button type="button" class="boto" data-fes="falta">Repassa el que et falta</button> ' : ''}<a class="boto" href="prova.html">Ves al simulacre d’examen</a></p>${fets ? '<p><button type="button" class="enll-p" data-fes="zero">Esborra-ho tot i torna a començar</button></p>' : ''}` }
    pinta(c.llibreta(`${torna}<h1 tabindex="-1">Ja m’ho sé?</h1>${pestanyes('repas', b.id)}<p class="petit-p">Tapa els apunts i pensa si ho podries explicar.</p><ol class="se-p">${b.se.slice(0, mig).map((_, i) => fila(i)).join('')}</ol>`,
      `<ol class="se-p" start="${mig + 1}">${b.se.slice(mig).map((_, i) => fila(i + mig)).join('')}</ol>${k < G.blocs.length - 1 ? `<p class="seg-p"><a href="#preparat/repas/${G.blocs[k + 1].id}">Bloc següent: ${nomBloc(G.blocs[k + 1].id)}</a></p>` : ''}<section class="informe-p" aria-live="polite">${inf()}</section>`, 'prep repas-p'), 'Ja m’ho sé?')
    const lliga = () => { const z = $('[data-fes=zero]'); if (z) z.onclick = () => { M.se = {}; desa(); repas(b.id) }
      const f = $('[data-fes=falta]'); if (f) f.onclick = falta }
    $$('.se-p input').forEach(i => i.onchange = () => { const li = i.closest('li'), n = li.dataset.i; M.se[b.id + n] = i.value; desa(); li.querySelector('.ajuda-p').innerHTML = i.value === 's' ? '' : `<p>Pots repassar-ho aquí:</p>${REC(b.se[n][1])}`; $('.informe-p').innerHTML = inf(); lliga() }); lliga() }
  function falta() { const l = {}; G.blocs.forEach(b => b.se.forEach(([t, k], i) => { const e = M.se[b.id + i]; if (e === 'n' || e === 'm') (l[k] = l[k] || { n: 0, t: [] }, l[k].n += e === 'n' ? 2 : 1, l[k].t.push(t)) }))
    const o = Object.entries(l).sort((a, b) => b[1].n - a[1].n), fitxa = ([k, x]) => `<section class="falta-p"><h2><mark class="b">${CONF.continguts[k].n}</mark></h2>${llista(x.t)}${REC(k)}</section>`, m = Math.ceil(o.length / 2)
    pinta(c.llibreta(`<p class="torna-p"><a href="#preparat/repas" data-fes="torna">Torna a la llista</a></p><h1 tabindex="-1">El que em falta</h1><p class="petit-p">Comença pel primer: és el que més et costa.</p>${o.slice(0, m).map(fitxa).join('')}`, o.slice(m).map(fitxa).join('') + '<p class="botons-p"><a class="boto" href="prova.html">Ves al simulacre d’examen</a></p>', 'prep'), 'El que em falta')
    $('[data-fes=torna]').onclick = e => { e.preventDefault(); repas() } }

  /* Vols millorar la nota? */
  const nota = () => pinta(c.llibreta(`${torna}<h1 tabindex="-1">Vols millorar la nota?</h1><div class="postit pi-groc gran-n"><h2>Una oportunitat per millorar</h2><p>Si prepares material propi per estudiar, també vull valorar aquesta feina.</p><p>Pots fer esquemes, resums, mapes conceptuals, línies del temps, taules comparatives o apunts visuals que t’ajudin a entendre el tema.</p><p>No cal que siguis Leonardo da Vinci. M’interessa molt més que entenguis el que escrius que la qualitat dels teus dibuixos.</p><p class="signa-p">Indira</p></div>
      <h3>Com ho has de fer?</h3><ol class="passos-p"><li>Escull els continguts que necessites estudiar.</li><li>Selecciona la informació important.</li><li>Organitza-la amb les teves paraules.</li><li>Elabora el material a mà, a la llibreta.</li><li>Fes-ne una fotografia clara.</li><li>Lliura-la a través de Google Classroom abans de l’examen.</li></ol>`,
      `<h3>Què valoraré?</h3>${parells([['Rigor històric', 'Que la informació sigui correcta.'], ['Selecció', 'Que identifiquis les idees importants.'], ['Organització', 'Que les idees estiguin ben estructurades.'], ['Comprensió', 'Que utilitzis paraules pròpies.'], ['Relació', 'Que connectis conceptes, causes i conseqüències.'], ['Utilitat', 'Que el material serveixi realment per estudiar.']])}
      <h3>Què no es valorarà?</h3><ul class="pics">${['Copiar literalment les presentacions.', 'Copiar els esquemes de la web.', 'Presentar material generat íntegrament amb intel·ligència artificial.', 'Omplir pàgines sense seleccionar la informació.', 'Decorar molt els apunts sense treballar-ne el contingut.'].map(x => `<li>${x}</li>`).join('')}</ul>
      <h3>Com afecta la nota?</h3><p>Aquesta activitat és voluntària. No presentar-la no et baixarà la nota.</p><p>La professora podrà tenir-la en compte en la valoració final i en els arrodoniments, sempre que el material demostri comprensió, elaboració personal i progrés en els aprenentatges.</p><p><a href="#preparat/tecniques">Mira com es fan un bon resum i un bon esquema</a></p>`, 'prep'), 'Vols millorar la nota?')

  const RUTES = { guia, agenda, tecniques: tecnica, repas, nota }
  return { ves: ([x, y]) => { M = llegeix(K); M.se = M.se || {}; (RUTES[x] || portada)(y) } }
})

/* Quan surts de la guia per mirar un recurs, un paperet et deixa tornar on eres */
let on = ''
const paper = () => { const h = location.hash, vell = document.querySelector('.torna-guia'); if (h.startsWith('#preparat')) { on = h; vell && vell.remove(); return }
  if (!/^#(atles|diccionari|sos|ludoteca|mes-enlla)/.test(h) || !on) { vell && vell.remove(); return }
  if (vell) return; const a = document.createElement('a'); a.className = 'torna-guia'; a.href = on; a.textContent = 'Torna on estudiaves'; document.body.append(a) }
addEventListener('hashchange', paper); paper()
/* Els jocs i el simulacre són pàgines a part: s'obren en una pestanya nova i no perds el lloc */
document.addEventListener('click', e => { const a = e.target.closest('.prep a[href^="ludoteca.html"]'); if (a) a.target = '_blank' }, true)
window.Preparat = { TEC, planifica, pendents, tasques, get G() { return G }, get CONF() { return CONF } }
})()
