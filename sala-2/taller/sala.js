/* Dades de la sala. Els temes són els de les presentacions de la Sala 2. L'id de cada tema és el que s'escriu a les fitxes. */
Taller.sala({
  id: 'sala-2',
  nom: 'Sala 2',
  tornar: '../#top',
  museu: '../../',
  obra: {
    imatge: '../imatges/visio-sant-agusti.jpg',
    alt: 'Sant Agustí, assegut al seu estudi ple de llibres, alça els ulls cap a la finestra; un gos blanc el mira',
    titol: 'La visió de sant Agustí',
    peu: 'Vittore Carpaccio, 1502. Scuola di San Giorgio degli Schiavoni, Venècia.'
  },
  // Com a la Sala 1, aquests dos apartats són obligatoris i compten per a nota.
  apartats: {
    ludoteca: { obligatori: true },
    prova: { obligatori: true }
  },
  blocs: [
    { nom: 'Els Reis Catòlics', temes: [
      { id: 'dues-corones', nom: 'Dues corones, moltes intrigues' },
      { id: 'matrimoni', nom: 'Dos hereus inesperats' },
      { id: 'dues-dones', nom: 'Dues dones, una corona' },
      { id: 'poder', nom: 'Els Reis Catòlics i el poder' }
    ] }
  ]
})
