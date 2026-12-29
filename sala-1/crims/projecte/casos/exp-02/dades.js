/* EXPEDIENT 02 — ELS COMPTES DEL BANQUER
   Imatges pendents: deseu el fitxer a exp-02/imatges/ amb el nom previst i afegiu-ne el nom a IMATGES_LLESTES.
   Mentre no hi és, la web en reserva l'espai buit i no el carrega.
   ATENCIÓ: aquest fitxer és públic. */
const IMATGES_LLESTES = []

const img = (fitxer, proporcio, alt, peu = '') => ({ src: 'imatges/' + fitxer, fitxer, proporcio, alt, peu, llest: IMATGES_LLESTES.includes(fitxer) })
const va = (on, text) => `<a class="enllac-intern" href="#${on}">${text}</a>`
const font = (url, text) => `<a class="font-externa" href="${url}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`
const cita = t => `<span class="cita">«${t}»</span>`
const transcripcio = t => `<details class="transcripcio-prova" open><summary>Text de la prova</summary>${t}</details>`
const taula = files => '<div class="graella caixa"><table>' + files.map((f, i) => '<tr>' + f.map(x => i ? `<td>${x}</td>` : `<th scope="col">${x}</th>`).join('') + '</tr>').join('') + '</table></div>'
const MED = 'https://mediateca.palazzomediciriccardi.it/works_and_environment/'
const FONT = {
  facana: font(MED + 'facciata-ed-esterno/', 'Mediateca del palau | La façana i l’exterior'),
  capella: font('https://www.palazzomediciriccardi.it/cappella-dei-magi/', 'Palazzo Medici Riccardi | La capella dels Reis Mags'),
  viatge: font(MED + 'il-viaggio-dei-magi/', 'Mediateca del palau | Il viaggio dei Magi. Imatges, inscripcions i estudi'),
  angels: font(MED + 'angeli-cantori-e-adoranti/', 'Mediateca del palau | Angeli cantori e adoranti. Fotografies i cartes comentades'),
  museu: font('https://www.museobenozzogozzoli.it/scopri-benozzo-e-il-suo-museo/la-biografia-di-benozzo/firenze-e-san-gimignano/', 'Museo Benozzo Gozzoli | L’encàrrec i la vida del pintor a Florència')
}
// Entrada de l'arxiu: frase del sospitós, persona consultada, què cal mirar, fonts i ajuda
const entrada = e => `<div class="acta entrada-arxiu"><h2>Què va dir ${e.nom}?</h2><p>«${e.frase}»</p><h2>A qui ho hem preguntat?</h2><p>${e.experts}</p><h2>Què hi pots mirar?</h2>${e.mirar.map(x => `<p>${x}</p>`).join('')}<h2>Fonts per consultar</h2>${e.fonts.join('')}<details><summary>Necessites ajuda?</summary><p>${e.ajuda}</p></details><p class="tornar">${va('sospitosos/' + e.id, 'Torna a la declaració de ' + e.nom + ' →')}</p></div>`

