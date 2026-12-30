/* DADES DE CADA EDICIÓ. La web no posa cap data ni cap curs. Cada curs només cal canviar aquest fitxer; les bases permanents són a index.html.
   Aquest fitxer és públic: no hi escriguis mai noms d'alumnes sense autorització. */
const EDICIO = {
  nivell: '3r d’ESO',
  grups: [],                 // per exemple ['3r A','3r B']. Buit: cada equip escriu el seu
  jurat: { alumnat: 50, professorat: 50 },   // percentatges: han de sumar 100
  maxGuardons: 1,            // guardons per equip
  categories: {
    'Gran premi': ['Millor tràiler cinematogràfic'],
    'Ofici i història': ['Millor direcció', 'Millor guió', 'Millor rigor històric', 'Millor interpretació', 'Millor banda sonora', 'Millors efectes visuals', 'Millor muntatge', 'Millor caracterització i vestuari', 'Millor creativitat cinematogràfica'],
    'Gèneres': ['Millor comèdia', 'Millor drama', 'Millor tragèdia', 'Millor terror o suspens'],
    'La sala decideix': ['Premi del públic']
  },
  /* SELECCIÓ OFICIAL. Una línia per pel·lícula. «cartell» i «video» són voluntaris; el vídeo, només amb autorització de publicació.
     { titol:'', productora:'', genere:'', sinopsi:'', cartell:'cartells/nom.jpg', video:'https://…' } */
  produccions: [],
  /* Adreça del full de recollida. Mentre és buida, la inscripció no s'envia enlloc i les votacions són tancades */
  connexio: ''
}

/* PALMARÈS. No s'esborra mai: cada curs s'hi afegeix una edició a dalt de tot.
   { edicio:'I edició', guardons:[{ categoria:'', titol:'', productora:'', distintiu:'palmares/guio.jpg' }] } */
const PALMARES = []
