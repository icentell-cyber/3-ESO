/* SALA 2 · temes, presentacions i continguts del Taller de repàs. El motor és a «recursos/quadern» i és el mateix de la Sala 1.
   Els dibuixos de la sala van a «imatges/tinta» i surten sols quan hi són. */
Quadern.sala({
  id: "sala-2",
  tinta: "imatges/tinta/",
  tintaComuna: "../../sala-1/taller/imatges/tinta/",
  retrats: "../una-corona/imatges/",
  nom: "Sala 2",
  titol: "Qui té dret a governar?",
  tornar: "../#top",
  museu: "../../",
  pesRepas: "15 %",
  exemples: ["capitulacions", "Cervera"],
  notaWebs: "Tots són webs oficials.",
  portadaMesEnlla: {"sabies": "nus-gordia", "escandols": "dos-guanyadors", "un-dia": "dia-barcelona", "misteris": "pare-joana", "quadres": "q-granada", "maletes": "valencia-ciutat", "avui": "ninot-meme"},
  temes: [
    {"id": "reis-catolics", "codi": "I", "nom": "Els Reis Catòlics", "explica": "Isabel, reina de Castella, i Ferran, rei d’Aragó. Una unió dinàstica, dues corones.", "punts": ["Isabel i la seva família", "Ferran i la seva família", "La unió dinàstica: el casament i com es governen les dues corones", "La Guerra Civil Castellana"], "color": "blau", "bloc": "../#reis-catolics", "paraules": [], "dibuixos": ["jou-fletxes.png"], "presentacions": [{"codi": "d1", "nom": "Dues corones, moltes intrigues", "hi": "D’on venen els Trastàmara", "pdf": "../reis-catolics/01-presentacio-dues-corones.pdf"}, {"codi": "d2", "nom": "Dos hereus inesperats", "hi": "Isabel i Ferran i les seves famílies", "pdf": "../reis-catolics/02-presentacio-dos-hereus.pdf"}, {"codi": "d3", "nom": "Un casament que ho canvia tot", "hi": "La unió dinàstica i com governen", "pdf": "../reis-catolics/03-presentacio-un-casament.pdf"}]}
  ],
  blocs: [["Comença per aquí", "El tema sencer"], ["1. Isabel i la seva família", "Castella"], ["2. Ferran i la seva família", "Corona d’Aragó"], ["3. La unió dinàstica", "El casament i com es governen les dues corones"], ["4. La Guerra Civil Castellana", "Isabel contra Joana"]],
  inici: "qui-son",
  pagines: { prova: 'prova.html' },   // apartats que tenen pàgina pròpia
  dades: {
    preparat: ['prova/configuracio.js?v=1', 'diccionari/paraules.js?v=3', 'diccionari/verbs.js?v=3', 'preparat/guia.js?v=1'],
    "atles": ["../../recursos/quadern/atles.js?v=4", "atles/mapes.js?v=1", "atles/recursos.js?v=4"], "mes-enlla": ["../../recursos/quadern/mes-enlla.js?v=3", "mes-enlla/histories.js?v=3", "../../sala-1/taller/mes-enlla/vida.js?v=1", "mes-enlla/cine-llibres.js?v=3", "mes-enlla/maletes.js?v=3"], "diccionari": ["../../recursos/quadern/diccionari-general.js?v=1", "diccionari/paraules.js?v=3", "diccionari/verbs.js?v=3"], "sos": ["sos/preguntes.js?v=3", "sos/errors.js?v=3"]},
  dibuixosParaules: {"Reis Catòlics": "jou-fletxes", "Emblema": "jou-fletxes", "Capitulacions": "contracte-segells", "Capitulacions de Cervera": "contracte-segells", "Guerra Civil Castellana": "corones-tauler", "Successió": "hereus-cadira", "Hereu": "hereus-cadira", "Ovella merina": "ovella-llana", "Transhumància": "ovella-llana", "Mesta": "ovella-llana", "Llotja": "llotja-columnes"},
  ludoteca: [
    {"id": "reis", "nom": "Els Reis Catòlics", "de": "dels Reis Catòlics", "bloc": "reis-catolics", "color": "#aae2e2", "dib": "jou-fletxes", "jocs": ["Isabel i la seva família", "Ferran i la seva família", "La unió dinàstica", "La Guerra Civil Castellana"]}
  ],
  recursos: []
})
Quadern.imatges('sala-2/taller/imatges/temes/', {"jou-fletxes.png": {"mida": [1024, 1024], "fons": "t", "alt": "", "on": "Portada", "que": ""}})