const CAS = {
  num: '02',
  titol: 'Els comptes del banquer',
  ciutat: 'Florència',
  estat: 'Cas obert',
  foto: { src: '../../imatges/indici-02.webp', alt: 'Expedient 02. Monedes i llibre de comptes.', nota: 'Palau Medici', llest: true },
  fitxa: [
    ['Ciutat', 'Florència'],
    ['Data del descobriment', '12 de novembre de 1463'],
    ['Víctima', 'Niccolò Vanni'],
    ['Edat', '51 anys'],
    ['Professió', 'Soci d’una petita banca'],
    ['Lloc del crim', 'Cambra dels comptes del Palau dels Medici, a la via Larga']
  ],
  carpetes: [
    {
      id: 'escena', num: '01', titol: 'L’escena del crim', objecte: 'carpeta',
      objectiu: 'Entendre què ha passat.',
      documents: [
        { id: 'informe', nom: 'Informe policial', tipus: 'document', paper: 'mecanografiat', portada: 'instruccions',
          text: '<div class="acta"><p>Florència · 12 de novembre de 1463</p><h2>Què ha passat?</h2><p>Avui, quan ha sonat la campana del migdia, l’ajudant de la banca ha sentit la veu de Niccolò, un crit i un cop. Era a l’altra banda de la porta. Ha obert de seguida i l’ha trobat mort. Algú li havia donat un cop al cap.</p><h2>Què hi havia?</h2><p>A terra hi havia un pes de balança tacat de sang. Una persona fugia per la sortida del pati. Anava d’esquena i duia la caputxa posada.</p><h2>I els diners?</h2><p>El seu soci, Rinaldo Corsi, ha obert la caixa davant dels guàrdies. Ha comptat les monedes dues vegades. Hi ha exactament el que diu el llibre.</p><h2>Qui hi podia entrar?</h2><p>Ahir Niccolò va convocar quatre persones per revisar els comptes. Només elles i Niccolò podien entrar a la cambra a aquella hora. Totes van rebre la mateixa nota.</p><p>«Si els àngels van desaparèixer fa quatre anys, per què encara els veig?»</p><h2>Què donem per segur?</h2><p>La persona que ha fugit va donar el cop. Ningú no la va ajudar.</p><span>Investigació oberta</span></div>' },
        { id: 'victima', nom: 'Fitxa de la víctima', tipus: 'fitxa', titol: 'Niccolò Vanni', retrat: img('victima.webp', '4:5', 'Retrat de Niccolò Vanni'),
          dades: [['Nom', 'Niccolò Vanni'], ['Edat', '51 anys'], ['Professió', 'Soci d’una petita banca'], ['Ciutat', 'Florència']],
          text: ['Niccolò portava la banca amb un altre soci, Rinaldo Corsi. Un soci és una persona que comparteix un negoci. La banca avançava diners als proveïdors del palau. Un proveïdor és qui ven materials o ofereix una feina.', 'Tenia una filla, Bianca. Havia convocat quatre persones a una revisió de comptes.'] },
        { id: 'reconstruccio', nom: 'Reconstrucció de l’escena', tipus: 'document', paper: 'mecanografiat',
          imatges: [img('escena.webp', '3:2', 'Cambra dels comptes amb tres marcadors. 1 a terra, 2 a la taula i 3 a la sortida del pati.', 'Recreació del joc. Els números grocs són per observar la foto.')],
          text: ['La cambra té una porta al corredor i una sortida al pati. Una cortina amaga part de la taula. A l’altra banda del pati hi ha el taulell de canvi. En un taulell de canvi es canviaven monedes i es deia quant valien les joies.', 'Aquesta cambra és inventada. No la busqueu al plànol del palau real.'] },
        { id: 'elements', nom: 'Anotacions de l’inspector', tipus: 'document', paper: 'inspector', portada: 'elements',
          text: '<p class="dia">Florència, 12 de novembre de 1463</p><p>Rinaldo ha comptat els diners dues vegades. Jo era al costat dels guàrdies. La quantitat coincideix amb el llibre.</p><p>L’ajudant ha vist fugir algú <u>d’esquena</u>. Duia la caputxa posada i no li ha vist la cara.</p><p>M’he quedat una de les notes que va enviar Niccolò. Parla d’uns àngels. Encara no sé de quins.</p><p class="marge"><s>No hi ha cap problema amb els pagaments.</s><br>Rectifico. Només sé que la quantitat coincideix. Encara no he comprovat si es van fer totes les feines que es van pagar.</p>' }
      ],
      fitxa: ['Estudi de l’escena del crim', [
        ['Identifico el cas', 'Llegeix l’informe i la fitxa de la víctima. Si falta alguna dada, escriu «pendent de confirmar».',
          'Ciutat i data → …', 'Lloc exacte → …', 'Nom i edat de la víctima → …', 'La seva feina era …', 'Va morir perquè …'],
        ['Observo l’escena del crim', 'Amplia la reconstrucció. Copia la taula amb tres files. Escriu primer què veus i després què creus que vol dir.',
          [['Número', 'Què hi veig?', 'Què em fa pensar?'], ['1 · Terra', '…', '…'], ['2 · Taula', '…', '…'], ['3 · Sortida', '…', '…']]],
        ['Formulo la meva primera hipòtesi', 'Llegeix les anotacions de l’inspector sense copiar-les. Tria una pista i completa les dues frases. Encara no cal acusar ningú. Guarda la teva explicació per al judici.',
          'Crec que …', 'Ho penso perquè …']
      ]]
    },
    {
      id: 'sospitosos', num: '02', titol: 'Els sospitosos', objecte: 'fitxes',
      objectiu: 'Descobrir quin motiu tenia cadascú i on diu que era.',
      avis: 'Una coartada és el que explica una persona per demostrar que era en un altre lloc a l’hora del crim. Per exemple, «Al migdia era al mercat amb la meva cosina». Sempre s’ha de comprovar.',
      documents: [
        { id: 'bianca-vanni', nom: 'Bianca Vanni', tipus: 'fitxa', retrat: img('sospitos-a.webp', '4:5', 'Retrat de Bianca Vanni'),
          dades: [['Nom', 'Bianca Vanni'], ['Edat', '26 anys'], ['Relació amb la víctima', 'Filla'], ['Possible mòbil', 'Un casament que no volia'], ['Coartada', '<span class="coartada">Al taulell de canvi</span>']],
          interrogatori: [
            { pregunta: 'Per què vas discutir amb el teu pare?', resposta: ['Em volia casar amb un vidu que li devia diners. Li sortia més barat tenir un gendre que perseguir un deutor. Un deutor és algú que deu diners.'] },
            { pregunta: 'On eres quan va sonar la campana?', resposta: ['Al taulell de canvi. Volia saber quant valien unes arracades.'] },
            { pregunta: 'Per què duies un farcell?', resposta: ['Eren les meves coses. D’acord, volia fugir. Si el meu pare ho hagués sabut, hauria tancat la porta de casa amb mi a dins.'] },
            { pregunta: 'Com podem comprovar el que dius?', resposta: ['El taulell és a l’altra banda del pati. Pregunteu a Cosimo de’ Medici per què en aquest palau entra tanta gent a parlar de diners.'] }
          ] },
        { id: 'rinaldo-corsi', nom: 'Rinaldo Corsi', tipus: 'fitxa', retrat: img('sospitos-b.webp', '4:5', 'Retrat de Rinaldo Corsi'),
          dades: [['Nom', 'Rinaldo Corsi'], ['Edat', '44 anys'], ['Relació amb la víctima', 'Soci de la banca'], ['Possible mòbil', 'Niccolò el volia fer fora del negoci'], ['Coartada', '<span class="coartada">Al pati, esperant per entrar</span>']],
          interrogatori: [
            { pregunta: 'Què vas trobar quan vas obrir la caixa?', resposta: ['Feia setmanes que en Niccolò deia que ens robaven. He comptat les monedes dues vegades. No hi falta ni un florí.'] },
            { pregunta: 'On eres al migdia?', resposta: ['Al pati, esperant el moment d’entrar. Portava la capa grisa de la banca, com sempre.'] },
            { pregunta: 'Vas pagar deutes de joc amb diners del negoci?', resposta: ['Vaig demanar un avançament. No vaig dir per a què era. Ell em volia fer fora per això.'] },
            { pregunta: 'Com podem comprovar el que dius?', resposta: ['La caixa quadra. Per saber què es va demanar al pintor, busqueu la correspondència dels Medici. La correspondència són les cartes. Pregunteu a Piero de’ Medici.'] }
          ] },
        { id: 'agnese-lotti', nom: 'Agnese Lotti', tipus: 'fitxa', retrat: img('sospitos-c.webp', '4:5', 'Retrat d’Agnese Lotti'),
          dades: [['Nom', 'Agnese Lotti'], ['Edat', '37 anys'], ['Relació amb la víctima', 'Intermediària dels tallers. Cobrava de la banca i pagava els artesans'], ['Possible mòbil', 'La revisió dels pagaments que cobrava'], ['Coartada', '<span class="coartada">Al taulell de canvi, amb Bianca</span>']],
          interrogatori: [
            { pregunta: 'Com funcionaven els pagaments?', resposta: ['Jo cobrava de la banca i pagava els artesans. Sovint signava per feines que no havia fet amb les meves mans.'] },
            { pregunta: 'Què saps dels caps vermells de la capella?', resposta: ['L’amo els volia fora. Em van assegurar que els havien esborrat tots. Una ordre d’un Medici es compleix.'] },
            { pregunta: 'On eres quan va sonar la campana?', resposta: ['Al taulell, amb Bianca. La meva capa era al penjador. Vaig perdre el fermall fa setmanes. Un fermall és la peça que tanca la capa.'] },
            { pregunta: 'Com podem comprovar el que dius?', resposta: ['Pregunteu a Piero de’ Medici què va demanar. I pregunteu a Benozzo Gozzoli què hi va pintar.'] }
          ] },
        { id: 'neri-fabbri', nom: 'Neri Fabbri', tipus: 'fitxa', retrat: img('sospitos-d.webp', '4:5', 'Retrat de Neri Fabbri'),
          dades: [['Nom', 'Neri Fabbri'], ['Edat', '31 anys'], ['Relació amb la víctima', 'Venia pigments, els colors per pintar'], ['Possible mòbil', 'Niccolò el volia denunciar'], ['Coartada', '<span class="coartada">Al pati, amb una capa grisa</span>']],
          interrogatori: [
            { pregunta: 'Per què Niccolò et volia denunciar?', resposta: ['Vaig canviar part d’un pigment car per un de més barat. Ho vaig tornar a pagar. Ell encara em deia lladre.'] },
            { pregunta: 'On eres al migdia?', resposta: ['Era al pati. Sí, duia una capa grisa. Mitja Florència en té una.'] },
            { pregunta: 'Què vas veure a la capella?', resposta: ['A les parets hi ha gent vestida com prínceps. Entre la gentada, un home porta lletres al barret. Jo sé qui és.'] },
            { pregunta: 'Com podem comprovar el que dius?', resposta: ['Mireu què hi ha escrit al barret. Després pregunteu-ho a Benozzo Gozzoli.'] }
          ] }
      ],
      fitxa: ['Interrogatori dels sospitosos', [
        ['Comparo les declaracions', 'Obre els quatre retrats. Clica les quatre preguntes. Busca què va passar, on era i com es pot comprovar. El mòbil és el motiu. Deixa espai per afegir-hi pistes.',
          [['Nom', 'Quin problema tenia amb la víctima?', 'On diu que era?', 'Quin detall puc comprovar?'], ['Bianca', '…', '…', '…'], ['Rinaldo', '…', '…', '…'], ['Agnese', '…', '…', '…'], ['Neri', '…', '…', '…']]]
      ]]
    },
    {
      id: 'testimonis', num: '03', titol: 'Els testimonis històrics', objecte: 'retrats',
      objectiu: 'Saber qui ens pot ajudar a comprovar les declaracions.',
      avis: 'Aquesta persona va existir. L’entrevista és una recreació amb finalitat educativa. No va veure el crim.',
      documents: [
        { id: 'cosimo', nom: 'Cosimo de’ Medici', tipus: 'fitxa', retrat: img('testimoni-1.webp', '4:5', 'Retrat de Cosimo de’ Medici'),
          dades: [['Nom', 'Cosimo de’ Medici'], ['Ens hi envia…', 'Bianca Vanni ' + cita('Pregunteu a Cosimo de’ Medici per què en aquest palau entra tanta gent a parlar de diners.')], ['Volem comprovar…', 'Com era el palau i per què s’hi rebien convidats']],
          text: ['És banquer i cap de la família Medici. Va encarregar el palau. Coneix l’edifici i sap per què el va voler així. No pot dir qui era al taulell al migdia. Això ho ha de dir algú que hi fos.'],
          interrogatori: [
            { pregunta: 'Per què una família de banquers necessita un palau?', resposta: ['La gent ens confia els seus diners. Quan un client veu una casa gran i ben feta, pensa que som rics i de fiar. Per això la vaig encarregar a un bon arquitecte, Michelozzo.'] },
            { pregunta: 'Què veu un convidat quan arriba?', resposta: ['A baix veu blocs de pedra que sobresurten, com els d’una fortalesa. Als pisos de dalt la pedra és més llisa. A dins hi ha un pati i, al primer pis, una capella privada.'] },
            { pregunta: 'Què hi guanyeu pagant artistes?', resposta: ['D’això se’n diu mecenatge. Un mecenes paga obres d’art i també guanya prestigi. Mireu qui viatja al costat dels Reis Mags a la capella. Els convidats hi podien reconèixer cares de la ciutat.'] }
          ],
          recerca: [va('arxiu/palau', 'Obre F1 i compara la pedra de cada pis →'), va('sospitosos/bianca-vanni', 'Torna a la declaració de Bianca →')] },
        { id: 'piero', nom: 'Piero de’ Medici', tipus: 'fitxa', retrat: img('testimoni-2.webp', '4:5', 'Retrat de Piero de’ Medici'),
          dades: [['Nom', 'Piero de’ Medici'], ['Ens hi envia…', 'Rinaldo Corsi ' + cita('Per saber què es va demanar al pintor, busqueu la correspondència dels Medici.') + '<br>Agnese Lotti ' + cita('Pregunteu a Piero de’ Medici què va demanar.')], ['Volem comprovar…', 'Què es va demanar al pintor i si una ordre demostra que la feina es va fer']],
          text: ['És fill de Cosimo. Seguia de prop les pintures de la capella i rebia cartes del pintor. Sap què va demanar. No sap què hi ha apuntat a la caixa de Niccolò.'],
          interrogatori: [
            { pregunta: 'Qui decidia què es pintava?', resposta: ['Benozzo pintava i jo volia saber com anava la feina. Quan era fora de Florència, ens escrivíem. Roberto Martelli també hi deia la seva.'] },
            { pregunta: 'Què no et va agradar de la pintura?', resposta: ['Uns serafins que hi havia al cel, prop de l’altar. Un serafí és un àngel que es representa només amb un cap i unes ales. Volia que els traguessin.'] },
            { pregunta: 'Si tu ho demanaves, ja estava fet?', resposta: ['No sempre. Una ordre explica què volia jo. Per saber què va passar, busqueu qui va defensar els serafins i mireu què hi ha a la paret.'] }
          ],
          recerca: [va('arxiu/cartes', 'Obre F4 i busca qui opinava sobre els serafins →'), va('arxiu/angels', 'Obre F3 i mira la paret de l’altar →'), va('sospitosos/rinaldo-corsi', 'Torna a la declaració de Rinaldo →'), va('sospitosos/agnese-lotti', 'Torna a la declaració d’Agnese →')] },
        { id: 'gozzoli', nom: 'Benozzo Gozzoli', tipus: 'fitxa', retrat: img('testimoni-3.webp', '4:5', 'Retrat de Benozzo Gozzoli'),
          dades: [['Nom', 'Benozzo Gozzoli'], ['Ens hi envia…', 'Agnese Lotti ' + cita('Pregunteu a Benozzo Gozzoli què hi va pintar.') + '<br>Neri Fabbri ' + cita('Mireu què hi ha escrit al barret.')], ['Volem comprovar…', 'Què hi ha pintat prop de l’altar i qui és l’home del barret']],
          text: ['És el pintor de la capella. Coneix cada paret i sap què hi va pintar. Cap al 1463 va marxar a San Gimignano. No consta que fos a Florència el dia del crim i no pot dir on era ningú al migdia.'],
          interrogatori: [
            { pregunta: 'Com podem saber qui va fer la pintura?', resposta: ['Entre la gent que acompanya els Reis Mags hi ha un home amb lletres al barret. Són dues paraules en llatí. Busqueu-les i copieu-les tal com estan escrites.'] },
            { pregunta: 'Tots els àngels són iguals?', resposta: ['No. N’hi ha de drets i n’hi ha d’agenollats. Per damunt seu, al cel, n’hi ha uns altres que només tenen cap i ales. Mireu de quin color són i compteu les ales que envolten cada cara.'] },
            { pregunta: 'És important on es troba cada pintura?', resposta: ['Sí. El seguici dels Reis Mags és a les parets de la sala. El seguici és el grup que els acompanya. Els àngels són a l’espai de l’altar, que s’anomena scarsella. Si els busqueu entre els cavalls, no els trobareu.'] }
          ],
          recerca: [va('arxiu/angels', 'Obre F3 i mira els colors dels àngels →'), va('arxiu/viatge', 'Obre F2 i busca el barret →'), va('sospitosos/agnese-lotti', 'Torna a la declaració d’Agnese →'), va('sospitosos/neri-fabbri', 'Torna a la declaració de Neri →')] }
      ],
      fitxa: ['Els personatges reals del Renaixement', [
        ['Investigo tres persones reals', 'Obre els tres retrats i consulta els apunts. Busca a les fonts l’època de cadascú. Fes una fitxa curta per persona.',
          'Nom i època → …', 'Ofici o funció → …', 'Obra o text → …', 'Va aportar …', 'M’ajuda a entendre …', 'Ho he trobat a …']
      ]]
    },
    {
      id: 'proves', num: '04', titol: 'Les proves', objecte: 'sobre',
      objectiu: 'Relacionar les proves per saber què es va pagar i qui era a la cambra.',
      documents: [
        { id: 'p1', codi: 'P1', nom: 'Caixa dels encàrrecs', tipus: 'document', paper: 'registre', imatges: [img('p1.webp', '3:2', 'Full del llibre de caixa de 1459', 'P1 · Caixa dels encàrrecs')],
          text: transcripcio('<p>Extracte de 1459. Un extracte és un resum dels moviments de diners. Totes les sortides són per a la mateixa capella.</p>' + taula([
            ['Data', 'Rebut', 'Concepte', 'Florins'], ['', '', 'Saldo inicial', '100'],
            ['03/08', 'R17', 'Preparació del mur', '24'], ['10/08', 'R18', 'Pigments i pa d’or', '32'],
            ['21/11', 'R19', 'Retirada definitiva de tots els caps alats vermells de la zona de l’altar', '18'],
            ['30/11', 'R20', 'Desmuntatge de bastides', '12'], ['', '', 'Saldo de tancament', '14']]) +
            '<p>La caixa es va segellar fins a la revisió. Avui, en obrir-la, hi ha 14 florins.</p><p>El saldo són els diners que queden. El pa d’or són làmines molt fines d’or. Les bastides són les plataformes per treballar enlaire.</p>') },
        { id: 'p2', codi: 'P2', nom: 'Quadern dels operaris', tipus: 'document', paper: 'quadern', imatges: [img('p2.webp', '3:2', 'Pàgines d’un quadern de feina', 'P2 · Quadern dels operaris')],
          text: transcripcio('<p>Feines certificades, amb rebut i signatura dels treballadors.</p><p>R17 · R18 · R20</p><p>A la pàgina de R19 hi diu «Ordre en discussió. Cap operari enviat».</p><p>La revisió confirma que cap altre taller va intervenir i que no es van tornar a pintar els caps.</p>') },
        { id: 'p3', codi: 'P3', nom: 'El taló del cobrament', tipus: 'document', paper: 'mostrari', imatges: [img('p3.webp', '3:2', 'Rebut i registre de marques de proveïdors', 'P3 · El taló del cobrament')],
          text: transcripcio('<p>El rebut R19 diu «Lliurat en mà a la titular de la marca de les dues claus creuades».</p><p>La caixa només paga al titular en persona. El titular és qui té la marca al seu nom.</p>' + taula([['Registre de proveïdors', 'Marca'], ['Neri Fabbri', 'Una clau sola'], ['Agnese Lotti', 'Dues claus creuades'], ['Bianca Vanni', 'Sense marca'], ['Rinaldo Corsi', 'Sense marca']])) },
        { id: 'p4', codi: 'P4', nom: 'Declaració de l’ajudant', tipus: 'document', paper: 'carta', imatges: [img('p4.webp', '3:2', 'Declaració manuscrita', 'P4 · Declaració de l’ajudant')],
          text: transcripcio('<p>«A la llum del pati vaig veure una capa grisa. La persona que fugia es va enganxar al ganxo de la porta. Una meitat del fermall va caure als meus peus. L’altra va quedar cosida a la capa. No vaig veure la cara.»</p>') },
        { id: 'p5', codi: 'P5', nom: 'El penjador i les capes', tipus: 'document', paper: 'inventari', imatges: [img('p5.webp', '3:2', 'Nota del porter sobre les capes', 'P5 · El penjador i les capes')],
          text: transcripcio('<p>Just abans de la campanada, el porter va veure els quatre citats.</p>' + taula([['Nom', 'Fermall de la capa'], ['Bianca', 'Fusta'], ['Neri', 'Fusta'], ['Rinaldo', 'Metall'], ['Agnese', 'Metall']]) + '<p>Els dos fermalls de metall són del mateix orfebre. Un orfebre treballa els metalls. El fragment del terra és de metall. El model és corrent. Podria ser de qualsevol dels dos.</p>') },
        { id: 'p6', codi: 'P6', nom: 'El taulell de canvi', tipus: 'document', paper: 'mecanografiat', imatges: [img('p6.webp', '3:2', 'Declaració de la canviadora', 'P6 · El taulell de canvi')],
          text: transcripcio('<p>Declara la canviadora.</p><p>«Bianca i jo vam veure Rinaldo pel finestró durant tota la campanada, fins que l’ajudant va cridar. Ens mirava des del pati. Ningú més era amb nosaltres al taulell.»</p><p>El finestró dona a l’extrem oposat del pati, lluny de la sortida de la cambra.</p>') },
        { id: 'p7', codi: 'P7', nom: 'Informe de l’orfebre', tipus: 'document', paper: 'antic', imatges: [img('p7.webp', '3:2', 'Informe de l’orfebre', 'P7 · Informe de l’orfebre')],
          text: '<p class="avis">Aquest informe està segellat. Primer escriu a la llibreta la hipòtesi de l’apartat 02.</p><details class="transcripcio-prova segellat"><summary>Ja he escrit la hipòtesi. Obre l’informe</summary><p>L’orfebre ha provat el fragment amb els dos fermalls metàl·lics.</p><p>El de Rinaldo es conserva sencer. A l’altre li falta una meitat. Les vores trencades i una ratlla gravada encaixen exactament amb el fragment recollit per l’ajudant.</p><p>Els guàrdies van retenir els quatre citats abans que s’intercanviessin cap peça de roba.</p></details>' }
      ],
      fitxa: ['Tres investigacions', [
        ['El pagament', `Obre ${va('proves/p1', 'P1')}, ${va('proves/p2', 'P2')} i ${va('proves/p3', 'P3')}. Resta totes les sortides amb paper i llapis. Després torna-hi només amb les feines certificades. Es va fer tota la feina pagada?`,
          'Quadren els diners? → 100 − … = …', 'Amb les feines certificades haurien de quedar … florins.', 'Es va fer la feina pagada? → El rebut R… … perquè …', 'Aquest rebut el va cobrar …'],
        ['El recorregut', `Obre ${va('proves/p4', 'P4')}, ${va('proves/p5', 'P5')} i ${va('proves/p6', 'P6')}. Dibuixa la cambra, el pati i el taulell. Situa-hi cada persona. Qui era a la cambra quan va sonar la campana?`,
          'Puc descartar … perquè la prova P… diu …', 'La meva hipòtesi és que a la cambra hi havia … perquè …'],
        ['El fermall', `Obre ${va('proves/p7', 'P7')} quan hagis escrit la hipòtesi. Què hi afegeix aquest informe?`,
          'P7 confirma / canvia la meva hipòtesi perquè …'],
        ['La meva conclusió', 'Torna a la taula del pas 2. Afegeix-hi només el que ha canviat. Aquí escriu una sola frase.',
          'Les proves P…, P… i P… juntes indiquen que …']
      ]]
    },
    {
      id: 'arxiu', num: '05', titol: 'L’arxiu històric', objecte: 'llibre',
      objectiu: 'Comprovar les quatre versions amb el palau, les pintures de la capella i les cartes dels Medici.',
      documents: [
        { id: 'palau', nom: 'Bianca Vanni · F1 El palau i la capella', tipus: 'obra', paper: 'antic',
          imatges: [img('f1-facana.webp', '3:2', 'Façana del Palau Medici Riccardi', 'El palau · Façana'), img('f1-capella.webp', '3:2', 'Interior de la capella dels Reis Mags', 'La capella dels Reis Mags · Vista general')],
          text: entrada({ id: 'bianca-vanni', nom: 'Bianca', frase: 'Al taulell de canvi. Volia saber quant valien unes arracades.', experts: va('testimonis/cosimo', 'Cosimo de’ Medici →'),
            mirar: ['Compara la pedra de la planta baixa amb la dels pisos de dalt. Busca qui va encarregar el palau i qui el va projectar. Després mira la capella. Tenia dues entrades, una per a la família i una per als convidats.', 'La façana d’avui és més llarga que la del 1463. La família Riccardi la va ampliar al segle XVII.', 'Aquesta font només aporta context. El taulell de canvi és inventat pel joc.'],
            fonts: [FONT.facana, FONT.capella], ajuda: 'Les fitxes són en italià. <b>Bugnato</b> és la pedra que sobresurt. <b>Committente</b> és qui encarrega l’obra. <b>Cappella</b> vol dir capella.' }) },
        { id: 'cartes', nom: 'Rinaldo Corsi · F4 Les cartes i les inscripcions', tipus: 'obra', paper: 'antic',
          imatges: [img('f4-inscripcio.webp', '4:3', 'Detall amb una inscripció pintada a la paret est de la capella', 'La capella dels Reis Mags · Detall de la paret est')],
          text: entrada({ id: 'rinaldo-corsi', nom: 'Rinaldo', frase: 'La caixa quadra. Per saber què es va demanar al pintor, busqueu la correspondència dels Medici.', experts: va('testimonis/piero', 'Piero de’ Medici →'),
            mirar: ['Es conserven quatre cartes de l’estiu del 1459 sobre les pintures. Llegeix el resum de la mediateca. Busca què no agradava a Piero, qui ho va defensar i com va acabar la discussió.', `Compara-ho amb ${va('proves/p1', 'P1')}, ${va('proves/p2', 'P2')} i ${va('proves/p3', 'P3')}.`, 'A la mateixa pàgina busca l’apartat de les inscripcions. Són paraules pintades a la paret. Copia’n una i apunta on és.', 'Les paraules pintades són una font del segle XV. El resum de les cartes és un text d’avui. No el citis com si fossin paraules de Piero o de Benozzo.'],
            fonts: [FONT.viatge, FONT.angels, FONT.museu], ajuda: '<b>Lettere</b> vol dir cartes, <b>serafini</b> vol dir serafins i <b>iscrizioni</b> vol dir inscripcions. En llatí, <b>opus</b> vol dir obra i <b>semper</b> vol dir sempre.' }) },
        { id: 'angels', nom: 'Agnese Lotti · F3 Els àngels de l’altar', autor: 'Benozzo Gozzoli', tipus: 'obra', paper: 'antic',
          imatges: [img('f3-altar.webp', '3:4', 'Espai de l’altar de la capella dels Reis Mags', 'Els àngels de l’altar · Vista general'), img('f3-altar-detall.webp', '4:3', 'Detall de la part alta de les parets de l’altar', 'Els àngels de l’altar · Detall de la part alta')],
          text: entrada({ id: 'agnese-lotti', nom: 'Agnese', frase: 'Em van assegurar que els havien esborrat tots. Una ordre d’un Medici es compleix.', experts: va('testimonis/piero', 'Piero de’ Medici →') + '<br>' + va('testimonis/gozzoli', 'Benozzo Gozzoli →'),
            mirar: ['Mira la part alta de les parets, prop de l’altar. Aquest espai s’anomena scarsella. Busca caps envoltats d’ales. De quins dos colors són?', `Compara-ho amb la feina exacta que diu el rebut R19 a ${va('proves/p1', 'P1')}.`, `Les fotografies són d’avui. Pensa què demostren i què no. Per completar-ho, mira ${va('proves/p2', 'P2')} i les cartes de ${va('arxiu/cartes', 'F4')}.`],
            fonts: [FONT.angels], ajuda: '<b>Serafini</b> vol dir serafins i <b>cherubini</b> vol dir querubins. Busca a la fitxa el color de cadascun. <b>Quattro ali</b> vol dir quatre ales.' }) },
        { id: 'viatge', nom: 'Neri Fabbri · F2 El viatge dels Reis Mags', autor: 'Benozzo Gozzoli', tipus: 'obra', paper: 'antic',
          imatges: [img('f2-paret-est.webp', '5:4', 'El viatge dels Reis Mags, paret est de la capella', 'El viatge dels Reis Mags · Paret est'), img('f2-detall.webp', '1:1', 'Detall del seguici a la paret est', 'El viatge dels Reis Mags · Detall del seguici')],
          text: entrada({ id: 'neri-fabbri', nom: 'Neri', frase: 'Entre la gentada, un home porta lletres al barret. Jo sé qui és.', experts: va('testimonis/gozzoli', 'Benozzo Gozzoli →'),
            mirar: ['És una pintura mural. Vol dir que està feta directament sobre la paret. Busca entre les cares l’home que descriu Neri. Copia les lletres del barret.', 'Tria també dos detalls de la roba o dels animals. Què volien ensenyar als convidats?', `Reconèixer una pintura és una cosa. Saber on era algú al migdia és una altra. Per a això, torna a ${va('proves/p4', 'P4')} i ${va('proves/p5', 'P5')}.`],
            fonts: [FONT.viatge], ajuda: 'Busca a la fitxa l’apartat <b>iscrizioni</b> (inscripcions) i la paraula <b>copricapo</b> (barret). <b>Parete est</b> és la paret est. A F4 tens ajuda amb el llatí.' }) }
      ],
      fitxa: ['Comprovació de les quatre versions', [
        ['Comprovo les versions', 'Obre l’entrada de cada sospitós. Al final tria «És possible», «Es contradiu» o «No ho podem saber» i escriu per què. Que un lloc existeixi no prova que la persona hi fos.',
          [['Sospitós', 'Obra o font', 'Què hem descobert?', 'És possible la seva versió?'], ['Bianca', '…', '…', '…'], ['Rinaldo', '…', '…', '…'], ['Agnese', '…', '…', '…'], ['Neri', '…', '…', '…']]]
      ]]
    },
    {
      id: 'acusacio', num: '06', titol: 'Prepareu l’acusació', objecte: 'tribunal',
      objectiu: 'Defensar l’acusació amb proves i explicar el Renaixement.',
      documents: [
        { id: 'preguntes', nom: 'Guió del judici i preguntes', tipus: 'llista', paper: 'mecanografiat', numerada: true,
          elements: [
            '<strong>Identifiqueu el cas.</strong> Número, títol, noms de la parella, ciutat i any. Resumiu el crim en una frase.',
            '<strong>Situeu la ciutat.</strong> Mostreu Florència en un mapa. Qui tenia el poder el 1463? Com feien servir els Medici els encàrrecs artístics per mostrar-lo?',
            '<strong>Ensenyeu el lloc.</strong> Mostreu el palau i la capella. Per a què servien? Distingiu-los de la cambra i del taulell inventats pel joc.',
            '<strong>Presenteu tres persones reals.</strong> Expliqueu qui eren Cosimo de’ Medici, Piero de’ Medici i Benozzo Gozzoli. Qui pagava, qui vigilava la feina i qui pintava?',
            '<strong>Obra A · El viatge dels Reis Mags.</strong> Parla un membre de la parella. Mostreu l’obra sencera i marqueu una inscripció amb una fletxa. Què diu sobre l’artista o la família?',
            '<strong>Obra B · Els àngels de l’altar.</strong> Parla l’altre membre. Marqueu les figures de dos colors. Compareu-les amb el que diu el rebut R19. Compareu també les dues obres.',
            '<strong>Font escrita · Una inscripció pintada.</strong> Transcriviu-la i traduïu-la. Què ens diu sobre l’encàrrec? Què no ens diu?',
            '<strong>Comproveu una coartada.</strong> Què diu un sospitós? Contrasteu-ho amb una imatge o un document real. Què podeu confirmar i què és una deducció?',
            '<strong>Defenseu l’acusació.</strong> Separeu dues coses. Qui va cobrar una feina que no es va fer? Qui era a la cambra? Identifiqueu la persona acusada, el mòbil, l’oportunitat i dues proves numerades. Descarteu una alternativa. Digueu en una frase quina prova us ha fet canviar o mantenir la primera hipòtesi.',
            '<strong>Acrediteu les fonts.</strong> Indiqueu autor o institució, títol i enllaç de cada imatge i text. Separeu les fonts reals de les proves inventades. Deixeu-ho en pantalla.'
          ],
          nota: 'Canva de 4 minuts. Dediqueu 3 minuts als punts 1–7 i 1 minut als punts 8–9. Cadascú explica una obra amb títol, autoria, data, lloc, tècnica i un detall marcat. Les fitxes dels sospitosos es queden a la llibreta. Lliureu el Canva per Classroom.' }
      ],
      fitxa: ['Preparació del judici', [
        ['Escric la meva acusació', 'Primer treballa individualment. Revisa les taules i les proves abans de parlar amb la parella.',
          'Acuso … perquè …', 'Va tenir l’oportunitat de fer-ho quan …', 'La prova P… demostra …', 'La prova P… hi està relacionada perquè …', 'He descartat … perquè …'],
        ['Reviso la meva primera hipòtesi', 'Rellegeix el pas 1, apartat 03. Compara’l amb la teva acusació sense esborrar la primera versió.',
          'Al principi pensava que …', 'Ara mantinc o canvio la meva explicació perquè la prova P… mostra que …'],
        ['Preparo la meva intervenció', 'Ara compareu les conclusions i repartiu-vos les dues obres.',
          'Jo explicaré …', 'A la imatge assenyalaré …', 'Això ens ajuda a entendre el cas perquè …']
      ], 'Obriu el guió del judici i feu un sol Canva de 10 diapositives per parella. Incloeu les tres persones reals, les dues obres amb detalls marcats i una inscripció transcrita. Cadascú explica una obra. Assageu 4 minuts i lliureu el Canva a Classroom.']
    }
  ],
  credits: ['Portades del joc recreades amb IA. Les proves P1–P7 són fictícies.']
}
