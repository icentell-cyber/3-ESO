/* CATÀLEG D'IMATGES COMUNES (serveixen per a totes les sales).
   Quan un fitxer amb aquest nom és a la seva carpeta, surt sol al lloc que li toca. No cal tocar cap codi.
   mida: [amplada, alçada] en píxels · fons: 't' transparent, 'o' opac · alt: text per a qui no veu la imatge ('' si només decora) */
Quadern.imatges('recursos/quadern/imatges/papereria/', {
  'escriptori.jpg': { mida: [1536, 1024], fons: 'o', alt: '', on: 'Fons de totes les pantalles', que: 'Superfície d’un escriptori de fusta clara, vista des de dalt i en pla. Llum natural suau que ve de dalt a l’esquerra. Molt neta i poc contrastada, sense cap objecte: la llibreta hi va a sobre.' },
  'paper-blanc.jpg': { mida: [1024, 1536], fons: 'o', alt: '', on: 'Fulls de la llibreta i fulls solts', que: 'Textura de paper blanc trencat (#FAF9F4) que ocupa tota la imatge, sense vores ni ombres. Fibra molt fina i alguna irregularitat gairebé invisible. Sense ratlles: les dibuixa la web perquè quadrin amb el text.' },
  'cinta-translucida.png': { mida: [1536, 1024], fons: 't', alt: '', on: 'Fotografies de Més enllà de l’aula', que: 'Un tros curt de cinta adhesiva translúcida, horitzontal, amb els extrems tallats irregularment i brillantors suaus. Ocupa tota l’amplada i un terç de l’alçada, al mig.' },
  'boligrafs.png': { mida: [1024, 1536], fons: 't', alt: '', on: 'Portada, damunt de l’escriptori', que: 'Dos bolígrafs de punta fina, un de negre i un de vermell, gairebé paral·lels i en vertical, vistos des de dalt, amb ombra natural. Sense marca ni text.' }
})
Quadern.imatges('recursos/quadern/imatges/apartats/', {
  'ludoteca.png': { mida: [1024, 1024], fons: 't', alt: '', on: 'Portada, temes i capçalera de la Ludoteca', que: 'Dos daus, un rei i un cavall d’escacs damunt d’un tauler petit en perspectiva. Dibuix a tinta negra fet a mà, amb ombrejat de línies.' },
  'atles.png': { mida: [1024, 1024], fons: 't', alt: '', on: 'Portada, temes i capçalera de l’Atles', que: 'Globus terraqüi amb peu de fusta i una brúixola oberta al costat. Dibuix a tinta negra fet a mà, amb ombrejat de línies.' },
  'diccionari.png': { mida: [1024, 1024], fons: 't', alt: '', on: 'Portada, temes i capçalera del Diccionari', que: 'Diccionari gruixut obert, amb una lupa damunt d’una pàgina. Les línies de text són només ratlles, sense lletres llegibles. Dibuix a tinta negra.' },
  'prova.png': { mida: [1024, 1024], fons: 't', alt: '', on: 'Portada, temes i capçalera de Posa’t a prova', que: 'Full d’examen una mica inclinat, amb ratlles en lloc de text i correccions en vermell (#BF3434): marques, un cercle i un subratllat. Un bolígraf vermell al costat. Sense lletres ni números llegibles. Dibuix a tinta.' },
  'sos.png': { mida: [1024, 1024], fons: 't', alt: '', on: 'Portada, temes i capçalera de SOS Història', que: 'Bombeta encesa envoltada de tres signes d’interrogació de mides diferents. Dibuix a tinta negra.' },
  'mes-enlla.png': { mida: [1024, 1024], fons: 't', alt: '', on: 'Portada, temes i capçalera de Més enllà de l’aula', que: 'Telescopi antic amb trípode que apunta a un grup d’estrelles dibuixades a mà. Dibuix a tinta negra.' },
  'ludoteca-passatemps.png': { mida: [1536, 1024], fons: 't', alt: '', on: 'Interior de la Ludoteca', que: 'Composició de quadern de passatemps: peces de trencaclosques, fitxes, un cavall d’escacs, un dau i un tros de graella buida. Sense lletres ni números. Dibuix a tinta negra.' },
  'atles-instruments.png': { mida: [1536, 1024], fons: 't', alt: '', on: 'Interior de l’Atles', que: 'Instruments de geògraf: compàs, regle, mapa mig enrotllat i rosa dels vents. Sense text llegible. Dibuix a tinta negra.' },
  'mes-enlla-records.png': { mida: [1536, 1024], fons: 't', alt: '', on: 'Interior de Més enllà de l’aula', que: 'Collage dibuixat: entrada de museu sense text, càmera de fotos antiga, bitllet de tren sense text i una postal amb un arc clàssic. Dibuix a tinta negra.' }
})
