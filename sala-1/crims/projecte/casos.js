/* ARXIU DE CASOS
   Per obrir un cas a l'alumnat:
   1. Crea la seva pàgina a la carpeta indicada a «pagina» (per exemple: casos/exp-01/index.html).
   2. Canvia aquí «disponible: false» per «disponible: true».
   Els altres expedients no es veuen afectats. */
const CIUTATS = [
  {
    "id": "florencia",
    "nom": "Florència",
    "casos": [
      {
        "num": "01",
        "titol": "Mort sota la cúpula",
        "foto": "imatges/indici-01.webp",
        "alt": "Un rebut i un compàs en una bossa de proves",
        "pagina": "casos/exp-01/",
        "disponible": true
      },
      {
        "num": "02",
        "titol": "Els comptes del banquer",
        "foto": "imatges/indici-02.webp",
        "alt": "Monedes i llibre de comptes",
        "pagina": "casos/exp-02/",
        "disponible": false
      },
      {
        "num": "03",
        "titol": "El secret de Venus",
        "foto": "imatges/indici-03.webp",
        "alt": "Una màscara i una carta segellada",
        "pagina": "casos/exp-03/",
        "disponible": false
      }
    ]
  },
  {
    "id": "mila",
    "nom": "Milà",
    "casos": [
      {
        "num": "04",
        "titol": "El quadern desaparegut",
        "foto": "imatges/indici-04.webp",
        "alt": "Un titella i un quadern",
        "pagina": "casos/exp-04/",
        "disponible": false
      },
      {
        "num": "05",
        "titol": "El tretzè comensal",
        "foto": "imatges/indici-05.webp",
        "alt": "Una bossa de monedes i un plat",
        "pagina": "casos/exp-05/",
        "disponible": false
      },
      {
        "num": "06",
        "titol": "El mestre de les pedres",
        "foto": "imatges/indici-06.webp",
        "alt": "Un cisell trencat i un arc tallat en pedra",
        "pagina": "casos/exp-06/",
        "disponible": false
      }
    ]
  },
  {
    "id": "roma",
    "nom": "Roma",
    "casos": [
      {
        "num": "07",
        "titol": "Mort entre bastides",
        "foto": "imatges/indici-07.webp",
        "alt": "Un dibuix d’una mà i pinzells",
        "pagina": "casos/exp-07/",
        "disponible": false
      },
      {
        "num": "08",
        "titol": "El filòsof assassinat",
        "foto": "imatges/indici-08.webp",
        "alt": "Dos llibres i una ploma",
        "pagina": "casos/exp-08/",
        "disponible": false
      },
      {
        "num": "09",
        "titol": "El sant sense cap",
        "foto": "imatges/indici-09.webp",
        "alt": "Un reliquiari i unes claus",
        "pagina": "casos/exp-09/",
        "disponible": false
      }
    ]
  }
]
