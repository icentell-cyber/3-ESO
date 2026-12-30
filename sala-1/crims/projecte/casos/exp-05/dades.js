/* EXPEDIENT 05 — EL TRETZÈ COMENSAL
   Arxiu gràfic incorporat.
   ATENCIÓ: aquest fitxer és públic. */
const IMATGES_LLESTES = ["victima.webp","escena.webp","sospitos-a.webp","sospitos-b.webp","sospitos-c.webp","sospitos-d.webp","testimoni-1.webp","testimoni-2.webp","testimoni-3.webp","p1.webp","p2.webp","p3.webp","p4.webp","p5.webp","p6.webp","p7.webp","f2-crucifixio.webp","f2-crucifixio-detall.webp","f1-sopar.webp","f1-sopar-detall.webp"]

const CAS = {
  "num": "05",
  "titol": "El tretzè comensal",
  "ciutat": "Milà",
  "estat": "Cas obert",
  "foto": {
    "src": "../../imatges/indici-05.webp",
    "alt": "Expedient 05. El tretzè comensal.",
    "nota": "Santa Maria delle Grazie",
    "llest": true
  },
  "fitxa": [
    [
      "Ciutat",
      "Milà"
    ],
    [
      "Data del descobriment",
      "14 de desembre de 1498"
    ],
    [
      "Víctima",
      "Jacopo Neri"
    ],
    [
      "Edat",
      "48 anys"
    ],
    [
      "Professió",
      "Administrador dels donatius del convent"
    ],
    [
      "Lloc del crim",
      "Rebost del refectori de Santa Maria delle Grazie"
    ]
  ],
  "carpetes": [
    {
      "id": "escena",
      "num": "01",
      "titol": "L’escena del crim",
      "objecte": "carpeta",
      "objectiu": "Entendre què ha passat.",
      "documents": [
        {
          "id": "informe",
          "nom": "Informe policial",
          "tipus": "document",
          "paper": "mecanografiat",
          "portada": "instruccions",
          "text": "<div class=\"acta\"><p>Milà · 14 de desembre de 1498</p><h2>Què ha passat?</h2><p>Dotze benefactors sopaven al refectori, el menjador dels frares, sota la pintura que Leonardo da Vinci havia acabat feia poc. Algú havia afegit un tretzè nom a la llista, el de Jacopo Neri. Al costat hi deia «Per a Judes, que no hi falti el pa».</p><p>Una hora després, Jacopo ha aparegut mort d’una ganivetada al rebost. El rebost és l’habitació on es guarda el menjar.</p><h2>Què hi havia?</h2><p>Dins la màniga duia un full amb els noms de sis famílies que havien de rebre blat. Ningú no les ha trobat mai. A terra hi havia una bossa amb trenta peces de llautó sense valor.</p><h2>Què va veure la testimoni?</h2><p>Va veure sortir l’agressor del rebost just després del cop. La sala era fosca i no en va poder distingir la cara ni la roba, però el va seguir amb la mirada fins que es va asseure en una de les quatre cadires del centre.</p><h2>Què donem per segur?</h2><p>La persona que va sortir és l’autora del crim. No es va canviar de lloc. Al final les quatre cadires estaven ocupades.</p><span>Investigació oberta</span></div>"
        },
        {
          "id": "victima",
          "nom": "Fitxa de la víctima",
          "tipus": "fitxa",
          "titol": "Jacopo Neri",
          "retrat": {
            "src": "imatges/victima.webp",
            "fitxer": "victima.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Jacopo Neri",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Jacopo Neri"
            ],
            [
              "Edat",
              "48 anys"
            ],
            [
              "Professió",
              "Administrador dels donatius del convent"
            ],
            [
              "Ciutat",
              "Milà"
            ]
          ],
          "text": [
            "Jacopo administrava els donatius de blat que els benefactors feien al convent i vigilava que arribessin a les famílies pobres del barri. Al barri, però, corria el rumor que se’n quedava una part.",
            "Feia setmanes que revisava els lliuraments en secret. Aquella nit, davant de tots els benefactors, volia denunciar algú. Al marge d’un full va escriure «Quan es tanqui la porta, mireu la pintura. Hi ha finestres que no deixen passar l’aire»."
          ]
        },
        {
          "id": "reconstruccio",
          "nom": "Reconstrucció de l’escena",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "imatges/escena.webp",
              "fitxer": "escena.webp",
              "proporcio": "3:2",
              "alt": "Rebost amb tres marcadors. 1 a terra, 2 a la màniga i 3 a la porta.",
              "peu": "Recreació del joc. Els números grocs són per observar la foto.",
              "llest": true
            }
          ],
          "text": [
            "El refectori té una pintura a cada extrem. En una paret hi ha el Sant Sopar. A la paret del davant, la Crucifixió.",
            "El refectori i les dues pintures són reals. El rebost, el passadís i les quatre cadires són inventats."
          ]
        },
        {
          "id": "elements",
          "nom": "Anotacions de l’inspector",
          "tipus": "document",
          "paper": "inspector",
          "portada": "elements",
          "text": "<p class=\"dia\">Milà, 14 de desembre de 1498</p><p>Algú va afegir Jacopo a la llista de convidats i el va comparar amb Judes. Si era una broma, no m’ha fet cap gràcia.</p><p>A la màniga duia sis noms de família. Ningú del barri no els coneix.</p><p>He comptat trenta peces de llautó a la bossa. No valen res.</p><p class=\"marge\"><s>Eren diners robats.</s><br>Rectifico. Són peces d’atrezzo, com les del teatre. No són diners del convent.</p>"
        }
      ],
      "fitxa": [
        "Estudi de l’escena del crim",
        [
          [
            "Redacto l’informe",
            "Llegeix tots els documents del pas. Escriu un informe de sis a vuit línies amb les teves paraules. Inclou-hi què se sap del cert, qui ho diu i què falta per saber.",
            "El meu informe → …"
          ],
          [
            "Observo i interpreto",
            "Amplia la reconstrucció. Per a cada marcador, busca almenys dues explicacions possibles.",
            [
              [
                "Marcador",
                "Observació",
                "Una explicació",
                "Una altra explicació"
              ],
              [
                "1 · Terra",
                "…",
                "…",
                "…"
              ],
              [
                "2 · Màniga",
                "…",
                "…",
                "…"
              ],
              [
                "3 · Porta",
                "…",
                "…",
                "…"
              ]
            ]
          ],
          [
            "Formulo dues hipòtesis",
            "Escriu dues explicacions diferents del crim. Digues quina prova necessitaries per descartar-ne una.",
            "Hipòtesi A → …",
            "Hipòtesi B → …",
            "Per decidir entre totes dues necessitaria …"
          ]
        ]
      ]
    },
    {
      "id": "sospitosos",
      "num": "02",
      "titol": "Els sospitosos",
      "objecte": "fitxes",
      "objectiu": "Descobrir quin motiu tenia cadascú i on diu que era.",
      "avis": "Una coartada és el que explica una persona per demostrar que era en un altre lloc a l’hora del crim. Per exemple, «Aquella tarda era al mercat amb la meva cosina». Sempre s’ha de comprovar.",
      "documents": [
        {
          "id": "marta-lodi",
          "nom": "Marta Lodi",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-a.webp",
            "fitxer": "sospitos-a.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Marta Lodi",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Marta Lodi"
            ],
            [
              "Edat",
              "34 anys"
            ],
            [
              "Relació amb la víctima",
              "Fornera del convent"
            ],
            [
              "Possible mòbil",
              "Jacopo li controlava el pes del pa"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">A la cadira del costat de la cuina</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què et deien lladre?",
              "resposta": [
                "El pa pesava menys del que deia el rebut, perquè la farina que m’arribava també en pesava. Jacopo em feia pesar la massa davant de tothom, com si la lladre fos jo."
              ]
            },
            {
              "pregunta": "On seies?",
              "resposta": [
                "A la cadira del costat de la cuina. Des del meu lloc tenia el mural de les creus de cara."
              ]
            },
            {
              "pregunta": "I la bossa?",
              "resposta": [
                "La vaig cosir jo. Era per a una representació, una mena de càstig públic. Quan vaig sentir el crit vaig pensar que la broma ja havia començat."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Mireu en quina paret hi ha les creus. Pregunteu a Montorfano, que les va pintar."
              ]
            }
          ]
        },
        {
          "id": "fra-leone",
          "nom": "Fra Leone",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-b.webp",
            "fitxer": "sospitos-b.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Fra Leone",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Fra Leone"
            ],
            [
              "Edat",
              "53 anys"
            ],
            [
              "Relació amb la víctima",
              "Almoiner. Repartia les ajudes als pobres"
            ],
            [
              "Possible mòbil",
              "Creia que Jacopo es quedava el blat"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">No diu on era. Diu que va preparar la broma</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Qui va afegir el nom?",
              "resposta": [
                "Jo. Tothom pensava que Jacopo es quedava el blat. Volia fer-lo passar vergonya davant dels benefactors i que confessés."
              ]
            },
            {
              "pregunta": "Per què trenta peces?",
              "resposta": [
                "Busqueu a qui va vendre un amic. Jo volia que el missatge fos clar. Qualsevol benefactor que hagués mirat la paret l’havia d’entendre de seguida."
              ]
            },
            {
              "pregunta": "I les famílies?",
              "resposta": [
                "Vaig copiar la llista del proveïdor sense visitar-les. Ho hauria hagut de fer, perquè la meva feina és saber qui passa gana en aquest barri i no en coneixia cap."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Busqueu la bossa a la pintura de Leonardo. La meva broma surt d’allà."
              ]
            }
          ]
        },
        {
          "id": "bernardo-valli",
          "nom": "Bernardo Valli",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-c.webp",
            "fitxer": "sospitos-c.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Bernardo Valli",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Bernardo Valli"
            ],
            [
              "Edat",
              "40 anys"
            ],
            [
              "Relació amb la víctima",
              "Proveïdor del blat"
            ],
            [
              "Possible mòbil",
              "Jacopo revisava els seus lliuraments"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Al passadís. Diu que va veure Jacopo viu al pati</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "On era el blat?",
              "resposta": [
                "Vaig fer sis lliuraments, i en tinc els rebuts. Si les famílies han marxat del barri sense avisar, no és culpa meva."
              ]
            },
            {
              "pregunta": "Què vas veure?",
              "resposta": [
                "Des del passadís vaig veure Jacopo creuar el pati per la finestra del mig, just darrere del cap de Crist. Encara era viu."
              ]
            },
            {
              "pregunta": "Qui et podia reconèixer?",
              "resposta": [
                "El meu germà, però fa mesos que no ens parlem i dubto que vulgui declarar a favor meu. Els negocis entre parents no acaben mai bé."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Vaig veure el pati per la finestra. Busqueu-la a la paret de Leonardo. Si hi enteneu de línies, pregunteu a Luca Pacioli."
              ]
            }
          ]
        },
        {
          "id": "bianca-valli",
          "nom": "Bianca Valli",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-d.webp",
            "fitxer": "sospitos-d.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Bianca Valli",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Bianca Valli"
            ],
            [
              "Edat",
              "27 anys"
            ],
            [
              "Relació amb la víctima",
              "Escriventa. Copiava els rebuts"
            ],
            [
              "Possible mòbil",
              "Jacopo sabia que havia acceptat diners"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">A la seva cadira</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què els rebuts tenen la teva lletra?",
              "resposta": [
                "Soc jo qui els passa a net. Bernardo és el meu cosí. Em va pagar perquè no fes preguntes sobre una adreça que es repetia, i vaig agafar els diners perquè em volia casar."
              ]
            },
            {
              "pregunta": "Què volies de Jacopo?",
              "resposta": [
                "Que no expliqués al meu promès que havia acceptat diners. Li ho vaig demanar plorant i em va respondre que ja era massa tard."
              ]
            },
            {
              "pregunta": "Què va passar després del crit?",
              "resposta": [
                "Em vaig quedar a la cadira. Algú va córrer per darrere meu. No em vaig girar perquè tothom cridava i no volia que em relacionessin amb res."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Dibuixeu la sala i les quatre cadires. Luca Pacioli us ensenyarà a traçar una línia de visió."
              ]
            }
          ]
        }
      ],
      "fitxa": [
        "Interrogatori dels sospitosos",
        [
          [
            "Organitzo les declaracions",
            "Interroga els quatre sospitosos. Dissenya una taula pròpia per comparar-los. Decideix tu quines columnes necessites.",
            "Les meves columnes són …"
          ],
          [
            "Busco què no lliga",
            "Compara les declaracions entre elles i amb l’informe del pas 1. Què evita dir cadascú?",
            "… diu que … En canvi, … diu que …",
            "Hauria de comprovar …"
          ]
        ]
      ]
    },
    {
      "id": "testimonis",
      "num": "03",
      "titol": "Els testimonis històrics",
      "objecte": "retrats",
      "objectiu": "Saber qui ens pot ajudar a comprovar les declaracions.",
      "avis": "Aquesta persona va existir. L’entrevista és una recreació amb finalitat educativa. No va veure el crim.",
      "documents": [
        {
          "id": "leonardo",
          "nom": "Leonardo da Vinci",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-1.webp",
            "fitxer": "testimoni-1.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Leonardo da Vinci",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Leonardo da Vinci"
            ],
            [
              "Ens hi envia…",
              "Fra Leone <span class=\"cita\">«Busqueu la bossa a la pintura de Leonardo.»</span><br>Bernardo Valli <span class=\"cita\">«Busqueu-la a la paret de Leonardo.»</span>"
            ],
            [
              "Volem comprovar…",
              "Què hi ha pintat a la paret i si les finestres són de veritat"
            ]
          ],
          "text": [
            "És pintor i enginyer. Va pintar el Sant Sopar per al duc de Milà. Coneix cada figura i cada línia de la paret. No va sopar amb els benefactors."
          ],
          "interrogatori": [
            {
              "pregunta": "Com fas que la sala sembli més llarga?",
              "resposta": [
                "Pinto un sostre amb línies que s’acosten. Sembla que la sala continuï dins la paret. Allargueu dues d’aquestes línies amb un regle i mireu on es troben. D’aquest lloc se’n diu punt de fuga."
              ]
            },
            {
              "pregunta": "Què fan els dotze amb les mans?",
              "resposta": [
                "Acaben de sentir una mala notícia. Un s’aixeca, un altre es defensa i un altre s’enretira. N’hi ha un que estreny alguna cosa amb la mà. Mireu què és."
              ]
            },
            {
              "pregunta": "Es pot mirar a través de les finestres del fons?",
              "resposta": [
                "Són pintura. Hi vaig fer un paisatge perquè l’ull s’hi perdés. Si hi passeu la mà, només toqueu paret."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/sopar-leone\">Obre F1 i busca la bossa →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/sopar-bernardo\">Obre F1 i mira les finestres del fons →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/fra-leone\">Torna a la declaració de Fra Leone →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/bernardo-valli\">Torna a la declaració de Bernardo →</a>"
          ]
        },
        {
          "id": "montorfano",
          "nom": "Giovanni Donato Montorfano",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-2.webp",
            "fitxer": "testimoni-2.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Giovanni Donato Montorfano",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Giovanni Donato Montorfano"
            ],
            [
              "Ens hi envia…",
              "Marta Lodi <span class=\"cita\">«Pregunteu a Montorfano, que les va pintar.»</span>"
            ],
            [
              "Volem comprovar…",
              "A quina paret són les creus i què es veu des de cada banda de la sala"
            ]
          ],
          "text": [
            "És pintor i treballa a Milà. Va pintar la Crucifixió a l’altra paret del mateix refectori. Coneix la sala. No sap qui seia a cada cadira."
          ],
          "interrogatori": [
            {
              "pregunta": "Què es veu si gires l’esquena al Sant Sopar?",
              "resposta": [
                "La meva Crucifixió. Són dues parets que es miren. Qui té una pintura al davant, té l’altra al darrere."
              ]
            },
            {
              "pregunta": "En què s’assemblen les dues pintures?",
              "resposta": [
                "Totes dues expliquen els últims dies de Jesús. Leonardo reparteix les figures en grups al voltant d’una taula. Jo omplo l’escena de gent, amb tres creus que sobresurten."
              ]
            },
            {
              "pregunta": "Estan pintades igual?",
              "resposta": [
                "No. La meva és un fresc. Es pinta sobre el guix humit i el color hi queda enganxat. Leonardo va pintar amb la paret seca i la seva obra s’ha fet malbé més de pressa."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/crucifixio\">Obre F2 i busca les creus →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/marta-lodi\">Torna a la declaració de Marta →</a>"
          ]
        },
        {
          "id": "pacioli",
          "nom": "Luca Pacioli",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-3.webp",
            "fitxer": "testimoni-3.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Luca Pacioli",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Luca Pacioli"
            ],
            [
              "Ens hi envia…",
              "Bernardo Valli <span class=\"cita\">«Si hi enteneu de línies, pregunteu a Luca Pacioli.»</span><br>Bianca Valli <span class=\"cita\">«Luca Pacioli us ensenyarà a traçar una línia de visió.»</span>"
            ],
            [
              "Volem comprovar…",
              "Com es fa servir una línia recta per saber què veu una persona"
            ]
          ],
          "text": [
            "És frare i matemàtic. Viu a Milà i és amic de Leonardo. Li ensenya matemàtiques. Van fer junts un llibre de geometria. Ell no va dissenyar el Sant Sopar."
          ],
          "interrogatori": [
            {
              "pregunta": "Què és una línia de visió?",
              "resposta": [
                "És una recta que va de l’ull fins a la cosa que mires. Si hi ha una cadira damunt d’aquesta recta, la veus alineada. La podeu dibuixar amb un regle."
              ]
            },
            {
              "pregunta": "Una finestra pintada té línia de visió cap al pati?",
              "resposta": [
                "No. La línia s’atura a la paret. Per veure el pati cal un forat de veritat."
              ]
            },
            {
              "pregunta": "Per què s’ha de vigilar amb l’esquerra i la dreta?",
              "resposta": [
                "Perquè canvien segons cap on mires. Si dues persones es miren de cara, l’esquerra d’una és la dreta de l’altra."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/sala\">Obre F3 i orienta les dues parets →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/sopar-bernardo\">Obre F1 i ressegueix les línies del sostre →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/bernardo-valli\">Torna a la declaració de Bernardo →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/bianca-valli\">Torna a la declaració de Bianca →</a>"
          ]
        }
      ],
      "fitxa": [
        "Els testimonis històrics",
        [
          [
            "Relaciono tres figures reals",
            "Consulta els tres retrats i les fonts del pas 5. Escriu un text de vuit línies que les relacioni. Explica l’època de cadascuna, què va aportar i quin límit té com a testimoni.",
            "El meu text → …",
            "Fonts que he fet servir → …"
          ]
        ]
      ]
    },
    {
      "id": "proves",
      "num": "04",
      "titol": "Les proves",
      "objecte": "sobre",
      "objectiu": "Relacionar el plànol, el blat i la broma per saber a quina cadira va anar l’agressor.",
      "documents": [
        {
          "id": "p1",
          "codi": "P1",
          "nom": "El plànol del joc",
          "tipus": "document",
          "paper": "mostrari",
          "imatges": [
            {
              "src": "imatges/p1.webp",
              "fitxer": "p1.webp",
              "proporcio": "3:2",
              "alt": "Quadrícula de vuit per vuit",
              "peu": "P1 · El plànol del joc",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Dibuixeu una quadrícula de vuit per vuit quadrats. L’origen és la cantonada inferior esquerra.</p><p>El mural del sopar ocupa tota la vora superior i la Crucifixió és a baix. La testimoni és a (0,0).</p><p>Dividiu l’amplada de la imatge completa de F1 en vuit parts iguals. Allargueu dues línies del sostre fins que es trobin i baixeu en vertical fins a la base del mural. Traslladeu aquest senyal a la quadrícula, a la divisió més propera de la vora superior.</p></details>"
        },
        {
          "id": "p2",
          "codi": "P2",
          "nom": "La línia de visió",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "imatges/p2.webp",
              "fitxer": "p2.webp",
              "proporcio": "3:2",
              "alt": "Declaració de la testimoni",
              "peu": "P2 · La línia de visió",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>La testimoni explica «Quan va seure, el centre del respatller va quedar alineat amb el senyal que hi havia sota el punt de fuga».</p><p>Uniu la testimoni amb el senyal. Les quatre cadires són a la fila horitzontal y = 4. Només una té el centre sobre aquesta línia.</p></details>"
        },
        {
          "id": "p3",
          "codi": "P3",
          "nom": "Les cadires",
          "tipus": "document",
          "paper": "inventari",
          "imatges": [
            {
              "src": "imatges/p3.webp",
              "fitxer": "p3.webp",
              "proporcio": "3:2",
              "alt": "Llista del notari",
              "peu": "P3 · Les cadires",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>A la fila y = 4, les cadires estan a x = 1, 2, 3 i 4.</p><p>El notari va copiar l’ordre mirant des del mural del sopar cap a la Crucifixió. D’esquerra a dreta va escriure «Marta, Bianca, Bernardo, Leone».</p></details>"
        },
        {
          "id": "p4",
          "codi": "P4",
          "nom": "Una obertura sospitosa",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "imatges/p4.webp",
              "fitxer": "p4.webp",
              "proporcio": "3:2",
              "alt": "Acta de l’inspector sobre les finestres",
              "peu": "P4 · Una obertura sospitosa",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>L’inspector va passar la mà per les tres finestres que hi ha dins la pintura. Va tocar una superfície contínua.</p><p>Entre el passadís i el pati no hi ha cap altra obertura en la direcció indicada pel proveïdor.</p></details>"
        },
        {
          "id": "p5",
          "codi": "P5",
          "nom": "El blat perdut",
          "tipus": "document",
          "paper": "registre",
          "imatges": [
            {
              "src": "imatges/p5.webp",
              "fitxer": "p5.webp",
              "proporcio": "3:2",
              "alt": "Rebuts del blat",
              "peu": "P5 · El blat perdut",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>El convent va pagar 18 sacs. Sis rebuts de tres sacs porten sis noms diferents.</p><p>Tots sis estan escrits amb la lletra de Bianca. Al revers hi ha la mateixa adreça, un magatzem arrendat pel proveïdor del convent. Arrendat vol dir llogat.</p><p>La inspecció hi troba els 18 sacs segellats.</p></details>"
        },
        {
          "id": "p6",
          "codi": "P6",
          "nom": "Una comèdia amarga",
          "tipus": "document",
          "paper": "carta",
          "imatges": [
            {
              "src": "imatges/p6.webp",
              "fitxer": "p6.webp",
              "proporcio": "3:2",
              "alt": "Rebut de l’atrezzo",
              "peu": "P6 · Una comèdia amarga",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>El rebut de l’atrezzo, signat per Leone, demana una bossa amb trenta fitxes per denunciar públicament «el traïdor». L’atrezzo són els objectes d’una obra de teatre.</p><p>El va cosignar la fornera dos dies abans de la mort. Cosignar vol dir signar al costat d’algú altre.</p><p>La bossa no conté diners del convent.</p></details>"
        },
        {
          "id": "p7",
          "codi": "P7",
          "nom": "La rectificació",
          "tipus": "document",
          "paper": "quadern",
          "imatges": [
            {
              "src": "imatges/p7.webp",
              "fitxer": "p7.webp",
              "proporcio": "3:2",
              "alt": "Nota de l’ajudant del notari",
              "peu": "P7 · La rectificació",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>L’ajudant del notari confirma l’ordre dels noms i que el notari tenia l’esquena tocant la paret del sopar.</p><p>Les quatre persones van ser identificades a les cadires.</p></details>"
        }
      ],
      "fitxa": [
        "La investigació",
        [
          [
            "La reconstrucció de la sala",
            "Fes un plànol a escala amb <a class=\"enllac-intern\" href=\"#proves/p1\">P1</a>, <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a>, <a class=\"enllac-intern\" href=\"#proves/p3\">P3</a> i <a class=\"enllac-intern\" href=\"#proves/p7\">P7</a>. Situa-hi els dos murals, la testimoni i les quatre persones. Justifica cada decisió, sobretot l’ordre de les cadires.",
            "El meu plànol i el meu raonament → …"
          ],
          [
            "El recorregut de l’agressor",
            "Traça la línia de visió. Quina cadira indica? Repassa el plànol des del punt de vista del notari abans de donar cap nom.",
            "El meu raonament → …"
          ],
          [
            "Els altres indicis",
            "Examina <a class=\"enllac-intern\" href=\"#proves/p4\">P4</a>, <a class=\"enllac-intern\" href=\"#proves/p5\">P5</a> i <a class=\"enllac-intern\" href=\"#proves/p6\">P6</a>. Contra qui apunta cada document? Quins fets estan relacionats amb el crim i quins no?",
            [
              [
                "Indici",
                "Contra qui apunta?",
                "Què demostra de debò?"
              ],
              [
                "…",
                "…",
                "…"
              ],
              [
                "…",
                "…",
                "…"
              ],
              [
                "…",
                "…",
                "…"
              ]
            ],
            "Quina relació hi ha entre la bossa, el blat i la mort? …"
          ],
          [
            "La meva conclusió",
            "Resumeix el raonament complet en tres frases encadenades. Cada frase ha de citar una prova.",
            "Les meves tres frases → …"
          ]
        ]
      ]
    },
    {
      "id": "arxiu",
      "num": "05",
      "titol": "L’arxiu històric",
      "objecte": "llibre",
      "objectiu": "Comprovar les versions amb les dues pintures del refectori i el text de l’Evangeli.",
      "documents": [
        {
          "id": "crucifixio",
          "nom": "Marta Lodi · F2 La Crucifixió",
          "autor": "Giovanni Donato Montorfano",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f2-crucifixio.webp",
              "fitxer": "f2-crucifixio.webp",
              "proporcio": "8:5",
              "alt": "La Crucifixió, de Montorfano",
              "peu": "La Crucifixió · Vista general",
              "llest": true
            },
            {
              "src": "imatges/f2-crucifixio-detall.webp",
              "fitxer": "f2-crucifixio-detall.webp",
              "proporcio": "4:3",
              "alt": "Detall del peu de la creu",
              "peu": "La Crucifixió · Detall",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Marta?</h2><p>«Des del meu lloc tenia el mural de les creus de cara.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/montorfano\">Giovanni Donato Montorfano →</a></p><h2>Què hi pots mirar?</h2><p>Busca les tres creus i el grup amb més gent. En quina paret de la sala és? Què té al davant?</p><p>Busca on va signar el pintor i quina data hi va posar.</p><p>Què pot confirmar aquesta pintura sobre el lloc on seia Marta? I què no?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://cenacolovinciano.org/en/museum/the-works/the-crucifixion-donato-montorfano-1460-ca-1502-ca/\" target=\"_blank\" rel=\"noopener noreferrer\">Museu del Cenacolo Vinciano | La Crucifixió ↗</a><a class=\"font-externa\" href=\"https://cenacolovinciano.org/wp-content/uploads/2024/11/Depliant-Cenacolo-SPA.pdf#page=4\" target=\"_blank\" rel=\"noopener noreferrer\">Museu del Cenacolo Vinciano | Guia en castellà del refectori ↗</a><details><summary>Necessites ajuda?</summary><p>La fitxa és en anglès. <b>Signed and dated</b> vol dir signada i datada. <b>South wall</b> vol dir paret sud.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/marta-lodi\">Torna a la declaració de Marta →</a></p></div>"
        },
        {
          "id": "sopar-leone",
          "nom": "Fra Leone · F1 El Sant Sopar",
          "autor": "Leonardo da Vinci",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f1-sopar.webp",
              "fitxer": "f1-sopar.webp",
              "proporcio": "44:23",
              "alt": "El Sant Sopar, de Leonardo da Vinci",
              "peu": "El Sant Sopar · Vista general",
              "llest": true
            },
            {
              "src": "imatges/f1-sopar-detall.webp",
              "fitxer": "f1-sopar-detall.webp",
              "proporcio": "4:3",
              "alt": "Detall d’uns comensals del Sant Sopar",
              "peu": "El Sant Sopar · Detall",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Fra Leone?</h2><p>«Busqueu a qui va vendre un amic. Jo volia que el missatge fos clar.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/leonardo\">Leonardo da Vinci →</a></p><h2>Què hi pots mirar?</h2><p>Mira les mans dels dotze. Qui estreny una bossa? Compara-la amb la bossa de <a class=\"enllac-intern\" href=\"#proves/p6\">P6</a>.</p><p>Llegeix també el vers de <a class=\"enllac-intern\" href=\"#arxiu/joan\">F4</a>. Quina relació hi ha entre la pintura, el vers i l’objecte trobat a terra?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://cenacolovinciano.org/en/museum/the-works/the-last-supper-leonardo-da-vinci-1452-1519/\" target=\"_blank\" rel=\"noopener noreferrer\">Museu del Cenacolo Vinciano | El Sant Sopar ↗</a><details><summary>Necessites ajuda?</summary><p>A la Bíblia, Judes ven Jesús per trenta monedes de plata. Per això la bossa i el número trenta el representen.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/fra-leone\">Torna a la declaració de Fra Leone →</a></p></div>"
        },
        {
          "id": "joan",
          "nom": "Fra Leone · F4 Evangeli de Joan, 13,21",
          "tipus": "document",
          "paper": "antic",
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Fra Leone?</h2><p>«Tothom pensava que Jacopo es quedava el blat.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/leonardo\">Leonardo da Vinci →</a></p><h2>Què hi pots mirar?</h2><p><em lang=\"la\">«Unus ex vobis tradet me.»</em><br>«Un de vosaltres em trairà.»</p><p>És la frase que acaba de dir Jesús a la pintura. Trair vol dir enganyar algú que confia en tu. Quins gestos provoca?</p><p>El vers diu qui el trairà? Què hauries de llegir a continuació?</p><p>El text és molt més antic que la pintura. Aquí es consulta en una edició moderna.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://press.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_evang-ioannem_lt.html\" target=\"_blank\" rel=\"noopener noreferrer\">Evangeli de Joan, 13,21 | Nova Vulgata ↗</a><details><summary>Necessites ajuda?</summary><p>La pàgina és en llatí. Busca el capítol <b>13</b> i el número <b>21</b>. <b>Tradet</b> ve del verb trair.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/fra-leone\">Torna a la declaració de Fra Leone →</a></p></div>"
        },
        {
          "id": "sopar-bernardo",
          "nom": "Bernardo Valli · F1 El Sant Sopar",
          "autor": "Leonardo da Vinci",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f1-sopar.webp",
              "fitxer": "f1-sopar.webp",
              "proporcio": "44:23",
              "alt": "El Sant Sopar, de Leonardo da Vinci",
              "peu": "El Sant Sopar · Vista general",
              "llest": true
            },
            {
              "src": "imatges/f1-sopar-detall.webp",
              "fitxer": "f1-sopar-detall.webp",
              "proporcio": "4:3",
              "alt": "Detall d’uns comensals del Sant Sopar",
              "peu": "El Sant Sopar · Detall",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Bernardo?</h2><p>«Des del passadís vaig veure Jacopo creuar el pati per la finestra del mig, just darrere del cap de Crist.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/leonardo\">Leonardo da Vinci →</a><br><a class=\"enllac-intern\" href=\"#testimonis/pacioli\">Luca Pacioli →</a></p><h2>Què hi pots mirar?</h2><p>Reconstrueix el que Bernardo diu que va veure. És compatible amb el que hi ha en aquesta paret?</p><p>Localitza el punt de fuga amb un regle. Per què creus que Leonardo el va posar en aquell lloc?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://cenacolovinciano.org/en/museum/the-works/the-last-supper-leonardo-da-vinci-1452-1519/\" target=\"_blank\" rel=\"noopener noreferrer\">Museu del Cenacolo Vinciano | El Sant Sopar ↗</a><a class=\"font-externa\" href=\"https://cenacolovinciano.org/wp-content/uploads/2024/11/Depliant-Cenacolo-SPA.pdf#page=4\" target=\"_blank\" rel=\"noopener noreferrer\">Museu del Cenacolo Vinciano | Guia en castellà del refectori ↗</a><details><summary>Necessites ajuda?</summary><p>La <b>perspectiva</b> és la manera de dibuixar que fa veure profunditat. El <b>punt de fuga</b> és on es troben les línies que s’allunyen.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/bernardo-valli\">Torna a la declaració de Bernardo →</a></p></div>"
        },
        {
          "id": "sala",
          "nom": "Bianca Valli · F3 El refectori i les seves parets",
          "tipus": "document",
          "paper": "antic",
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Bianca?</h2><p>«Em vaig quedar a la cadira. Algú va córrer per darrere meu.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/pacioli\">Luca Pacioli →</a></p><h2>Què hi pots mirar?</h2><p>Busca a la guia per a què servia la sala, qui va encarregar el Sant Sopar i quina tècnica té cada pintura.</p><p>Apunta quina paret és el nord i quina és el sud. Després compara la sala real amb la quadrícula inventada de <a class=\"enllac-intern\" href=\"#proves/p1\">P1</a>.</p><p>Quins documents necessites per completar el que la guia no pot dir sobre Bianca?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://cenacolovinciano.org/wp-content/uploads/2024/11/Depliant-Cenacolo-SPA.pdf#page=4\" target=\"_blank\" rel=\"noopener noreferrer\">Museu del Cenacolo Vinciano | Guia en castellà del refectori ↗</a><a class=\"font-externa\" href=\"https://mostre.museogalileo.it/bibliotecaleonardo/index.php/it/3-un-mondo-di-libri/3-7-il-sodalizio-con-luca-pacioli\" target=\"_blank\" rel=\"noopener noreferrer\">Museo Galileo | L’amistat amb Luca Pacioli ↗</a><details><summary>Necessites ajuda?</summary><p>La guia és en castellà. La pàgina de Pacioli és en italià. <b>Amico</b> vol dir amic i <b>maestro</b> vol dir mestre.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/bianca-valli\">Torna a la declaració de Bianca →</a></p></div>"
        }
      ],
      "fitxa": [
        "Contrast de les quatre versions",
        [
          [
            "Contrasto les versions",
            "Consulta les fonts de cada sospitós. Valora cada versió i explica també què no pot demostrar la font.",
            [
              [
                "Sospitós",
                "Font i dada concreta",
                "Valoració raonada",
                "Què no demostra?"
              ],
              [
                "Marta",
                "…",
                "…",
                "…"
              ],
              [
                "Fra Leone",
                "…",
                "…",
                "…"
              ],
              [
                "Bernardo",
                "…",
                "…",
                "…"
              ],
              [
                "Bianca",
                "…",
                "…",
                "…"
              ]
            ]
          ],
          [
            "Interpreto les dues pintures",
            "Leonardo i Montorfano van decorar la mateixa sala per als mateixos frares. Compara la tècnica, la composició i el moment que representen. Quina relació tenen amb la funció de la sala?",
            "El meu text → …"
          ]
        ]
      ]
    },
    {
      "id": "acusacio",
      "num": "06",
      "titol": "Prepareu l’acusació",
      "objecte": "tribunal",
      "objectiu": "Defensar l’acusació amb proves i explicar el Renaixement.",
      "documents": [
        {
          "id": "preguntes",
          "nom": "Guió del judici i preguntes",
          "tipus": "llista",
          "paper": "mecanografiat",
          "numerada": true,
          "elements": [
            "<strong>Identifiqueu el cas.</strong> Número, títol, noms de la parella, ciutat i any. Resumiu el crim en una frase.",
            "<strong>Situeu la ciutat.</strong> Mostreu Milà en un mapa. Qui era el duc? Quines obres va encarregar per a Santa Maria delle Grazie?",
            "<strong>Ensenyeu el lloc.</strong> Mostreu el refectori amb les dues parets. Per a què servia? Què hi ha inventat el joc?",
            "<strong>Presenteu tres persones reals.</strong> Leonardo da Vinci, Giovanni Donato Montorfano i Luca Pacioli. Expliqueu què feia cadascun i un vincle entre ells.",
            "<strong>Obra A · El Sant Sopar.</strong> Parla un membre de la parella. Traça les línies del sostre. Marca qui duu la bossa. Què pot fer equivocar un investigador?",
            "<strong>Obra B · La Crucifixió.</strong> Parla l’altre membre. Compara com es reparteixen les figures a les dues obres. Situa les dues parets en un plànol.",
            "<strong>Font escrita · Joan 13,21.</strong> Llegiu el vers. Quina notícia explica els gestos? Què no ens diu?",
            "<strong>Comproveu una coartada.</strong> Què diu un sospitós? Contrasteu-ho amb una pintura. Què podeu confirmar i què és una deducció?",
            "<strong>Defenseu l’acusació.</strong> Mostreu el plànol amb la línia de visió. A quina cadira va anar l’agressor i qui hi seia? Relacioneu mòbil, oportunitat i dues proves numerades. Descarteu una alternativa. Digueu en una frase quina prova us ha fet canviar o mantenir la primera hipòtesi.",
            "<strong>Acrediteu les fonts.</strong> Indiqueu autor o institució, títol i enllaç de cada imatge i text. Separeu les fonts reals de les proves inventades. Deixeu-ho en pantalla."
          ],
          "nota": "Canva de 4 minuts. Dediqueu 3 minuts als punts 1–7 i 1 minut als punts 8–9. Cadascú explica una obra amb títol, autoria, data, lloc, tècnica i un detall marcat. Les fitxes dels sospitosos es queden a la llibreta. Lliureu el Canva per Classroom."
        }
      ],
      "fitxa": [
        "Preparació del judici",
        [
          [
            "Escric la meva acusació",
            "Treballa individualment. Escriu una argumentació de deu a dotze línies. Ha d’incloure el mòbil, l’oportunitat, almenys tres proves relacionades i el motiu pel qual descartes els altres tres sospitosos.",
            "La meva argumentació → …"
          ],
          [
            "Em poso al lloc de la defensa",
            "Quin és el punt més feble de la teva acusació? Escriu l’objecció i la teva resposta.",
            "La defensa podria dir que …",
            "Jo respondria que …"
          ],
          [
            "Reviso les meves hipòtesis",
            "Rellegeix el pas 1, apartat 03, sense esborrar-lo. Què t’ha fet canviar o mantenir l’explicació?",
            "Ara penso que … perquè …"
          ],
          [
            "Preparo la meva intervenció",
            "Compareu les argumentacions, trieu la més sòlida i repartiu-vos les dues obres.",
            "Jo explicaré …",
            "El detall que assenyalaré és … perquè …"
          ]
        ],
        "Obriu el guió del judici i feu un sol Canva de 10 diapositives per parella. Incloeu les tres figures reals, les dues obres amb detalls marcats i el vers de Joan. Cadascú explica una obra. Assageu 4 minuts i lliureu el Canva a Classroom."
      ]
    }
  ],
  "credits": [
    "Portades, escenes i retrats recreats amb IA. Els marcadors són moderns. Les proves P1–P7 són fictícies.",
    "<a href=\"https://cenacolovinciano.org/wp-content/uploads/2019/08/Museo-Cenacolo-Vinciano-Sitoweb-Crocefissione-Bramante-Donato-1.jpg\">La Crucifixió, de Montorfano</a> · cenacolovinciano.org · Reproducció o detall.",
    "<a href=\"https://commons.wikimedia.org/wiki/File:The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg\">El Sant Sopar, de Leonardo da Vinci</a> · commons.wikimedia.org · Reproducció o detall."
  ]
}

// Activa les imatges que ja s'han desat
CAS.carpetes.forEach(c => c.documents.forEach(d => [...(d.imatges || []), ...(d.retrat ? [d.retrat] : [])].forEach(m => { if (IMATGES_LLESTES.includes(m.fitxer)) m.llest = true })))

