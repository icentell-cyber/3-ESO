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
    { nom: 'La conquesta d’Amèrica', temes: [
      { id: 'exploracions', nom: 'Les grans exploracions marítimes' },
      { id: 'mexic-peru', nom: 'La conquesta de Mèxic i del Perú' },
      { id: 'colonitzacio', nom: 'La colonització d’Amèrica' }
    ] },
    { nom: 'Les cultures precolombines', temes: [
      { id: 'maies-mexiques', nom: 'Les cultures maia i mexica' },
      { id: 'inques-llegat', nom: 'La cultura inca i el llegat indígena' }
    ] }
  ]
})
