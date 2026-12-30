/* Taller de repàs · la llibreta. PROPOSTA VISUAL (fase 1).
   Els textos «Títol del joc», «Definició»… només ensenyen l'estructura. No hi ha cap contingut nou.
   Estils: quadern.css · Imatges comunes: imatges.js · Dades de cada sala: sala-X/taller/quadern-sala.js */
(() => {
'use strict'
const APARTATS = [
  { id: 'ludoteca', nom: 'Ludoteca històrica', frase: 'Vull repassar jugant', color: 'groc', obligatori: true },
  { id: 'atles', nom: 'Atles del coneixement', frase: 'Necessito un mapa o un esquema', color: 'verd' },
  { id: 'diccionari', nom: 'Diccionari', frase: 'No sé què vol dir una paraula', color: 'blau' },
  { id: 'prova', nom: 'Posa’t a prova', frase: 'Vull saber si aprovaria l’examen', color: 'rosa', obligatori: true },
  { id: 'sos', nom: 'SOS Història', frase: 'Hi ha una cosa que no entenc', color: 'taronja' },
  { id: 'preparat', nom: 'Prepara’t per a la prova', frase: 'No sé per on començar a estudiar', color: 'lila' },
  { id: 'mes-enlla', nom: 'Més enllà de l’aula', frase: 'En vull saber més', color: 'verd' }
]
const PREPARANT = 'Estic preparant aquests apunts. Aviat els trobaràs aquí!'
const IMG = {}
let S, arrel, base
window.Quadern = {
  imatges: (carpeta, l) => { for (const [n, d] of Object.entries(l)) IMG[n] = { ...d, nom: n, carpeta } },
  sala: s => { S = s },
  cataleg: () => Object.values(IMG),
  obre: () => { arrel = document.getElementById('quadern'); base = arrel.dataset.arrel || ''; fons(); addEventListener('hashchange', visita); if (lectura()) document.documentElement.classList.add('lletra-clara'); visita() }
}
const lectura = () => { try { return localStorage.getItem('taller:lletra-clara') === '1' } catch { return false } }
const url = n => base + IMG[n].carpeta + n
const $ = (s, d = arrel) => d.querySelector(s), $$ = (s, d = arrel) => [...d.querySelectorAll(s)]

/* ---------- Imatges que s'omplen soles ----------
   lloc('nom.png') reserva l'espai amb la proporció bona. Si el fitxer existeix, hi surt la imatge; si no, el nom del fitxer. */
const lloc = (n, classe = '') => { const d = IMG[n], p = d.mida
  return `<span class="lloc ${classe}" data-img="${n}" style="--p:${p[0]}/${p[1]}"><span class="nota-lloc" aria-hidden="true"><b>${n.replace(/-/g, '-<wbr>').replace('.', '<wbr>.')}</b><i>${p[0]} × ${p[1]}</i></span></span>` }
const omple = () => $$('[data-img]').forEach(e => { const n = e.dataset.img, i = new Image(); i.alt = IMG[n].alt; i.decoding = 'async'
  i.onload = () => { e.replaceChildren(i); e.classList.add('plena') }; i.src = url(n) })
/* Textures i papers: van darrere del text. Quan hi són, substitueixen el color pla. */
const fons = () => ['escriptori.jpg', 'paper-blanc.jpg', 'full-examen.jpg', 'espiral.png', 'cantonada-doblegada.png', 'postit-groc.png', 'postit-rosa.png', 'postit-blau.png', 'postit-verd.png', 'full-arrencat.png', 'cinta-translucida.png', 'cinta-decorativa.png'].forEach(n => {
  const i = new Image(), k = n.replace(/\..+/, ''), r = document.documentElement
  i.onload = () => { r.style.setProperty('--' + k, `url("${new URL(url(n), location.href)}")`); r.classList.add('te-' + k) }; i.src = url(n) })

/* ---------- Traços de bolígraf ---------- */
const svg = (vb, d, c) => `<svg class="${c}" viewBox="${vb}" preserveAspectRatio="${/cercle/.test(c) ? 'none' : 'xMidYMid'}" aria-hidden="true"><path d="${d}"/></svg>`
const fletxa = (c = '') => svg('0 0 90 50', 'M4 9C28 4 58 12 78 38M62 36C68 38 74 39 80 41C80 34 81 28 83 22', 'trac ' + c)
const cercle = c => svg('0 0 120 90', 'M70 7C38 2 9 20 8 47C7 73 38 86 68 82C98 78 115 60 110 37C105 16 78 6 48 12', 'trac cercle ' + c)
const clau = () => '<svg class="trac clau" viewBox="0 0 20 200" preserveAspectRatio="none" aria-hidden="true"><path d="M17 3C6 6 12 40 11 70C10 88 9 96 2 100C9 104 10 114 11 130C12 160 6 194 17 197"/></svg>'
const ratlla = (t, c) => `<mark class="s-${c}">${t}</mark>`

/* ---------- Peces ---------- */
const ap = id => APARTATS.find(a => a.id === id), tema = id => S.temes.find(t => t.id === id)
const materials = (a, t) => S.recursos.filter(r => (!a || r.apartat === a) && (!t || r.tema === t))
/* Apartats obligatoris: sempre van marcats en vermell. Una pàgina de tema encara buida no porta la marca. */
const vermell = a => a.obligatori ? '<em class="boli-vermell">Obligatori · Compta per a nota</em>'
  : a.id === 'preparat' ? '<em class="boli-blau">Voluntari · Pot ajudar-te en l’arrodoniment de la nota</em>' : ''
const full = (dins, c = '', tag = 'section', x = '') => `<${tag} class="full ${c}" ${x}>${dins}</${tag}>`
const llibreta = (e, d, c = '') => `<div class="llibreta ${c}">${full(e, 'esquerra')}<div class="espiral" aria-hidden="true"><span class="nota-lloc"><b>espiral.png</b><i>1024 × 1536</i></span></div>${full(d, 'dreta')}<span class="cantonada" aria-hidden="true"></span></div>`
const material = r => `<article class="fitxa-real"><h3>${r.titol}</h3><p class="llarg">${r.descripcio}</p><a class="boto" href="${r.enllac}" target="_blank" rel="noopener">${r.boto}<span class="ocult"> (s’obre en una pestanya nova)</span></a></article>`
const mostra = t => `<p class="mostra">Mostra de l’estructura${t ? '. ' + t : ''}</p>`

/* ---------- Portada ---------- */
const entrada = a => `<li class="ap ap-${a.id}"><a href="#${a.id}">${lloc(a.id + '.png')}<span class="ap-text"><strong>${ratlla(a.nom, a.color)}</strong><span>${a.frase}</span>${vermell(a)}</span></a></li>`
const temaPortada = (t, i) => `<article class="tema tema-${i % 2 ? 'b' : 'a'}">
<h3><a href="#tema/${t.id}">${ratlla(t.nom, t.color)}</a></h3>
<a class="collage" href="#tema/${t.id}" tabindex="-1" aria-hidden="true">${t.dibuixos.slice(0, 3).map(d => lloc(d)).join('')}</a>
<div class="al-marge"><ul class="paraules" aria-label="Paraules clau">${t.paraules.map((p, k) => `<li${k % 3 === 1 ? ' class="maj"' : ''}>${p}</li>`).join('')}</ul><p class="mes-tema">${fletxa()}<a href="#tema/${t.id}">Obre els apunts del tema</a></p></div>
<nav aria-label="Apartats de ${t.nom}"><ul class="dreceres">${APARTATS.map(a => `<li><a href="#${a.id}/tema/${t.id}">${a.nom}</a></li>`).join('')}</ul></nav></article>`
const portada = () => [`Taller de repàs`, llibreta(
  `<header class="titol"><h1 tabindex="-1">Taller de repàs</h1><p>${S.nom} · ${S.titol}</p></header><h2 class="subt">Què necessites?</h2><ul class="apartats">${[0, 1, 2, 3, 4, 6, 5].map(i => entrada(APARTATS[i])).join('')}</ul>`,
  `<h2 class="subt">Què estàs estudiant?</h2>${S.temes.map(temaPortada).join('')}`, 'portada') + escriptori()]
const escriptori = () => `<div class="escriptori" aria-hidden="true">${lloc('llapis.png', 'e-llapis')}${lloc('goma.png', 'e-goma')}${lloc('subratlladors.png', 'e-subr')}${lloc('boligrafs.png', 'e-boli')}</div>`

/* ---------- Un tema ---------- */
const paginaTema = t => { const sol = materials(null, t.id)
  return [t.nom, llibreta(
  `<p class="mida-petita">${S.nom} · Tema ${S.temes.indexOf(t) + 1}</p><h1 tabindex="-1">${ratlla(t.nom, t.color)}</h1>
  <div class="lamina-tema">${t.dibuixos.map((d, i) => lloc(d, 'd' + i)).join('')}</div>
  <h2 class="subt">Paraules clau</h2><ul class="paraules">${t.paraules.map((p, k) => `<li${k % 3 === 1 ? ' class="maj"' : ''}>${p}</li>`).join('')}</ul>
  <h2 class="subt">Presentacions de classe</h2><ol class="presentacions">${t.presentacions.map(p => `<li><a href="${p.pdf}" target="_blank" rel="noopener">${p.nom}</a></li>`).join('')}</ol>
  <p><a href="${t.bloc}">Ves a les activitats de classe d’aquest tema</a></p>`,
  `<h2 class="subt">Què necessites d’aquest tema?</h2><ul class="llista-ap">${APARTATS.map(a => { const n = materials(a.id, t.id)
    return `<li><a href="#${a.id}/tema/${t.id}">${lloc(a.id + '.png')}<span><strong>${ratlla(a.nom, a.color)}</strong><span>${a.frase}</span>${vermell(a)}</span></a>${n.length ? `<p class="ja-hi-es">Ja hi tens: ${n.map(r => r.titol).join(', ')}</p>` : ''}</li>` }).join('')}</ul>${sol.length ? '' : `<p class="marge">${PREPARANT}</p>`}`, 'un-tema')] }

/* ---------- Interior dels set apartats ---------- */
const camp = (n, c) => `<label>${n}<input type="text" autocomplete="off" class="${c || ''}"></label>`
const qui = () => `<div class="dades-alumne">${camp('Nom')}${camp('Cognoms')}<label>Grup<select><option>Tria’l</option></select></label></div>`
const cap = (a, text) => `<header class="cap-ap">${lloc(a.id + '.png')}<div><h1 tabindex="-1">${ratlla(a.nom, a.color)}</h1>${vermell(a)}<p class="llarg">${text}</p></div></header>`
const filtre = (l, c) => `<div class="cerca"><label class="gran">${l}<input type="search" autocomplete="off" placeholder=" "></label><label>Tema<select><option>Tots els temes</option>${S.temes.map(t => `<option>${t.nom}</option>`).join('')}</select></label></div>`
const INT = {
ludoteca: a => [
  `${cap(a, 'Un joc per a cada tema. El pots repetir tantes vegades com vulguis: compta la millor nota.')}${lloc('ludoteca-passatemps.png', 'ample')}<div class="postit verd"><h2>Com funciona?</h2><ol><li>Escriu el teu nom i tria el grup.</li><li>Juga fins al final.</li><li>Clica <b>Finalitza i envia</b>.</li></ol></div>`,
  `${mostra('Encara no hi ha cap joc')}<article class="joc"><h2>${ratlla('Títol del joc', 'groc')}</h2><p class="fets"><span>Tema</span><span>Uns … minuts</span></p>
  <dl class="llarg"><dt>Objectiu</dt><dd>Què repassaràs amb aquest joc, en una frase.</dd><dt>Instruccions</dt><dd>Dues o tres frases curtes.</dd></dl>${qui()}<button class="boto" type="button" disabled>Comença</button></article>
  <div class="despres">${clau()}<div><h2 class="subt">Quan acabis</h2><ul class="llarg"><li>Veuràs la nota sobre 10.</li><li>T’explicarà els errors, un per un.</li><li>Et confirmarà que la nota s’ha desat.</li><li>Podràs tornar-hi a jugar.</li></ul></div></div>`, 'quadricula'],
atles: a => [
  `${cap(a, 'Mapes, esquemes i làmines per consultar. Amplia-les i mou-les amb el ratolí o amb el dit.')}
  <figure class="visor"><div class="tela" tabindex="0" role="group" aria-label="Làmina. Amb + i − canvies la mida i amb les fletxes la mous."><div class="mapa">${lloc('atles-instruments.png')}</div></div>
  <figcaption><button type="button" data-zoom="-1" aria-label="Redueix">−</button><output>100 %</output><button type="button" data-zoom="1" aria-label="Amplia">+</button><button type="button" data-zoom="0">Mida inicial</button></figcaption></figure>`,
  `${mostra()}<article class="lamina"><h2>${ratlla('Títol de la làmina', 'verd')}</h2><p class="llarg">Aquí hi haurà una explicació breu: què s’hi veu i en què t’has de fixar.</p>
  <dl class="llegenda"><dt><i class="s-groc"></i></dt><dd>Llegenda, si cal</dd><dt><i class="s-blau"></i></dt><dd>Llegenda, si cal</dd></dl>
  <dl class="llarg dades"><dt>Tema</dt><dd>Nom del tema</dd><dt>Presentació</dt><dd>Nom de la presentació, diapositiva …</dd></dl><p>${fletxa()}<span class="enllac-fals">Obre la presentació original</span></p></article>
  <h2 class="subt">Què hi trobaràs</h2><ul class="pestanyetes">${['Mapes', 'Esquemes', 'Línies del temps', 'Arbres genealògics', 'Taules', 'Infografies', 'Art i arquitectura'].map(x => `<li>${x}</li>`).join('')}</ul>
  <h2 class="subt">Ja disponible</h2>${materials('atles').map(material).join('')}`, 'quadricula'],
diccionari: a => [
  `${cap(a, 'Busca una paraula o practica amb les targetes. Marca les que ja domines.')}${filtre('Busca una paraula')}
  <div class="entrades">${mostra()}${['A', 'B'].map(l => `<section><h2 class="lletra">${l}</h2><article><h3>${ratlla('Terme', 'blau')}</h3><p class="llarg">Definició breu, amb paraules senzilles.</p><p class="exemple llarg"><b>Exemple:</b> una frase amb la paraula.</p><p class="relacio">${fletxa()}<span>Concepte relacionat</span></p><label class="marca"><input type="checkbox"> Ja el domino</label></article></section>`).join('')}</div>`,
  `<h2 class="subt">Practica amb targetes</h2><p class="llarg">Pensa què vol dir i gira la targeta.</p><button type="button" class="targeta" aria-pressed="false"><span class="cara">Terme</span><span class="cara darrere" aria-hidden="true">Definició breu, amb paraules senzilles.</span></button>
  <div class="accions"><button type="button" class="boto clar">L’he de repassar</button><button type="button" class="boto">Ja el domino</button></div>
  <div class="postit blau"><p>Pots practicar totes les paraules o només les que et falten.</p></div>
  <nav class="abecedari" aria-label="Índex alfabètic"><ul>${[...'ABCDEFGHIJLMNOPRSTUV'].map((l, i) => `<li><a href="#diccionari" data-lletra="${l}" ${i > 1 ? 'aria-disabled="true"' : ''}>${l}</a></li>`).join('')}</ul></nav>`, ''],
prova: a => null,
sos: a => [
  `${cap(a, 'Dubtes que té molta gent, explicats amb poques paraules.')}${filtre('Busca el teu dubte')}${mostra()}
  <div class="dubtes">${['Humanisme i Renaixement són el mateix?', 'Un mecenes és un artista?', 'Per què es diu Renaixement?', 'Els protestants són cristians?'].map((d, i) => `<details ${i ? '' : 'open'}><summary>${d}</summary><div class="llarg"><p>Aquí hi haurà la resposta breu.</p><p class="exemple"><b>Exemple:</b> un exemple molt entenedor.</p><p class="relacio">${fletxa()}<span>Paraula del diccionari relacionada</span></p></div></details>`).join('')}</div>`,
  `<div class="compara"><h2 class="subt">Quan dues coses es confonen</h2><div class="dos"><div class="postit groc"><h3>Concepte A</h3><p>Què és, en una frase.</p></div><div class="postit rosa"><h3>Concepte B</h3><p>Què és, en una frase.</p></div></div><p class="marge">${fletxa('gira')} I aquí, la diferència clau.</p></div>
  <div class="postit verd ample"><h3>No hi trobes el teu dubte?</h3><p>Apunta’l a la llibreta i pregunta-m’ho a classe.</p></div>`, ''],
preparat: a => [
  `${cap(a, 'Aquí aprendràs a preparar un examen, pas a pas.')}${mostra()}
  <section class="lletra-sec"><b class="gran-lletra">A</b><div><h2 class="subt">Què entra a la prova?</h2><div class="esquema">${clau()}<ul class="llarg">${['Continguts imprescindibles', 'Conceptes bàsics', 'Personatges i fets', 'Obres d’art, mapes i documents', 'Presentacions que cal repassar'].map(x => `<li>${x}</li>`).join('')}</ul></div></div></section>
  <section class="lletra-sec"><b class="gran-lletra">B</b><div><h2 class="subt">Què he de saber fer?</h2><ul class="domini">${[1, 2, 3].map(i => `<li><span class="llarg">Una cosa que he de saber fer</span><button type="button" data-dom>Encara no</button></li>`).join('')}</ul></div></section>${lloc('preparat-tecniques.png', 'ample')}`,
  `<section class="lletra-sec"><b class="gran-lletra">C</b><div><h2 class="subt">Com puc estudiar?</h2><ul class="pestanyetes">${['Esquema de claus', 'Resum', 'Mapa conceptual', 'Taula comparativa', 'Línia del temps', 'Apunts visuals', 'Targetes de memòria'].map(x => `<li>${x}</li>`).join('')}</ul><p class="llarg">Cada tècnica tindrà la seva explicació i un model per mirar.</p></div></section>
  <section class="lletra-sec"><b class="gran-lletra">D</b><div><h2 class="subt">Vols millorar la teva qualificació?</h2><div class="postit groc nota-profe llarg">${['Pots elaborar <b>voluntàriament</b> esquemes, resums, mapes conceptuals o apunts visuals per preparar la prova.', 'Els materials han de ser d’elaboració pròpia, estar escrits a mà a la llibreta i demostrar que has entès els continguts treballats.', 'Fes-ne una fotografia i lliura-la al Classroom.', 'La qualitat d’aquests materials es tindrà en compte en els arrodoniments de la qualificació.', 'Es valorarà especialment la selecció de les idees principals, la correcció dels continguts, la capacitat de síntesi i l’organització de la informació. No cal saber dibuixar bé per fer uns bons apunts.'].map(x => `<p>${x}</p>`).join('')}</div></div></section>`, ''],
'mes-enlla': a => [
  `${cap(a, 'Curiositats, pel·lícules, museus i llocs per continuar descobrint pel teu compte.')}${lloc('mes-enlla-records.png', 'ample')}
  ${mostra()}<article class="curiositat"><h2>${ratlla('Títol de la curiositat', 'groc')}</h2><p class="segell">Fet documentat</p><p class="llarg">Aquí hi haurà la història, explicada en poques línies, i d’on surt.</p></article>`,
  `<div class="album"><figure class="foto f1"><span class="buit-foto">Fotografia o cartell<i>3 : 2</i></span><figcaption>Pel·lícula, sèrie o documental<small>Durada · Edat recomanada</small></figcaption></figure>
  <figure class="foto f2"><span class="buit-foto">Fotografia del lloc<i>3 : 2</i></span><figcaption>Museu o visita virtual<small>Idioma · Durada</small></figcaption></figure>
  <article class="arrencat"><h2 class="subt">Per anar-hi amb la família</h2><p class="llarg">Nom del lloc, on és i per què val la pena.</p></article>
  <article class="curiositat dos-c"><h2>${ratlla('Títol del misteri', 'lila')}</h2><p class="segell llegenda-s">Llegenda</p><p class="llarg">Què s’explicava i què en sabem de veritat.</p></article></div>`, '']
}
const EXERCICIS = [['Completa el text', 1.5], ['Tria la resposta correcta', 2], ['Troba l’error i corregeix-lo', 1.5], ['Relaciona', 1], ['Interpreta una font històrica', 2], ['Interpreta una obra, un mapa o un gràfic', 2]]
const punts = n => String(n).replace('.', ',') + (n === 1 ? ' punt' : ' punts')
function examen(a, corregit) {
  const cos = [
    `<p class="llarg">Text amb <span class="buit">${corregit ? 'paraula' : ''}</span> i <span class="buit">${corregit ? 'paraula' : ''}</span> per completar.</p>${corregit ? '<p class="correccio">Bé!</p>' : ''}`,
    `<p class="llarg">Enunciat de la pregunta.</p><ol class="opcions">${['a', 'b', 'c', 'd'].map((l, i) => `<li class="${corregit && i === 1 ? 'encerclada' : ''}">${corregit && i === 1 ? cercle('vermell') : ''}<label><input type="radio" name="t" ${corregit ? 'disabled' : ''} ${corregit && i === 1 ? 'checked' : ''}> ${l}) Opció de resposta</label></li>`).join('')}</ol>${corregit ? '<p class="correccio">Aquesta no. Aquí t’explicaré per què i quina era la bona.</p>' : ''}`,
    `<p class="llarg">Una frase amb <span class="${corregit ? 'ratllat' : ''}">un error</span> per corregir.</p>${corregit ? '<p class="correccio">La forma correcta</p>' : '<span class="linia"></span>'}`,
    `<div class="relaciona llarg"><ul><li>Concepte</li><li>Concepte</li></ul><ul><li>Personatge</li><li>Personatge</li></ul></div>`,
    `<blockquote class="llarg">Fragment d’una font històrica, amb l’autor i la data.</blockquote><span class="linia"></span><span class="linia"></span>`,
    `<span class="buit-foto">Reproducció autèntica de l’obra, amb la seva fitxa<i>3 : 2</i></span><span class="linia"></span>`]
  const ex = (de, fins) => EXERCICIS.slice(de, fins).map(([t, p], i) => `<li><h2 data-n="${de + i + 1}">${t} <small>${punts(p)}</small></h2>${cos[de + i]}</li>`).join('')
  const real = materials('prova')
  return `<div class="prova-taula"><section class="full-ex">${lloc('clip.png', 'clip')}<header class="cap-ex"><div><h1 tabindex="-1">${a.nom}</h1>${vermell(a)}<p>Ciències Socials · 3r d’ESO</p><p class="fets"><span>Nom del tema</span><span>20-25 minuts, sense cronòmetre</span></p></div><div class="nota">${corregit ? cercle('vermell') + '<b>7,5</b><small>nota de mostra</small>' : '<span>Nota</span>'}</div></header>${corregit ? '' : qui()}<ol class="exercicis">${ex(0, 3)}</ol></section>
  <section class="full-ex segon">${corregit ? '' : ''}<ol class="exercicis">${ex(3, 6)}</ol>${corregit
    ? `<div class="comentari"><h2>Què has de repassar</h2><ul><li>Un contingut, amb l’enllaç a l’Atles</li><li>Una paraula, amb l’enllaç al Diccionari</li></ul></div><div class="accions"><button class="boto" type="button" data-ex="0">Fes una prova nova</button><button class="boto clar" type="button" disabled>Practica només els errors</button></div><p class="petit">Practicar els errors no canvia la nota.</p>`
    : `<div class="accions"><button class="boto" type="button" data-ex="1">Finalitza i envia</button></div><p class="petit">En aquesta mostra no s’envia res. Clica-hi per veure com queda corregida.</p>`}</section>
  <aside class="postit rosa al-costat"><h2>Ja disponible</h2>${real.map(material).join('')}</aside></div>`
}

/* ---------- Navegació ---------- */
const barra = (a, t) => `<header class="barra"><nav aria-label="On soc"><a href="${S.museu}">Museu</a><a href="${S.tornar}">${S.nom}</a>${a || t ? '<a href="#">Taller de repàs</a>' : '<b>Taller de repàs</b>'}</nav><button type="button" class="lletra-b" aria-pressed="${document.documentElement.classList.contains('lletra-clara')}">Lletra més clara</button></header>`
const separadors = (a, t) => `<nav class="separadors" aria-label="Apartats"><ul>${APARTATS.map(x => `<li><a class="s-${x.color}" href="#${x.id}${t ? '/tema/' + t.id : ''}" ${x === a ? 'aria-current="page"' : ''}>${x.nom}</a></li>`).join('')}</ul></nav>`
const triaTema = (a, t) => `<nav class="tria-tema" aria-label="Tema"><span>Tema:</span><a href="#${a ? a.id : ''}" ${t ? '' : 'aria-current="page"'}>${a ? 'Tots' : 'Tots els temes'}</a>${S.temes.map(x => `<a href="#${a ? a.id + '/' : ''}tema/${x.id}" ${x === t ? 'aria-current="page"' : ''}>${x.nom}</a>`).join('')}</nav>`

function visita() {
  const [x, y, z] = decodeURIComponent(location.hash.slice(1)).split('/')
  const a = ap(x), t = tema(x === 'tema' ? y : y === 'tema' ? z : ''); let titol, cos, menu = ''
  if (a && t) {      // un apartat, filtrat per tema: el que hi ha de veritat
    const r = materials(a.id, t.id); titol = a.nom + ' · ' + t.nom
    menu = separadors(a, t) + triaTema(a, t)
    cos = llibreta(`<header class="cap-ap">${lloc(a.id + '.png')}<div><p class="mida-petita">${t.nom}</p><h1 tabindex="-1">${ratlla(a.nom, a.color)}</h1><p>${a.frase}</p></div></header>${r.length ? vermell(a) + r.map(material).join('') : `<p class="preparant">${PREPARANT}</p>`}<p class="marge">${fletxa()}<a href="#${a.id}">Mira com serà aquest apartat per dins</a></p>`,
      `<div class="lamina-tema petita">${t.dibuixos.slice(0, 4).map((d, i) => lloc(d, 'd' + i)).join('')}</div><h2 class="subt">Mentrestant, repassa amb les presentacions</h2><ol class="presentacions">${t.presentacions.map(p => `<li><a href="${p.pdf}" target="_blank" rel="noopener">${p.nom}</a></li>`).join('')}</ol>`)
  } else if (a) { titol = a.nom; menu = separadors(a) + triaTema(a)
    if (a.id === 'prova') cos = examen(a, false); else { const [e, d, c] = INT[a.id](a); cos = llibreta(e, d, 'int int-' + a.id + ' ' + c) }
  } else if (t) { [titol, cos] = paginaTema(t); menu = triaTema(null, t) } else [titol, cos] = portada()
  document.title = titol + ' · ' + S.nom
  document.body.className = a ? 'dins' : t ? 'dins' : 'a-portada'
  arrel.innerHTML = barra(a, t) + `<main>${menu}${cos}</main>`
  omple(); connecta(a)
  scrollTo(0, 0); if (visita.feta) $('h1').focus({ preventScroll: true }); visita.feta = true
}
function connecta(a) {
  $('.lletra-b').onclick = e => { const v = document.documentElement.classList.toggle('lletra-clara'); e.currentTarget.setAttribute('aria-pressed', v); try { localStorage.setItem('taller:lletra-clara', v ? '1' : '0') } catch {} }
  $$('[data-ex]').forEach(b => b.onclick = () => { $('.prova-taula').outerHTML = examen(a, b.dataset.ex === '1'); omple(); connecta(a); scrollTo(0, 0); $('h1').focus({ preventScroll: true }) })
  $$('.targeta').forEach(b => b.onclick = () => { const g = b.classList.toggle('girada'); b.setAttribute('aria-pressed', g); b.children[0].setAttribute('aria-hidden', g); b.children[1].setAttribute('aria-hidden', !g) })
  const EST = ['Encara no', 'Ho he de repassar', 'Ja ho sé']
  $$('[data-dom]').forEach(b => b.onclick = () => { const i = (EST.indexOf(b.textContent) + 1) % 3; b.textContent = EST[i]; b.dataset.dom = i })
  $$('[data-lletra]').forEach(l => l.onclick = e => e.preventDefault())
  const tela = $('.tela'); if (tela) visor(tela)
}
/* Làmina: s'amplia i es mou amb ratolí, dit o teclat */
function visor(tela) {
  const m = $('.mapa'), out = $('.visor output'); let z = 1, x = 0, y = 0, d = null
  const pinta = () => { const l = (z - 1) / 2, w = tela.clientWidth * l, h = tela.clientHeight * l; x = Math.max(-w, Math.min(w, x)); y = Math.max(-h, Math.min(h, y)); m.style.transform = `translate(${x}px,${y}px) scale(${z})`; out.textContent = Math.round(z * 100) + ' %'; tela.classList.toggle('mou', z > 1) }
  const zoom = k => { z = k ? Math.min(5, Math.max(1, z * (k > 0 ? 1.4 : 1 / 1.4))) : 1; if (z < 1.05) z = 1; pinta() }
  $$('[data-zoom]').forEach(b => b.onclick = () => zoom(+b.dataset.zoom))
  tela.onpointerdown = e => { if (z > 1) { d = [e.clientX - x, e.clientY - y]; tela.setPointerCapture(e.pointerId) } }
  tela.onpointermove = e => { if (d) { x = e.clientX - d[0]; y = e.clientY - d[1]; pinta() } }
  tela.onpointerup = tela.onpointercancel = () => d = null
  tela.onkeydown = e => { const k = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }[e.key]
    if (e.key === '+') zoom(1); else if (e.key === '-') zoom(-1); else if (k && z > 1) { x += k[0]; y += k[1]; pinta(); e.preventDefault() } }
}
})()
