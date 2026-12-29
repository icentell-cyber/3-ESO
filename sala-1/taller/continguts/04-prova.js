/* 04 · POSA'T A PROVA
   Hi ha dues maneres d'afegir-hi activitats.

   A) QÜESTIONARIS: escrius les preguntes i el taller fa la resta (correcció, explicacions i repàs de les fallades).
  {
    id: 'questionari-nom-curt',
    titol: 'Títol',
    descripcio: 'De què va.',
    tema: 'reforma',
    tipus: 'Repàs exprés',              // Qüestionari temàtic, Simulacre de prova…
    durada: 5,
    nivell: 'fàcil',
    preguntes: [
      {
        pregunta: 'Text de la pregunta?',
        opcions: ['Primera', 'Segona', 'Tercera'],
        correcta: 0,                    // la primera és la 0, la segona la 1… (a la pantalla surten barrejades)
        explicacio: 'Per què és aquesta.'
      },
      {
        pregunta: 'També pots explicar cada error',
        opcions: ['La bona', { text: 'Una de dolenta', perque: 'Per què no és aquesta.' }],
        correcta: 0,
        explicacio: 'Per què és la primera.'
      }
    ]
  }
*/
Taller.questionaris([

])

/* B) PÀGINES A PART: activitats que ja tenen la seva pròpia pàgina. Mateixa fitxa que els jocs. */
Taller.recursos('prova', [
  {
    id: 'repas-contrareforma',
    titol: 'Repàs digital: et rendeixes?',
    descripcio: 'Tres reptes: classifica les mesures de Trento, ordena sis fets i respon vuit preguntes.',
    tema: 'contrareforma',
    tipus: 'Exercici autocorrectiu',
    continguts: 'Concili de Trento, jesuïtes, Inquisició i guerres de religió',
    durada: 10,
    enllac: '../pamflets/03-repas.html',
    boto: 'Comença'
  }
])
