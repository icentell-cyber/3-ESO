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
  // L'habitació de la portada. Les zones diuen on és cada cosa dins la imatge, en percentatges: esquerra, dalt, amplada, alçada.
  // Una sala sense «escena» fa servir la portada de prestatges.
  escena: {
    carpeta: 'imatges/',
    lleixes: [[59.3, 36.6, 17.75, 21.55], [78.1, 36.6, 17.75, 21.55]],
    zones: {
      'ludoteca': [1.71, 21.1, 12.22, 13.41],
      'ludoteca-et': [1.38, 35.46, 13.07, 5.69],
      'atles': [15.84, 21.1, 12.22, 13.41],
      'atles-et': [15.48, 35.46, 13.07, 5.69],
      'diccionari': [29.98, 21.1, 12.22, 13.41],
      'diccionari-et': [29.58, 35.46, 13.07, 5.69],
      'prova': [44.11, 21.1, 12.22, 13.41],
      'prova-et': [43.68, 35.46, 13.07, 5.69],
      'sos': [8.78, 42.89, 12.22, 13.41],
      'sos-et': [8.43, 57.2, 13.07, 5.69],
      'preparat': [22.91, 42.89, 12.22, 13.41],
      'preparat-et': [22.53, 57.2, 13.07, 5.69],
      'mes-enlla': [37.04, 42.89, 12.22, 13.41],
      'mes-enlla-et': [36.63, 57.2, 13.07, 5.69],
      'fris': [59.13, 10, 37.16, 4.44],
      'edat-mitjana-ll': [59.86, 37.42, 3.34, 17.86],
      'nova-epoca-ll': [63.24, 37.42, 3.34, 17.86],
      'humanisme-ll': [69.92, 37.42, 3.34, 17.86],
      'art-renaixement-ll': [73.3, 37.42, 3.34, 17.86],
      'reforma-ll': [78.46, 37.42, 3.34, 17.86],
      'europa-dividida-ll': [81.84, 37.42, 3.34, 17.86],
      'contrareforma-ll': [91.89, 37.42, 3.34, 17.86],
      'bloc-1': [60.26, 55.61, 16.32, 2.41],
      'bloc-2': [79.01, 55.61, 16.32, 2.41],
      'titol': [2.2, 9.17, 53.07, 11.25]
    }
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
      { id: 'reforma', nom: 'La crisi de l’Església i la Reforma', llom: 'La Reforma',
        imatge: 'imatges/reforma.webp', obra: 'Martí Luter', peu: '(detall), Lucas Cranach el Vell, 1528. Veste Coburg, Coburg.' },
      { id: 'europa-dividida', nom: 'Una Europa dividida',
        imatge: 'imatges/europa-dividida.webp', obra: 'Enric VIII', peu: '(detall), còpia d’un mural de Hans Holbein el Jove, cap a 1537-1547. Walker Art Gallery, Liverpool.' },
      { id: 'contrareforma', nom: 'La Contrareforma i els conflictes religiosos', llom: 'La Contrareforma',
        imatge: 'imatges/contrareforma.webp', obra: 'Retrat del papa Pau III', peu: '(detall), Ticià, 1543. Museo di Capodimonte, Nàpols.' }
    ] }
  ]
})
