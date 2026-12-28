/* EXPEDIENT 01 — MORT SOTA LA CÚPULA
   Tots els textos i imatges de l'expedient són en aquest fitxer.
   Textos: on hi ha «null» o una llista buida, la web mostra «Pendent d'incorporar».
   Imatges: es desen a la carpeta «imatges» amb el nom indicat i s'afegeix el nom a la llista IMATGES_LLESTES.
   Com s'omple cada apartat: vegeu LLEGEIX-ME.md, a la carpeta «casos».
   ATENCIÓ: el fitxer és públic. No hi escriviu mai la solució ni comentaris sobre quines proves són decisives. */
const IMATGES_LLESTES = [
  "victima-matteo-bellandi.jpg",
  "escena-crim.jpg",
  "sospitosa-beatrice-neri.jpg",
  "sospitos-lorenzo-bellandi.jpg",
  "sospitos-giuliano-ferri.jpg",
  "sospitos-tommaso-ricci.jpg",
  "testimoni-brunelleschi.jpg",
  "testimoni-ghiberti.jpg",
  "testimoni-alberti.jpg",
  "p1-carta.jpg",
  "p2-esborrany.jpg",
  "p3-registre-pagaments.jpg",
  "p4-mostrari-marques.jpg",
  "p5-full-estripat.jpg",
  "p6-registre-vigilant.jpg",
  "p7-inventari.jpg"
]

const img = (fitxer, proporcio, alt, peu = '') => ({ src: 'imatges/' + fitxer, fitxer, proporcio, alt, peu, llest: IMATGES_LLESTES.includes(fitxer) })

