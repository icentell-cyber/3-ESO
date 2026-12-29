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
      { id: 'edat-mitjana', nom: 'Repàs: l’edat mitjana' },
      { id: 'nova-epoca', nom: 'El naixement d’una nova època' },
      { id: 'humanisme', nom: 'L’humanisme' },
      { id: 'art-renaixement', nom: 'L’art del Renaixement' }
    ] },
    { nom: 'La guerra dels pamflets', temes: [
      { id: 'reforma', nom: 'La crisi de l’Església i la Reforma' },
      { id: 'europa-dividida', nom: 'Una Europa dividida' },
      { id: 'contrareforma', nom: 'La Contrareforma i els conflictes religiosos' }
    ] }
  ]
})
