/* POSA'T A PROVA · Sala 1 · configuració.
   pesos: tant per cent de cada bloc a l'examen. Es poden canviar aquí; han de sumar 100.
   continguts: b bloc · n nom a l'informe · v diapositives · d paraules del Diccionari · s pregunta de SOS Història · a recurs de l'Atles · l tema de la Ludoteca
               be / mal: com ho diu el comentari de la professora */
Examen.sala({
  id: 'sala-1', num: 1, titol: 'Humanisme, Renaixement, Reforma i Contrareforma', pes: 5,
  blocs: { H: ['Humanisme', 20], R: ['Renaixement', 30], F: ['Reforma', 25], C: ['Contrareforma', 25] },
  continguts: {
    h1: { b: 'H', n: 'La nova mentalitat', v: 'c2 4', d: ['Antropocentrisme', 'Teocentrisme'], s: 'Quina diferència hi ha entre teocentrisme i antropocentrisme?', a: 'teocentrisme-antropocentrisme', l: 'humanisme', be: 'tens clar què és l’humanisme', mal: 'encara no distingeixes prou el teocentrisme de l’antropocentrisme' },
    h2: { b: 'H', n: 'Els humanistes', v: 'c2 14', d: ['Humanista', 'Esperit crític'], s: 'Qui eren Erasme, Thomas More i Joan Lluís Vives?', a: 'humanistes', l: 'humanisme', be: 'reconeixes les idees dels humanistes', mal: 'barreges què defensava cada humanista' },
    h3: { b: 'H', n: 'Impremta i ciència', v: 'c2 29', d: ['Impremta', 'Heliocentrisme'], s: 'Quina diferència hi ha entre geocentrisme i heliocentrisme?', a: 'resum-humanisme', l: 'humanisme', be: 'expliques bé què canvia amb la impremta i la ciència', mal: 'has de repassar la impremta i els científics' },
    r1: { b: 'R', n: 'La Itàlia del Renaixement', v: 'c1 10', d: ['Mecenatge', 'Burgesia'], s: 'Per què el Renaixement va començar a Itàlia?', a: 'per-que-italia', l: 'renaixement', be: 'entens per què el Renaixement comença a Itàlia', mal: 'et costa explicar què feien els banquers, els mecenes i els estats italians' },
    r2: { b: 'R', n: 'Arquitectura i escultura', v: 'c3 6', d: ['Arc de mig punt', 'Contrapposto'], s: 'Quina diferència hi ha entre l’art gòtic i el renaixentista?', a: 'gotic-renaixement', l: 'renaixement', be: 'reconeixes l’arquitectura i l’escultura del Renaixement', mal: 'et falten els elements de l’arquitectura i l’escultura' },
    r3: { b: 'R', n: 'La pintura i els artistes', v: 'c3 16', d: ['Perspectiva lineal', 'Sfumato'], s: 'Com distingeixo Leonardo, Miquel Àngel i Rafael?', a: 'artistes', l: 'renaixement', be: 'reconeixes els pintors i les seves tècniques', mal: 'confons pintors, obres o tècniques' },
    f1: { b: 'F', n: 'La crisi de l’Església', v: 'p1 11', d: ['Indulgència', 'Simonia'], s: 'Què eren les indulgències?', a: 'indulgencia', l: 'reforma', be: 'saps què criticava la gent de l’Església', mal: 'encara no tens clar què eren les indulgències i els abusos de l’Església' },
    f2: { b: 'F', n: 'Luter i el luteranisme', v: 'p1 18', d: ['Luteranisme', 'Justificació per la fe'], s: 'Què significa que només la fe salva?', a: 'luter-calvi', l: 'reforma', be: 'expliques bé les idees de Luter', mal: 'et falla alguna de les idees de Luter: la fe, la Bíblia o els sagraments' },
    f3: { b: 'F', n: 'Calvinisme i anglicanisme', v: 'p2 9', d: ['Predestinació', 'Acta de Supremacia'], s: 'Per què hi ha tants tipus de protestants?', a: 'confessions-cristianes', l: 'reforma', be: 'distingeixes calvinistes i anglicans', mal: 'encara confons les idees de Luter, de Calví i d’Enric VIII' },
    t1: { b: 'C', n: 'El concili de Trento', v: 'p3 4', d: ['Concili de Trento', 'Seminari'], s: 'Què van decidir al concili de Trento?', a: 'concili-trento', l: 'contrareforma', be: 'domines les decisions de Trento', mal: 'has de repassar què va respondre Trento als protestants' },
    t2: { b: 'C', n: 'Jesuïtes, Inquisició i Índex', v: 'p3 8', d: ['Companyia de Jesús', 'Inquisició'], s: 'Què era la Inquisició?', a: 'contrareforma', l: 'contrareforma', be: 'saps com actuaven els jesuïtes i la Inquisició', mal: 'barreges les eines de la Contrareforma: jesuïtes, Inquisició i Índex' },
    t3: { b: 'C', n: 'Les guerres de religió', v: 'p3 12', d: ['Edicte de Nantes', 'Pau d’Augsburg'], s: 'Les guerres de religió eren només per religió?', a: 'taula-guerres', l: 'contrareforma', be: 'ordenes bé les guerres i els pactes', mal: 'has de repassar les guerres de religió i els pactes que les van tancar' }
  }
})
