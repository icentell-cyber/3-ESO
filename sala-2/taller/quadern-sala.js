/* SALA 2 · temes, presentacions i continguts del Taller de repàs. El motor és a «recursos/quadern» i és el mateix de la Sala 1.
   Els dibuixos de la sala van a «imatges/tinta» i surten sols quan hi són. */
Quadern.sala({
  id: "sala-2",
  tinta: "imatges/tinta/",
  tintaComuna: "../../sala-1/taller/imatges/tinta/",
  nom: "Sala 2",
  titol: "Qui té dret a governar?",
  tornar: "../#top",
  museu: "../../",
  pesRepas: "5 %",
  exemples: ["legitimitat", "Casp"],
  notaWebs: "Tots són webs oficials.",
  portadaMesEnlla: {"sabies": "nus-gordia", "escandols": "montiel-nit", "un-dia": "dia-barcelona", "misteris": "pare-joana", "quadres": "q-granada", "maletes": "valencia-ciutat", "avui": "ninot-meme"},
  temes: [
    {"id": "dues-corones", "codi": "C", "nom": "Dues corones, dos hereus", "explica": "Germans enfrontats, un tron buit i dos joves que ningú no esperava.", "color": "rosa", "bloc": "../#reis-catolics", "paraules": [], "dibuixos": ["corones-tauler.png"], "presentacions": [{"codi": "d1", "nom": "Dues corones, moltes intrigues", "hi": "Pere I, Enric II i el Compromís de Casp", "pdf": "../reis-catolics/01-presentacio-dues-corones.pdf"}, {"codi": "d2", "nom": "Dos hereus inesperats", "hi": "Ferran i Isabel, abans de ser reis", "pdf": "../reis-catolics/02-presentacio-dos-hereus.pdf"}]},
    {"id": "reis-catolics", "codi": "I", "nom": "Els Reis Catòlics", "explica": "Un casament uneix dues corones, però no les fusiona.", "color": "blau", "bloc": "../#reis-catolics", "paraules": [], "dibuixos": ["jou-fletxes.png"], "presentacions": [{"codi": "d3", "nom": "Un casament que ho canvia tot", "hi": "El pacte, el poder, Granada i les expulsions", "pdf": "../reis-catolics/03-presentacio-un-casament.pdf"}]}
  ],
  dades: {"atles": ["../../recursos/quadern/atles.js?v=3", "atles/mapes.js?v=1", "atles/recursos.js?v=1"], "mes-enlla": ["../../recursos/quadern/mes-enlla.js?v=3", "mes-enlla/histories.js?v=1", "../../sala-1/taller/mes-enlla/vida.js?v=1", "mes-enlla/cine-llibres.js?v=1", "mes-enlla/maletes.js?v=1"], "diccionari": ["../../recursos/quadern/diccionari-general.js?v=1", "diccionari/paraules.js?v=1", "diccionari/verbs.js?v=1"], "sos": ["sos/preguntes.js?v=1", "sos/errors.js?v=1"]},
  dibuixosParaules: {"Corona": "corones-tauler", "Compromís de Casp": "voltes-cort", "Emblema": "jou-fletxes", "Capitulacions": "contracte-segells", "Capitulacions de Cervera": "contracte-segells", "Farsa d’Àvila": "hereus-cadira", "Ovella merina": "ovella-llana", "Transhumància": "ovella-llana", "Mesta": "ovella-llana", "Regne nassarita": "alhambra", "Emir": "alhambra", "Llotja": "llotja-columnes"},
  ludoteca: [
    {"id": "corones", "nom": "Dues corones", "de": "de Dues corones", "bloc": "dues-corones", "color": "#ffc1bf", "dib": "corones-tauler", "jocs": ["Veus de la cort", "El cronista mentider", "La sala de proves", "Cartes sense data"]},
    {"id": "hereus", "nom": "Dos hereus", "de": "de Dos hereus", "bloc": "dues-corones", "color": "#ffe27a", "dib": "hereus-cadira", "jocs": ["Xafarderies de palau", "Fet o rumor?", "Retrats sota la lupa", "Cartes sense data"]},
    {"id": "reis", "nom": "Els Reis Catòlics", "de": "dels Reis Catòlics", "bloc": "reis-catolics", "color": "#aae2e2", "dib": "jou-fletxes", "jocs": ["Qui hi guanya?", "La lletra petita", "El mapa i la moneda", "Cartes sense data"]}
  ],
  recursos: []
})
Quadern.imatges('sala-2/taller/imatges/temes/', {"corones-tauler.png": {"mida": [1024, 1024], "fons": "t", "alt": "", "on": "Portada", "que": ""}, "jou-fletxes.png": {"mida": [1024, 1024], "fons": "t", "alt": "", "on": "Portada", "que": ""}})
