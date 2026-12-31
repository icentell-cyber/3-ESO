/* SALA 1 · temes, presentacions i imatges del Taller de repàs.
   Per fer una altra sala, copia aquest fitxer i canvia'n les dades. Un tema és un bloc complet i pot tenir les presentacions que calgui. */
Quadern.sala({
  id: 'sala-1', tinta: 'imatges/tinta/', nom: 'Sala 1', titol: 'Qui fa circular les idees?', tornar: '../#top', museu: '../../',
  temes: [
    { id: 'humanisme-renaixement', nom: 'Humanisme i Renaixement', color: 'rosa', bloc: '../#crims',
      paraules: ['mecenes', 'llibres', 'impremta', 'ciència', 'cúpules', 'estàtues'],
      dibuixos: ['cupula-florencia.png', 'ornitopter.png', 'david.png', 'impremta-gutenberg.png', 'erasme.png', 'arquitectura-renaixentista.png'],
      presentacions: [
        { nom: 'El naixement d’una nova època', pdf: '../crims/01-presentacio-naixement-nova-epoca.pdf' },
        { nom: 'L’humanisme', pdf: '../crims/02-presentacio-humanisme.pdf' },
        { nom: 'L’art del Renaixement', pdf: '../crims/03-presentacio-art-renaixement.pdf' } ] },
    { id: 'reforma-contrareforma', nom: 'Reforma i Contrareforma', color: 'blau', bloc: '../#pamflets',
      paraules: ['indulgències', 'Martí Luter', 'calvinistes', 'anglicans', 'concili de Trento', 'jesuïtes'],
      dibuixos: ['marti-luter.png', 'biblia.png', 'noranta-cinc-tesis.png', 'impremta-pamflets.png', 'vatica.png', 'concili-trento.png'],
      presentacions: [
        { nom: 'La crisi de l’Església i la Reforma', pdf: '../pamflets/01-presentacio-crisi-esglesia-reforma.pdf' },
        { nom: 'Una Europa dividida', pdf: '../pamflets/02-presentacio-europa-dividida.pdf' },
        { nom: 'La Contrareforma i els conflictes religiosos', pdf: '../pamflets/03-presentacio-contrareforma.pdf' } ] }
  ],
  // Temes de la Ludoteca. Les preguntes són a la carpeta «ludoteca».
  ludoteca: [
    { id: 'humanisme', nom: 'Humanisme', de: 'd’Humanisme', bloc: 'humanisme-renaixement', color: '#ffc1bf', dib: 'erasme', jocs: ['Qui ho signaria?', 'Apunts enverinats', 'La lupa del filòleg', 'Cartes sense data'] },
    { id: 'renaixement', nom: 'Renaixement', de: 'del Renaixement', bloc: 'humanisme-renaixement', color: '#ffe27a', dib: 'cupula-florencia', jocs: ['Intrigues de palau', 'La guia que s’equivoca', 'Ull de taller', 'Cartes sense data'] },
    { id: 'reforma', nom: 'Reforma', de: 'de la Reforma', bloc: 'reforma-contrareforma', color: '#aae2e2', dib: 'marti-luter', jocs: ['Veus de la plaça', 'El pamflet trampós', 'Gravats sota la lupa', 'Cartes sense data'] },
    { id: 'contrareforma', nom: 'Contrareforma', de: 'de la Contrareforma', bloc: 'reforma-contrareforma', color: '#c3e6bd', dib: 'concili-trento', jocs: ['Dins del concili', 'L’expedient manipulat', 'Proves davant del tribunal', 'Cartes sense data'] }
  ],
  // Materials que ja hi ha publicats al taller. Cadascun surt sol al seu apartat i al seu tema.
  recursos: [
    { id: 'repas-contrareforma', apartat: 'prova', tema: 'reforma-contrareforma', titol: 'Repàs digital: et rendeixes?', descripcio: 'La Contrareforma en tres reptes. Uns 10 minuts.', enllac: '../pamflets/03-repas.html', boto: 'Comença' },
    { id: 'presentacio-edat-mitjana', apartat: 'atles', tema: null, titol: 'Repàs: l’edat mitjana', descripcio: 'Presentació per recordar què va passar abans del Renaixement.', enllac: '../crims/00-presentacio-repas-edat-mitjana.pdf', boto: 'Obre la presentació' }
  ]
})
Quadern.imatges('sala-1/taller/imatges/temes/humanisme-renaixement/', {
  'cupula-florencia.png': { peu: 'Santa Maria del Fiore, Florència', mida: [1024, 1536], fons: 't', alt: 'Dibuix de la cúpula de Santa Maria del Fiore, a Florència', on: 'Portada i pàgina del tema', que: 'Cúpula de Brunelleschi de Santa Maria del Fiore (Florència), amb la llanterna, vista des de fora. Esbós d’arquitecte a tinta negra, amb unes quantes línies de construcció en vermell fi.' },
  'ornitopter.png': { peu: 'Ornitòpter, Leonardo da Vinci', mida: [1024, 1024], fons: 't', alt: 'Esbós de la màquina voladora de Leonardo', on: 'Portada i pàgina del tema', que: 'Esbós de l’ornitòpter de Leonardo a tinta sèpia.' },
  'david.png': { peu: 'David, Miquel Àngel', mida: [1024, 1536], fons: 't', alt: 'Esbós del David de Miquel Àngel', on: 'Portada i pàgina del tema', que: 'Esbós a tinta del bust i les espatlles del David de Miquel Àngel, de tres quarts, amb ombrejat de línies.' },
  'impremta-gutenberg.png': { peu: 'La impremta de Gutenberg', mida: [1024, 1024], fons: 't', alt: 'Dibuix d’una impremta de tipus mòbils', on: 'Pàgina del tema', que: 'Premsa de fusta del segle XV amb el cargol, la palanca i fulls penjats per assecar. Sense text llegible. Tinta negra.' },
  'erasme.png': { peu: 'Erasme de Rotterdam', mida: [1536, 1024], fons: 't', alt: 'Erasme de Rotterdam escrivint', on: 'Pàgina del tema', que: 'Erasme escrivint amb ploma, inspirat en Holbein.' },
  'arquitectura-renaixentista.png': { peu: 'Columnes, arcs i frontó', mida: [1536, 1024], fons: 't', alt: 'Façana renaixentista amb columnes, arcs i frontó', on: 'Pàgina del tema', que: 'Façana renaixentista genèrica amb columnes, arcs de mig punt i frontó, dibuixada com un alçat d’arquitecte a tinta, amb línies de proporció. Sense text.' }
})
Quadern.imatges('sala-1/taller/imatges/temes/reforma-contrareforma/', {
  'marti-luter.png': { peu: 'Martí Luter', mida: [1024, 1536], fons: 't', alt: 'Retrat de Martí Luter a tinta', on: 'Portada i pàgina del tema', que: 'Retrat a tinta de Martí Luter amb hàbit de monjo, basat en els retrats de Lucas Cranach, amb ombrejat de línies.' },
  'biblia.png': { peu: 'Una Bíblia', mida: [1024, 1024], fons: 't', alt: 'Bíblia antiga oberta', on: 'Portada i pàgina del tema', que: 'Bíblia gran del segle XVI, oberta, amb tanques metàl·liques i una cinta. Les línies de text són ratlles. Tinta negra.' },
  'noranta-cinc-tesis.png': { peu: 'Les 95 tesis', mida: [1024, 1536], fons: 't', alt: 'Full de les 95 tesis clavat en una porta', on: 'Portada i pàgina del tema', que: 'Full gran clavat amb un clau en una porta de fusta d’església. El text són ratlles, sense lletres llegibles. Tinta negra.' },
  'impremta-pamflets.png': { peu: 'Una impremta de pamflets', mida: [1024, 1024], fons: 't', alt: 'Impremta que fa pamflets', on: 'Pàgina del tema', que: 'Taller d’impremta del segle XVI amb una pila de pamflets acabats de fer i un full que surt de la premsa. Sense text llegible. Tinta negra.' },
  'vatica.png': { peu: 'Sant Pere del Vaticà', mida: [1536, 1024], fons: 't', alt: 'Basílica de Sant Pere, al Vaticà', on: 'Pàgina del tema', que: 'Basílica de Sant Pere del Vaticà amb la cúpula, vista de cara. Esbós d’arquitecte a tinta negra, amb línies de construcció. Sense text.' },
  'concili-trento.png': { peu: 'El concili de Trento', mida: [1536, 1024], fons: 't', alt: 'Sessió del concili de Trento', on: 'Pàgina del tema', que: 'Assemblea de bisbes asseguts en semicercle dins d’una església, inspirada en els gravats del segle XVI del concili de Trento. Sense text. Tinta negra.' }
})
