/* Taller de repàs · la llibreta.
   La web dels alumnes només ensenya el que ja hi ha de veritat (els «recursos» de cada sala) i els dibuixos que ja són a la seva carpeta.
   Amb data-mostra (proposta.html) es veu també l'estructura de cada apartat, amb textos de mostra, i el nom de cada dibuix que falta.
   Estils: quadern.css · Imatges comunes: imatges.js · Dades de cada sala: sala-X/taller/quadern-sala.js */
(() => {
'use strict'
const APARTATS = [
  { id: 'ludoteca', nom: 'Ludoteca històrica', frase: 'Vull repassar jugant', obligatori: true },
  { id: 'atles', nom: 'Atles del coneixement', frase: 'Necessito un mapa o un esquema' },
  { id: 'diccionari', nom: 'Diccionari', frase: 'No sé què vol dir una paraula' },
  { id: 'prova', nom: 'Posa’t a prova', frase: 'Vull saber si aprovaria l’examen', obligatori: true },
  { id: 'sos', nom: 'SOS Història', frase: 'Hi ha una cosa que no entenc' },
  { id: 'preparat', nom: 'Prepara’t per a la prova', frase: 'No sé per on començar a estudiar' },
  { id: 'mes-enlla', nom: 'Més enllà de l’aula', frase: 'En vull saber més' }
]
const PREPARANT = 'Estic preparant aquests apunts. Aviat els trobaràs aquí!'
const IMG = {}
let S, arrel, base, MOSTRA
/* Apartats amb motor propi (diccionari, sos, atles, mes-enlla): són a «apartats.js». Cada un diu quines dades necessita i es carreguen quan s'obre. */
const EXT = {}; let viu = null, tanda = 0
const carrega = l => l.reduce((p, u) => p.then(() => carrega[u] ||= new Promise(ok => { const e = document.createElement('script'); e.src = u; e.onload = e.onerror = ok; document.head.append(e) })), Promise.resolve())
window.Quadern = {
  apartat: (id, f) => EXT[id] = f,
  imatges: (carpeta, l) => { for (const [n, d] of Object.entries(l)) IMG[n] = { ...d, nom: n, carpeta } },
  sala: s => { S = s },
  cataleg: () => Object.values(IMG),
  obre: () => { arrel = document.getElementById('quadern'); base = arrel.dataset.arrel || ''; MOSTRA = 'mostra' in arrel.dataset; document.documentElement.classList.toggle('sense-mostra', !MOSTRA); if (!S.tinta) fons(); addEventListener('hashchange', visita); if (lectura()) document.documentElement.classList.add('lletra-clara'); visita() }
}
const lectura = () => { try { return localStorage.getItem('taller:lletra-clara') === '1' } catch { return false } }
/* Els dibuixos dels apartats són comuns («tintaComuna»); els dels temes, propis de cada sala («tinta») */
const url = n => S.tinta ? (S.tintaComuna && /^recursos/.test(IMG[n].carpeta) ? S.tintaComuna : S.tinta) + n.replace(/\.png$/, ".webp") : base + IMG[n].carpeta + n
const $ = (s, d = arrel) => d.querySelector(s), $$ = (s, d = arrel) => [...d.querySelectorAll(s)]

/* ---------- Imatges que s'omplen soles ----------
   lloc('nom.png') reserva l'espai amb la proporció bona. Si el fitxer existeix, hi surt la imatge; si no, el nom del fitxer. */
const lloc = (n, classe = '') => { const d = IMG[n], p = d.mida
  return `<span class="lloc ${classe}" data-img="${n}" style="--p:${p[0]}/${p[1]}"><span class="nota-lloc" aria-hidden="true"><b>${n.replace(/-/g, '-<wbr>').replace('.', '<wbr>.')}</b><i>${p[0]} × ${p[1]}</i></span></span>` }
const omple = () => $$('[data-img]').forEach(e => { const n = e.dataset.img, i = new Image(); i.alt = IMG[n].alt;
  i.onload = () => { e.replaceChildren(i); e.classList.add('plena') }; i.src = url(n) })
/* Textures i papers: van darrere del text. Quan hi són, substitueixen el color pla. */
const fons = () => ['escriptori.jpg', 'paper-blanc.jpg', 'cinta-translucida.png'].forEach(n => {
  const i = new Image(), k = n.replace(/\..+/, ''), r = document.documentElement
  i.onload = () => { r.style.setProperty('--' + k, `url("${new URL(url(n), location.href)}")`); r.classList.add('te-' + k) }; i.src = url(n) })

/* ---------- Traços de bolígraf ---------- */
const svg = (vb, d, c) => `<svg class="${c}" viewBox="${vb}" preserveAspectRatio="${/cercle/.test(c) ? 'none' : 'xMidYMid'}" aria-hidden="true"><path d="${d}"/></svg>`
/* Fletxes de bolígraf: a recta, b amb un rínxol, c cap avall, d llarga amb rínxol */
const F = { a: 'M4 12C24 4 52 6 80 24M66 14C72 17 77 21 81 25C76 27 70 30 65 34', b: 'M3 30C20 8 44 6 46 20C47 31 32 32 34 20C37 4 66 6 84 24M71 12C76 16 81 20 85 25C79 26 73 28 67 32', c: 'M16 2C4 18 10 34 34 46M22 47C27 47 31 47 35 46C33 42 32 37 32 32', d: 'M78 4C60 2 52 12 60 18C70 24 74 8 58 10C36 12 22 26 10 42M8 28C8 34 8 39 9 43C14 41 20 40 25 40' }
const fletxa = (t = 'a', c = '') => svg('0 0 88 50', F[t] || F.a, 'trac f-' + (F[t] ? t : 'a') + ' ' + c)
const dibuix = (n, c = '') => `<figure class="dibuix ${c}">${lloc(n)}<figcaption>${IMG[n].peu || ''}</figcaption></figure>`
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
const llibreta = (e, d, c = '') => `<div class="llibreta ${c}">${full(e, 'esquerra')}${full(d, 'dreta')}</div>`
const material = r => `<article class="fitxa-real"><h3>${r.titol}</h3><p class="llarg">${r.descripcio}</p><a class="boto" href="${r.enllac}" target="_blank" rel="noopener">${r.boto}<span class="ocult"> (s’obre en una pestanya nova)</span></a></article>`
const mostra = t => `<p class="mostra">Mostra de l’estructura${t ? '. ' + t : ''}</p>`

/* ---------- Portada ---------- */
const entrada = (a, i) => `<li class="ap ap-${a.id}"><a href="#${a.id}">${lloc(a.id + '.png')}<span class="ap-text"><strong>${a.nom}</strong><span>${a.frase}</span>${vermell(a)}</span></a></li>`
const paraules = t => `<ul class="paraules" aria-label="Paraules clau">${t.paraules.map((p, k) => `<li class="p${k}">${p}</li>`).join('')}</ul>`
/* Portada: un pòstit per tema. Diu de què va i porta directament a les presentacions */
const temaPortada = (t, i) => `<article class="postit tema-p ${i % 2 ? 'pi-verd' : 'pi-rosa'}"><div class="cap-tp"><div><h3>${t.nom}</h3><p>${t.explica || ''}</p></div>${lloc(t.dibuixos[0])}</div>
${t.punts ? `<div class="punts-tp"><h4>Què has de repassar?</h4><ol>${t.punts.map(p => `<li>${p}</li>`).join('')}</ol></div>` : ''}<ol class="pres-tp">${t.presentacions.map(p => `<li><a href="${p.pdf}" target="_blank" rel="noopener"><b>${p.nom}</b>${p.hi ? `<span>${p.hi}</span>` : ''}<span class="ocult"> (s’obre en una pestanya nova)</span></a></li>`).join('')}</ol></article>`
const portada = () => [`Taller de repàs`, llibreta(
  `<header class="titol"><h1 tabindex="-1">Taller de repàs</h1><p>${S.nom} · ${S.titol}</p></header><h2 class="subt">Què necessites?${fletxa('c')}</h2><ul class="apartats">${[0, 1, 2, 3, 4, 6, 5].map(i => entrada(APARTATS[i])).join('')}</ul>`,
  `<h2 class="subt">Què estàs estudiant?</h2><p class="que-tp">Aquí tens les presentacions que hem fet a classe. ${S.temes.length > 1 ? 'Busca el teu tema i clica' : 'Clica'} la que vulguis repassar.</p>${S.temes.map(temaPortada).join('')}`, 'portada') + `<div class="escriptori" aria-hidden="true">${lloc('boligrafs.png')}</div>`]

/* ---------- Interior dels set apartats ---------- */
const camp = (n, c) => `<label>${n}<input type="text" autocomplete="off" class="${c || ''}"></label>`
const qui = () => `<div class="dades-alumne">${camp('Nom')}${camp('Cognoms')}<label>Grup<select><option>Tria’l</option></select></label></div>`
const cap = (a, text) => `<header class="cap-ap">${lloc(a.id + '.png')}<div><h1 tabindex="-1">${a.nom}</h1>${vermell(a)}<p class="llarg">${text}</p></div></header>`
const filtre = (l, c) => `<div class="cerca"><label class="gran">${l}<input type="search" autocomplete="off" placeholder=" "></label><label>Tema<select><option>Tots els temes</option>${S.temes.map(t => `<option>${t.nom}</option>`).join('')}</select></label></div>`
/* Text de la professora sobre els apunts voluntaris */
const notaD = (l = 'D') => `<section class="lletra-sec"><b class="gran-lletra">${l}</b><div><h2 class="subt">Vols millorar la teva qualificació?</h2><div class="nota-profe llarg">${['Pots elaborar <b>voluntàriament</b> esquemes, resums, mapes conceptuals o apunts visuals per preparar la prova.', 'Els materials han de ser d’elaboració pròpia, estar escrits a mà a la llibreta i demostrar que has entès els continguts treballats.', 'Fes-ne una fotografia i lliura-la al Classroom.', 'La qualitat d’aquests materials es tindrà en compte en els arrodoniments de la qualificació.', 'Es valorarà especialment la selecció de les idees principals, la correcció dels continguts, la capacitat de síntesi i l’organització de la informació. No cal saber dibuixar bé per fer uns bons apunts.'].map(x => `<p>${x}</p>`).join('')}</div></div></section>`
const INT = {
ludoteca: a => [
  `${cap(a, 'Un joc per a cada tema. El pots repetir tantes vegades com vulguis: compta la millor nota.')}${lloc('ludoteca-passatemps.png', 'ample')}<div class="apunt"><h2>Com funciona?</h2><ol><li>Escriu el teu nom i tria el grup.</li><li>Juga fins al final.</li><li>Clica <b>Finalitza i envia</b>.</li></ol></div>`,
  `${mostra('Encara no hi ha cap joc')}<article class="joc"><h2>Títol del joc</h2><p class="fets"><span>Tema</span><span>Uns … minuts</span></p>
  <dl class="llarg"><dt>Objectiu</dt><dd>Què repassaràs amb aquest joc, en una frase.</dd><dt>Instruccions</dt><dd>Dues o tres frases curtes.</dd></dl>${qui()}<button class="boto" type="button" disabled>Comença</button></article>
  <div class="despres">${clau()}<div><h2 class="subt">Quan acabis</h2><ul class="llarg"><li>Veuràs la nota sobre 10.</li><li>T’explicarà els errors, un per un.</li><li>Et confirmarà que la nota s’ha desat.</li><li>Podràs tornar-hi a jugar.</li></ul></div></div>`, 'quadricula'],
atles: a => [
  `${cap(a, 'Mapes, esquemes i làmines per consultar. Amplia-les i mou-les amb el ratolí o amb el dit.')}
  <figure class="visor"><div class="tela" tabindex="0" role="group" aria-label="Làmina. Amb + i − canvies la mida i amb les fletxes la mous."><div class="mapa">${lloc('atles-instruments.png')}</div></div>
  <figcaption><button type="button" data-zoom="-1" aria-label="Redueix">−</button><output>100 %</output><button type="button" data-zoom="1" aria-label="Amplia">+</button><button type="button" data-zoom="0">Mida inicial</button></figcaption></figure>`,
  `${mostra()}<article class="lamina"><h2>Títol de la làmina</h2><p class="llarg">Aquí hi haurà una explicació breu: què s’hi veu i en què t’has de fixar.</p>
  <dl class="llegenda"><dt><i class="s-groc"></i></dt><dd>Llegenda, si cal</dd><dt><i class="s-blau"></i></dt><dd>Llegenda, si cal</dd></dl>
  <dl class="llarg dades"><dt>Tema</dt><dd>Nom del tema</dd><dt>Presentació</dt><dd>Nom de la presentació, diapositiva …</dd></dl><p>${fletxa()}<span class="enllac-fals">Obre la presentació original</span></p></article>
  <h2 class="subt">Què hi trobaràs</h2><ul class="pestanyetes">${['Mapes', 'Esquemes', 'Línies del temps', 'Arbres genealògics', 'Taules', 'Infografies', 'Art i arquitectura'].map(x => `<li>${x}</li>`).join('')}</ul>
  <h2 class="subt">Ja disponible</h2>${materials('atles').map(material).join('')}`, 'quadricula'],
diccionari: a => [
  `${cap(a, 'Busca una paraula o practica amb les targetes. Marca les que ja domines.')}${filtre('Busca una paraula')}
  <div class="entrades">${mostra()}${['A', 'B'].map(l => `<section><h2 class="lletra">${l}</h2><article><h3>Terme</h3><p class="llarg">Definició breu, amb paraules senzilles.</p><p class="exemple llarg"><b>Exemple:</b> una frase amb la paraula.</p><p class="relacio">${fletxa()}<span>Concepte relacionat</span></p><label class="marca"><input type="checkbox"> Ja el domino</label></article></section>`).join('')}</div>`,
  `<h2 class="subt">Practica amb targetes</h2><p class="llarg">Pensa què vol dir i gira la targeta.</p><button type="button" class="targeta" aria-pressed="false"><span class="cara">Terme</span><span class="cara darrere" aria-hidden="true">Definició breu, amb paraules senzilles.</span></button>
  <div class="accions"><button type="button" class="boto clar">L’he de repassar</button><button type="button" class="boto">Ja el domino</button></div>
  <div class="apunt"><p>Pots practicar totes les paraules o només les que et falten.</p></div>
  <nav class="abecedari" aria-label="Índex alfabètic"><ul>${[...'ABCDEFGHIJLMNOPRSTUV'].map((l, i) => `<li><a href="#diccionari" data-lletra="${l}" ${i > 1 ? 'aria-disabled="true"' : ''}>${l}</a></li>`).join('')}</ul></nav>`, ''],
prova: a => null,
sos: a => [
  `${cap(a, 'Dubtes que té molta gent, explicats amb poques paraules.')}${filtre('Busca el teu dubte')}${mostra()}
  <div class="dubtes">${['Humanisme i Renaixement són el mateix?', 'Un mecenes és un artista?', 'Per què es diu Renaixement?', 'Els protestants són cristians?'].map((d, i) => `<details ${i ? '' : 'open'}><summary>${d}</summary><div class="llarg"><p>Aquí hi haurà la resposta breu.</p><p class="exemple"><b>Exemple:</b> un exemple molt entenedor.</p><p class="relacio">${fletxa()}<span>Paraula del diccionari relacionada</span></p></div></details>`).join('')}</div>`,
  `<div class="compara"><h2 class="subt">Quan dues coses es confonen</h2><div class="dos"><div class="apunt"><h3>Concepte A</h3><p>Què és, en una frase.</p></div><div class="apunt"><h3>Concepte B</h3><p>Què és, en una frase.</p></div></div><p class="marge">${fletxa('b')} I aquí, la diferència clau.</p></div>
  <div class="apunt"><h3>No hi trobes el teu dubte?</h3><p>Apunta’l a la llibreta i pregunta-m’ho a classe.</p></div>`, ''],
preparat: a => [
  `${cap(a, 'Aquí aprendràs a preparar un examen, pas a pas.')}${mostra()}
  <section class="lletra-sec"><b class="gran-lletra">A</b><div><h2 class="subt">Què entra a la prova?</h2><div class="esquema">${clau()}<ul class="llarg">${['Continguts imprescindibles', 'Conceptes bàsics', 'Personatges i fets', 'Obres d’art, mapes i documents', 'Presentacions que cal repassar'].map(x => `<li>${x}</li>`).join('')}</ul></div></div></section>
  <section class="lletra-sec"><b class="gran-lletra">B</b><div><h2 class="subt">Què he de saber fer?</h2><ul class="domini">${[1, 2, 3].map(i => `<li><span class="llarg">Una cosa que he de saber fer</span><button type="button" data-dom>Encara no</button></li>`).join('')}</ul></div></section>`,
  `<section class="lletra-sec"><b class="gran-lletra">C</b><div><h2 class="subt">Com puc estudiar?</h2><ul class="pestanyetes">${['Esquema de claus', 'Resum', 'Mapa conceptual', 'Taula comparativa', 'Línia del temps', 'Apunts visuals', 'Targetes de memòria'].map(x => `<li>${x}</li>`).join('')}</ul><p class="llarg">Cada tècnica tindrà la seva explicació i un model per mirar.</p></div></section>
  ${notaD()}${lloc('preparat-tecniques.png', 'ample')}`, ''],
'mes-enlla': a => [
  `${cap(a, 'Curiositats, pel·lícules, museus i llocs per continuar descobrint pel teu compte.')}${lloc('mes-enlla-records.png', 'ample')}
  ${mostra()}<article class="curiositat"><h2>Títol de la curiositat</h2><p class="segell">Fet documentat</p><p class="llarg">Aquí hi haurà la història, explicada en poques línies, i d’on surt.</p></article>`,
  `<div class="album"><figure class="foto f1"><span class="buit-foto">Fotografia o cartell<i>3 : 2</i></span><figcaption>Pel·lícula, sèrie o documental<small>Durada · Edat recomanada</small></figcaption></figure>
  <figure class="foto f2"><span class="buit-foto">Fotografia del lloc<i>3 : 2</i></span><figcaption>Museu o visita virtual<small>Idioma · Durada</small></figcaption></figure>
  <article class="arrencat"><h2 class="subt">Per anar-hi amb la família</h2><p class="llarg">Nom del lloc, on és i per què val la pena.</p></article>
  <article class="curiositat dos-c"><h2>Títol del misteri</h2><p class="segell llegenda-s">Llegenda</p><p class="llarg">Què s’explicava i què en sabem de veritat.</p></article></div>`, '']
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
  return `<div class="prova-taula"><section class="full-ex"><header class="cap-ex"><div><h1 tabindex="-1">${a.nom}</h1>${vermell(a)}<p>Ciències Socials · 3r d’ESO</p><p class="fets"><span>Nom del tema</span><span>20-25 minuts, sense cronòmetre</span></p></div><div class="nota">${corregit ? cercle('vermell') + '<b>7,5</b><small>nota de mostra</small>' : '<span>Nota</span>'}</div></header>${corregit ? '' : qui()}<ol class="exercicis">${ex(0, 3)}</ol></section>
  <section class="full-ex segon">${corregit ? '' : ''}<ol class="exercicis">${ex(3, 6)}</ol>${corregit
    ? `<div class="comentari"><h2>Què has de repassar</h2><ul><li>Un contingut, amb l’enllaç a l’Atles</li><li>Una paraula, amb l’enllaç al Diccionari</li></ul></div><div class="accions"><button class="boto" type="button" data-ex="0">Fes una prova nova</button><button class="boto clar" type="button" disabled>Practica només els errors</button></div><p class="petit">Practicar els errors no canvia la nota.</p>`
    : `<div class="accions"><button class="boto" type="button" data-ex="1">Finalitza i envia</button></div><p class="petit">En aquesta mostra no s’envia res. Clica-hi per veure com queda corregida.</p>`}</section>
  <aside class="al-costat"><h2>Ja disponible</h2>${real.map(material).join('')}</aside></div>`
}

/* ---------- Navegació ---------- */
const barra = (a, t) => `<header class="barra"><nav aria-label="On soc"><a href="${S.museu}">Museu</a><a href="${S.tornar}">${S.nom}</a>${a || t ? '<a href="#">Taller de repàs</a>' : '<b>Taller de repàs</b>'}</nav><button type="button" class="lletra-b" aria-pressed="${document.documentElement.classList.contains('lletra-clara')}">Lletra més clara</button></header>`
const separadors = (a, t) => `<nav class="separadors" aria-label="Apartats"><ul>${APARTATS.map(x => `<li><a class="s" href="#${x.id}${t ? '/tema/' + t.id : ''}" ${x === a ? 'aria-current="page"' : ''}>${x.nom}</a></li>`).join('')}</ul></nav>`
const triaTema = (a, t) => S.temes.length < 2 ? '' : `<nav class="tria-tema" aria-label="Tema"><span>Tema:</span><a href="#${a ? a.id : ''}" ${t ? '' : 'aria-current="page"'}>${a ? 'Tots' : 'Tots els temes'}</a>${S.temes.map(x => `<a href="#${a ? a.id + '/' : ''}tema/${x.id}" ${x === t ? 'aria-current="page"' : ''}>${x.nom}</a>`).join('')}</nav>`

function visita() {
  document.documentElement.classList.remove('atles-obert')
  const [x, y, z] = decodeURIComponent(location.hash.slice(1)).split('/')
  if (x && !ap(x) && x !== 'tema' && S.dades && S.dades.atles) return location.replace('#atles/' + x)   // adreces curtes, com #italia-1494
  if (x === 'tema') return location.replace('#')   // els temes ja no tenen pàgina pròpia: tot és a la portada
  const a = ap(x), t = tema(y === 'tema' ? z : ''); let titol, cos, menu = ''
  if (a && S.pagines && S.pagines[a.id]) return location.replace(S.pagines[a.id])   // apartats amb pàgina pròpia, com la prova
  if (a && S.dades && S.dades[a.id]) {
    const peces = decodeURIComponent(location.hash.slice(1)).split('/').slice(1), n = ++tanda
    if (viu && viu.id === a.id && document.contains(viu.arrel)) return viu.ves(peces)
    return carrega(S.dades[a.id]).then(() => { if (n !== tanda) return
      document.body.className = 'dins'
      arrel.innerHTML = barra(a, t) + `<main>${separadors(a, t)}<div class="ext ext-${a.id}"></div></main>`; connecta(a)
      viu = EXT[a.id]({ S, a, t, arrel: $('.ext'), llibreta, lloc, fletxa, dibuix, material, materials, omple, titol: x => document.title = x + ' · ' + S.nom }); viu.id = a.id; viu.arrel = $('.ext')
      viu.ves(peces); scrollTo(0, 0); if (visita.feta) $('h1').focus({ preventScroll: true }); visita.feta = true })
  }
  tanda++; viu = null
  if (a && (t || !MOSTRA)) {      // un apartat, sencer o d'un tema: només el que hi ha de veritat
    const r = materials(a.id, t && t.id); titol = a.nom + (t ? ' · ' + t.nom : '')
    menu = separadors(a, t) + triaTema(a, t)
    const nota = a.id === 'preparat' ? notaD('').replace('<b class="gran-lletra"></b>', '').replace('lletra-sec', 'nota-sola') : ''
    const pres = (t ? [t] : S.temes).map(x => `${t ? '' : `<h3 class="de-tema">${x.nom}</h3>`}<ol class="presentacions">${x.presentacions.map(p => `<li><a href="${p.pdf}" target="_blank" rel="noopener">${p.nom}</a></li>`).join('')}</ol>`).join('')
    const extra = S.tinta && !t && ({ludoteca:"ludoteca-passatemps",atles:"atles-instruments",preparat:"preparat-tecniques","mes-enlla":"mes-enlla-records"})[a.id]
    const jocs = a.id === 'ludoteca' && S.ludoteca && S.ludoteca.filter(x => !t || x.bloc === t.id)
    if (jocs && jocs.length) {   // la Ludoteca té temes propis i cada tema, els seus jocs
      const fitxa = x => `<article class="tema-joc"><img src="${S.tinta}${x.dib}.webp" alt="" onerror="this.parentNode.classList.add('sense-dib');this.remove()"><div><h2><mark style="--s:${x.color}">${x.nom}</mark></h2><ul>${x.jocs.map(n => `<li>${n}</li>`).join('')}</ul><a class="boto" href="ludoteca.html#${x.id}">Obre els jocs ${x.de}</a></div></article>`
      cos = llibreta(`<header class="cap-ap">${lloc(a.id + '.png')}<div><h1 tabindex="-1">${a.nom}</h1><p>${a.frase}</p>${vermell(a)}</div></header>${fitxa(jocs[0])}${jocs.length > 2 ? fitxa(jocs[1]) : ''}`,
        `${jocs.slice(jocs.length > 2 ? 2 : 1).map(fitxa).join('')}<aside class="postit pi-groc com-joc"><p>${S.ludoteca.length > 1 ? 'Cada tema té quatre jocs.' : 'Hi ha quatre jocs, un per a cada punt del tema.'} Fes tots els jocs a casa, abans del dia de l’examen. Completa els tres nivells de cada joc: <b>Principiant</b>, <b>Avançat</b> i <b>Expert</b>. Pots repetir les partides.</p><p class="obl">${vermell(a)}</p>
        <p><u>Quant val?</u> Cada partida té quatre preguntes i val 10 punts: 2,5 per cada encert. Compta la millor nota de cada nivell.${S.pesRepas ? ` El repàs val un <b class="pes">${S.pesRepas}</b> de la sala. La Ludoteca val un 10 % i el simulacre, un 5 %. <a href="${S.museu}guia/#p6">Mira-ho a la Guia del visitant</a>` : ''}</p><p><u>Què em falta?</u> Entra a cada tema i busca els nivells que encara no tenen nota.</p></aside>`, 'ludo')
    } else
    cos = llibreta(`<header class="cap-ap">${lloc(a.id + '.png')}<div>${t ? `<p class="mida-petita">${t.nom}</p>` : ''}<h1 tabindex="-1">${a.nom}</h1><p>${a.frase}</p>${r.length || !a.obligatori || !t ? vermell(a) : ''}</div></header>${r.map(material).join('')}${nota || (r.length ? '' : `<p class="preparant">${PREPARANT}</p>`)}${extra ? lloc(extra + ".png", "vinyeta") : ""}${MOSTRA ? `<p class="marge">${fletxa()}<a href="#${a.id}">Mira com serà aquest apartat per dins</a></p>` : ''}`,
      `${t ? `<div class="amb-dibuix parella">${t.dibuixos.slice(0, 2).filter(n => IMG[n]).map(n => dibuix(n)).join('')}</div>` : ''}<h2 class="subt">Repassa amb les presentacions</h2>${pres}`)
  } else if (a) { titol = a.nom; menu = separadors(a) + triaTema(a)
    if (a.id === 'prova') cos = examen(a, false); else { const [e, d, c] = INT[a.id](a); cos = llibreta(e, d, 'int int-' + a.id + ' ' + (c || 'ratllat-full')) }
  } else [titol, cos] = portada()
  document.title = titol + ' · ' + S.nom
  document.body.className = a ? 'dins' : 'a-portada'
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