const CAS = {
  num: '01',
  titol: 'Mort sota la cúpula',
  ciutat: 'Florència',
  estat: 'Cas obert',
  foto: { src: '../../imatges/exp-01.jpg', alt: 'La cúpula de Santa Maria del Fiore, a Florència, en blanc i negre', nota: 'Santa Maria del Fiore', llest: true },
  fitxa: [
    ['Ciutat', 'Florència'],
    ['Data del descobriment', '17 d’octubre de 1438'],
    ['Víctima', 'Matteo Bellandi'],
    ['Edat', '46 anys'],
    ['Professió', 'Responsable de la revisió de factures dels proveïdors'],
    ['Lloc del crim', 'Magatzem dels comptes de les obres de Santa Maria del Fiore']
  ],
  carpetes: [
    { id: 'escena', num: '01', titol: 'L’escena del crim', objecte: 'carpeta',
      documents: [
        { id: 'informe', nom: 'Informe policial', tipus: 'document', paper: 'mecanografiat', imatges: [img('informe-policial.jpg', '3:4', 'Informe policial')], text: null },
        { id: 'victima', nom: 'Fitxa de la víctima', tipus: 'fitxa', titol: 'Matteo Bellandi', retrat: img('victima-matteo-bellandi.jpg', '4:5', 'Retrat de Matteo Bellandi'),
          dades: [['Nom', 'Matteo Bellandi'], ['Edat', '46 anys'], ['Professió', 'Responsable de la revisió de factures dels proveïdors'], ['Ciutat', 'Florència']], text: null },
        { id: 'reconstruccio', nom: 'Reconstrucció de l’escena', tipus: 'document', paper: 'mecanografiat',
          imatges: [img('escena-crim.jpg', '3:2', 'Escena del crim: el magatzem dels comptes', 'Reconstrucció fictícia · Florència, 1438')], text: null },
        { id: 'elements', nom: 'Elements que cal investigar', tipus: 'llista', paper: 'mecanografiat', elements: [] }
      ] },
    { id: 'sospitosos', num: '02', titol: 'Els sospitosos', objecte: 'fitxes',
      documents: [
        { id: 'beatrice-neri', nom: 'Beatrice Neri', tipus: 'fitxa', retrat: img('sospitosa-beatrice-neri.jpg', '4:5', 'Retrat de Beatrice Neri'), dades: [['Nom', 'Beatrice Neri'], ['Edat', '41 anys'], ['Relació amb la víctima', null]], interrogatori: [] },
        { id: 'lorenzo-bellandi', nom: 'Lorenzo Bellandi', tipus: 'fitxa', retrat: img('sospitos-lorenzo-bellandi.jpg', '4:5', 'Retrat de Lorenzo Bellandi'), dades: [['Nom', 'Lorenzo Bellandi'], ['Edat', '39 anys'], ['Relació amb la víctima', null]], interrogatori: [] },
        { id: 'giuliano-ferri', nom: 'Giuliano Ferri', tipus: 'fitxa', retrat: img('sospitos-giuliano-ferri.jpg', '4:5', 'Retrat de Giuliano Ferri'), dades: [['Nom', 'Giuliano Ferri'], ['Edat', '42 anys'], ['Relació amb la víctima', null]], interrogatori: [] },
        { id: 'tommaso-ricci', nom: 'Tommaso Ricci', tipus: 'fitxa', retrat: img('sospitos-tommaso-ricci.jpg', '4:5', 'Retrat de Tommaso Ricci'), dades: [['Nom', 'Tommaso Ricci'], ['Edat', '24 anys'], ['Relació amb la víctima', null]], interrogatori: [] }
      ] },
    { id: 'testimonis', num: '03', titol: 'Els testimonis històrics', objecte: 'retrats',
      avis: 'Els retrats i les entrevistes són recreacions amb finalitat educativa.',
      documents: [
        { id: 'brunelleschi', nom: 'Filippo Brunelleschi', tipus: 'fitxa', retrat: img('testimoni-brunelleschi.jpg', '4:5', 'Retrat de Filippo Brunelleschi'), dades: [['Nom', 'Filippo Brunelleschi']], interrogatori: [], recerca: [] },
        { id: 'ghiberti', nom: 'Lorenzo Ghiberti', tipus: 'fitxa', retrat: img('testimoni-ghiberti.jpg', '4:5', 'Retrat de Lorenzo Ghiberti'), dades: [['Nom', 'Lorenzo Ghiberti']], interrogatori: [], recerca: [] },
        { id: 'alberti', nom: 'Leon Battista Alberti', tipus: 'fitxa', retrat: img('testimoni-alberti.jpg', '4:5', 'Retrat de Leon Battista Alberti'), dades: [['Nom', 'Leon Battista Alberti']], interrogatori: [], recerca: [] }
      ] },
    { id: 'proves', num: '04', titol: 'Les proves', objecte: 'sobre',
      documents: [
        { id: 'p1', codi: 'P1', nom: 'Una carta plegada dins el llibre de família', tipus: 'document', paper: 'carta', imatges: [img('p1-carta.jpg', '3:2', 'Carta plegada', 'P1 · Carta plegada')], text: null },
        { id: 'p2', codi: 'P2', nom: 'Un esborrany sense enviar', tipus: 'document', paper: 'esborrany', imatges: [img('p2-esborrany.jpg', '3:2', 'Esborrany sense enviar', 'P2 · Esborrany sense enviar')], text: null },
        { id: 'p3', codi: 'P3', nom: 'Còpia del registre de pagaments', tipus: 'document', paper: 'registre', imatges: [img('p3-registre-pagaments.jpg', '3:2', 'Còpia del registre de pagaments', 'P3 · Còpia del registre de pagaments')], text: null },
        { id: 'p4', codi: 'P4', nom: 'Mostrari de marques dels tallers', tipus: 'document', paper: 'mostrari', imatges: [img('p4-mostrari-marques.jpg', '3:2', 'Mostrari de marques dels tallers', 'P4 · Mostrari de marques dels tallers')], text: null },
        { id: 'p5', codi: 'P5', nom: 'El full estripat', tipus: 'document', paper: 'estripat', imatges: [img('p5-full-estripat.jpg', '3:2', 'Full estripat', 'P5 · Full estripat')], text: null },
        { id: 'p6', codi: 'P6', nom: 'Registre del vigilant', tipus: 'document', paper: 'quadern', imatges: [img('p6-registre-vigilant.jpg', '3:2', 'Registre del vigilant', 'P6 · Registre del vigilant')], text: null },
        { id: 'p7', codi: 'P7', nom: 'Inventari de l’escorcoll', tipus: 'document', paper: 'inventari', imatges: [img('p7-inventari.jpg', '3:2', 'Inventari de l’escorcoll', 'P7 · Inventari de l’escorcoll')], text: null }
      ] },
    { id: 'arxiu', num: '05', titol: 'L’arxiu històric', objecte: 'llibre',
      documents: [
        { id: 'della-pittura', nom: 'El pròleg de «Della pittura»', autor: 'Leon Battista Alberti', tipus: 'document', paper: 'antic', imatges: [img('della-pittura.jpg', '3:4', 'Pròleg de Della pittura')], text: null },
        { id: 'cupula', nom: 'La cúpula de Santa Maria del Fiore i la seva llanterna', tipus: 'obra', text: null,
          imatges: [img('cupula.jpg', '3:4', 'La cúpula de Santa Maria del Fiore', 'La cúpula'), img('llanterna.jpg', '3:4', 'La llanterna de la cúpula', 'La llanterna')] },
        { id: 'portes', nom: 'Les portes del baptisteri de Florència', autor: 'Lorenzo Ghiberti', tipus: 'obra', text: null,
          imatges: [img('portes-baptisteri.jpg', '2:3', 'Portes del baptisteri de Florència', 'Les portes del baptisteri')] },
        { id: 'trinitat', nom: 'La Trinitat', autor: 'Masaccio', tipus: 'obra', text: null,
          imatges: [img('trinitat.jpg', '1:2', 'La Trinitat de Masaccio', 'La Trinitat')] }
      ] },
    { id: 'acusacio', num: '06', titol: 'Prepareu l’acusació', objecte: 'tribunal',
      documents: [
        { id: 'preguntes', nom: 'Preguntes per al judici', tipus: 'llista', paper: 'mecanografiat', numerada: true, elements: [], nota: 'Responeu les preguntes a la llibreta i prepareu l’acusació amb Canva.' }
      ] }
  ],
  credits: ['Cúpula de la portada: fotografia del segle XIX, Rijksmuseum. CC0.', 'Retrats i escena del crim recreats amb IA. Les proves P1–P7 són documents ficticis del joc.']
}
