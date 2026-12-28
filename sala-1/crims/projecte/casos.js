/* ARXIU DE CASOS
   Per obrir un cas a l'alumnat:
   1. Crea la seva pàgina a la carpeta indicada a «pagina» (per exemple: casos/exp-01/index.html).
   2. Canvia aquí «disponible: false» per «disponible: true».
   Els altres expedients no es veuen afectats. */
const CIUTATS = [
  { id: 'florencia', nom: 'Florència', govern: 'República de Florència · Els Medici',
    gravat: 'imatges/ciutat-florencia.jpg', altGravat: 'Gravat antic de Florència amb la cúpula de la catedral i les muralles',
    casos: [
      { num: '01', titol: 'Mort sota la cúpula', foto: 'imatges/exp-01.jpg', alt: 'Cúpula de Santa Maria del Fiore', pagina: 'casos/exp-01/', disponible: false },
      { num: '02', titol: 'Els comptes del banquer', foto: 'imatges/exp-02.jpg', alt: 'Façana del Palau Medici Riccardi', pagina: 'casos/exp-02/', disponible: false },
      { num: '03', titol: 'El secret de Venus', foto: 'imatges/exp-03.jpg', alt: 'Detall d’El naixement de Venus, de Botticelli', pagina: 'casos/exp-03/', disponible: false }
    ] },
  { id: 'mila', nom: 'Milà', govern: 'Ducat de Milà · Els Sforza',
    gravat: 'imatges/ciutat-mila.jpg', altGravat: 'Gravat antic de Milà amb el castell i les muralles',
    casos: [
      { num: '04', titol: 'El quadern desaparegut', foto: 'imatges/exp-04.jpg', alt: 'Torre del castell dels Sforza', pagina: 'casos/exp-04/', disponible: false },
      { num: '05', titol: 'El tretzè comensal', foto: 'imatges/exp-05.jpg', alt: 'El Sant Sopar, de Leonardo da Vinci', pagina: 'casos/exp-05/', disponible: false },
      { num: '06', titol: 'El mestre de les pedres', foto: 'imatges/exp-06.jpg', alt: 'Façana de la catedral de Milà', pagina: 'casos/exp-06/', disponible: false }
    ] },
  { id: 'roma', nom: 'Roma', govern: 'Estats Pontificis · Juli II',
    gravat: 'imatges/ciutat-roma.jpg', altGravat: 'Gravat antic de Roma amb el Vaticà i el castell de Sant’Angelo',
    casos: [
      { num: '07', titol: 'Mort entre bastides', foto: 'imatges/exp-07.jpg', alt: 'Interior de la Capella Sixtina', pagina: 'casos/exp-07/', disponible: false },
      { num: '08', titol: 'El filòsof assassinat', foto: 'imatges/exp-08.jpg', alt: 'L’escola d’Atenes, de Rafael', pagina: 'casos/exp-08/', disponible: false },
      { num: '09', titol: 'El sant sense cap', foto: 'imatges/exp-09.jpg', alt: 'Basílica de Sant Pere del Vaticà', pagina: 'casos/exp-09/', disponible: false }
    ] }
]
