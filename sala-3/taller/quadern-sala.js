/* SALA 3 · temes, presentacions i continguts del Taller de repàs. El motor és a «recursos/quadern» i és el mateix de la Sala 1.
   Els dibuixos de la sala van a «imatges/tinta» i surten sols quan hi són. */
Quadern.sala({
  id: "sala-3",
  tinta: "imatges/tinta/",
  tintaComuna: "../../sala-1/taller/imatges/tinta/",
  retrats: "../una-corona/imatges/",
  nom: "Sala 3",
  titol: "Qui explica la conquesta?",
  tornar: "../#top",
  museu: "../../",
  pesRepas: "15 %",
  exemples: ["encomienda", "Tordesillas"],
  notaWebs: "La majoria són webs oficials de museus i arxius. Gairebé tots són en castellà.",
  portadaMesEnlla: {"sabies": "cacau-moneda", "escandols": "rescat-or", "un-dia": "dia-chasqui", "misteris": "quipus-secret", "quadres": "q-pedrasol", "maletes": "cusco", "avui": "nom-america"},
  temes: [
    {"id": "conquesta-america", "codi": "E", "nom": "L’or, la creu i l’espasa", "explica": "Els europeus travessen l’oceà, conquereixen dos imperis i s’hi queden.", "color": "rosa", "bloc": "../#conquesta-america", "paraules": [], "dibuixos": ["caravella.png"], "presentacions": [{"codi": "e1", "nom": "Mar endins, cap al desconegut", "hi": "Espècies, caravel·les i Colom", "pdf": "../conquesta-america/01-presentacio-mar-endins-cap-al-desconegut.pdf"}, {"codi": "e2", "nom": "La caiguda de dos imperis", "hi": "Cortés, Pizarro i els aliats", "pdf": "../conquesta-america/02-presentacio-la-caiguda-de-dos-imperis.pdf"}, {"codi": "e3", "nom": "Un continent amb nous amos", "hi": "Virregnats, plata i encomienda", "pdf": "../conquesta-america/03-presentacio-un-continent-amb-nous-amos.pdf"}]},
    {"id": "cultures-precolombines", "codi": "P", "nom": "Abans que arribessin les naus", "explica": "Maies, mexiques i inques: el món que ja existia.", "color": "blau", "bloc": "../#cultures-precolombines", "paraules": [], "dibuixos": ["piramide-maia.png"], "presentacions": [{"codi": "e4", "nom": "Les ciutats que miraven el cel", "hi": "Maies i mexiques", "pdf": "../cultures-precolombines/04-presentacio-les-ciutats-que-miraven-el-cel.pdf"}, {"codi": "e5", "nom": "Els fills del Sol i la memòria viva", "hi": "Els inques i el que en queda", "pdf": "../cultures-precolombines/05-presentacio-els-fills-del-sol-i-la-memoria-viva.pdf"}]}
  ],
  pagines: { prova: 'prova.html' },   // apartats que tenen pàgina pròpia
  dades: {
    preparat: ['prova/configuracio.js?v=1', 'diccionari/paraules.js?v=3', 'diccionari/verbs.js?v=3', 'preparat/guia.js?v=1'],
    "atles": ["../../recursos/quadern/atles.js?v=4", "atles/mapes.js?v=1", "atles/recursos.js?v=3"], "mes-enlla": ["../../recursos/quadern/mes-enlla.js?v=3", "mes-enlla/histories.js?v=3", "mes-enlla/cine-llibres.js?v=3", "mes-enlla/maletes.js?v=3"], "diccionari": ["../../recursos/quadern/diccionari-general.js?v=1", "diccionari/paraules.js?v=3", "diccionari/verbs.js?v=3"], "sos": ["sos/preguntes.js?v=3", "sos/errors.js?v=3"]},
  dibuixosParaules: {"Caravel·la": "caravella", "Exploració": "caravella", "Astrolabi": "astrolabi-bruixola", "Brúixola": "astrolabi-bruixola", "Tenochtitlan": "temple-major", "Mexiques": "temple-major", "Maies": "piramide-maia", "Chasqui": "chasqui", "Quipu": "quipu", "Chinampa": "chinampa", "Còdex": "codex-pinzell", "Espècies": "especies", "Potosí": "potosi-muntanya", "Quint reial": "potosi-muntanya"},
  ludoteca: [
    {"id": "exploracions", "nom": "Exploracions", "de": "d’Exploracions", "bloc": "conquesta-america", "color": "#aae2e2", "dib": "caravella", "jocs": ["Veus del moll", "El diari de bord trampós", "Mapes i instruments", "Cartes sense data"]},
    {"id": "conquesta", "nom": "Conquesta i colònia", "de": "de Conquesta i colònia", "bloc": "conquesta-america", "color": "#ffc1bf", "dib": "temple-major", "jocs": ["Veus de la conquesta", "La carta manipulada", "Dibuixos i testimonis", "Cartes sense data"]},
    {"id": "cultures", "nom": "Maies, mexiques i inques", "de": "de Maies, mexiques i inques", "bloc": "cultures-precolombines", "color": "#c3e6bd", "dib": "piramide-maia", "jocs": ["Veus de tres mons", "El guia despistat", "Peces del museu", "Cartes sense data"]}
  ],
  recursos: []
})
Quadern.imatges('sala-3/taller/imatges/temes/', {"caravella.png": {"mida": [1024, 1024], "fons": "t", "alt": "", "on": "Portada", "que": ""}, "piramide-maia.png": {"mida": [1024, 1024], "fons": "t", "alt": "", "on": "Portada", "que": ""}})
