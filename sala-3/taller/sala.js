/* Dades de la sala. Els temes són els de les presentacions de la Sala 3. L'id de cada tema és el que s'escriu a les fitxes. */
Taller.sala({
  id: 'sala-3',
  nom: 'Sala 3',
  tornar: '../#top',
  museu: '../../',
  obra: {
    imatge: '../imatges/mapa-juan-de-la-cosa.jpg',
    alt: 'Mapa del món dibuixat sobre pergamí, amb Amèrica en verd a l’esquerra',
    titol: 'Carta mapamundi',
    peu: 'Juan de la Cosa, 1500. Museu Naval, Madrid.'
  },
  // Com a les altres sales, aquests dos apartats són obligatoris i compten per a nota.
  apartats: {
    ludoteca: { obligatori: true },
    prova: { obligatori: true }
  },
  blocs: [
    { nom: 'L’or, la creu i l’espasa', temes: [
      { id: 'exploracions', nom: 'Mar endins, cap al desconegut' },
      { id: 'mexic-peru', nom: 'La caiguda de dos imperis' },
      { id: 'colonitzacio', nom: 'Un continent amb nous amos' }
    ] },
    { nom: 'Abans que arribessin les naus', temes: [
      { id: 'maies-mexiques', nom: 'Les ciutats que miraven el cel' },
      { id: 'inques-llegat', nom: 'Els fills del Sol i la memòria viva' }
    ] }
  ]
})
