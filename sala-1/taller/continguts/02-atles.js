/* 02 · ATLES DEL CONEIXEMENT
   Una imatge s'obre al visor, on es pot ampliar i imprimir. Un PDF s'obre en una pestanya nova.

  Làmina en imatge:
  {
    id: 'lamina-nom-curt',
    titol: 'Títol de la làmina',
    descripcio: 'Què s\'hi veu i per a què serveix.',
    tema: 'nova-epoca',
    tipus: 'Mapa històric',             // Esquema, Mapa conceptual, Eix cronològic, Taula comparativa, Infografia, Làmina artística…
    imatge: 'lamines/nom.webp',
    imatgeBuits: 'lamines/nom-buits.webp',   // opcional: versió per practicar
    alt: 'Descripció del que s\'hi veu, per a qui no pot veure la imatge.',
    credit: 'Autor i procedència'       // opcional
  }

  Làmina en PDF: en lloc d'imatge, imatgeBuits i alt, posa-hi
    enllac: 'lamines/nom.pdf',
    enllacBuits: 'lamines/nom-buits.pdf'     // opcional
*/
Taller.recursos('atles', [
  {
    id: 'presentacio-edat-mitjana',
    titol: 'Repàs: l’edat mitjana',
    descripcio: 'Recorda què va passar entre la caiguda de Roma i el Renaixement.',
    tema: 'edat-mitjana',
    tipus: 'Presentació (PDF)',
    continguts: 'Línia del temps, societat estamental, croades i Pesta Negra',
    enllac: '../crims/00-presentacio-repas-edat-mitjana.pdf',
    boto: 'Obre la presentació'
  }
])
