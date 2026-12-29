/* Dades de la sala. Per fer el taller d'una altra sala, copia la carpeta «taller» i canvia aquest fitxer i els de «continguts».
   Els temes són els de les presentacions de la Sala 1. L'id de cada tema (en minúscules i sense accents) és el que s'escriu a les fitxes. */
Taller.sala({
  id: 'sala-1',
  nom: 'Sala 1',
  tornar: '../#top',
  museu: '../../',
  obra: {
    imatge: '../../recursos/taller/imatges/sant-jeroni.webp',
    alt: 'Un savi vestit de vermell llegeix al seu estudi de fusta, envoltat de prestatges amb llibres',
    titol: 'Sant Jeroni al seu estudi',
    peu: 'Antonello da Messina, cap a 1475. National Gallery, Londres.'
  },
  // Els apartats obligatoris compten per a nota. Per a una excepció, posa «obligatori: false» (o true) a la fitxa del recurs.
  apartats: {
    ludoteca: { obligatori: true },
    prova: { obligatori: true }
  },
  blocs: [
    { nom: 'Crims del Renaixement', temes: [
      { id: 'edat-mitjana', nom: 'Repàs: l’edat mitjana',
        imatge: 'imatges/edat-mitjana.webp', obra: 'Breviari Grimani', peu: '(detall), cap a 1510-1520. Biblioteca Marciana, Venècia.' },
      { id: 'nova-epoca', nom: 'El naixement d’una nova època',
        imatge: 'imatges/nova-epoca.webp', obra: 'El canvista i la seva dona', peu: 'Quentin Massys, 1514. Museu del Louvre, París.' },
      { id: 'humanisme', nom: 'L’humanisme',
        imatge: 'imatges/humanisme.webp', obra: 'Home de Vitruvi', peu: 'Leonardo da Vinci, cap a 1490. Gallerie dell’Accademia, Venècia.' },
      { id: 'art-renaixement', nom: 'L’art del Renaixement',
        imatge: 'imatges/art-renaixement.webp', obra: 'La Gioconda', peu: 'Leonardo da Vinci, cap a 1503-1519. Museu del Louvre, París.' }
    ] },
    { nom: 'La guerra dels pamflets', temes: [
      { id: 'reforma', nom: 'La crisi de l’Església i la Reforma',
        imatge: 'imatges/reforma.webp', obra: 'Martí Luter', peu: '(detall), Lucas Cranach el Vell, 1528. Veste Coburg, Coburg.' },
      { id: 'europa-dividida', nom: 'Una Europa dividida',
        imatge: 'imatges/europa-dividida.webp', obra: 'Enric VIII', peu: '(detall), còpia d’un mural de Hans Holbein el Jove, cap a 1537-1547. Walker Art Gallery, Liverpool.' },
      { id: 'contrareforma', nom: 'La Contrareforma i els conflictes religiosos',
        imatge: 'imatges/contrareforma.webp', obra: 'Retrat del papa Pau III', peu: '(detall), Ticià, 1543. Museo di Capodimonte, Nàpols.' }
    ] }
  ]
})
