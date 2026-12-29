/* EXPEDIENT 06 — EL MESTRE DE LES PEDRES
   Imatges pendents: deseu el fitxer a exp-06/imatges/ amb el nom previst i afegiu-ne el nom a IMATGES_LLESTES.
   Mentre no hi és, la web en reserva l'espai buit i no el carrega.
   ATENCIÓ: aquest fitxer és públic. */
const IMATGES_LLESTES = []

const CAS = {
  "num": "06",
  "titol": "El mestre de les pedres",
  "ciutat": "Milà",
  "estat": "Cas obert",
  "foto": {
    "src": "../../imatges/indici-06.webp",
    "alt": "Expedient 06. El mestre de les pedres.",
    "nota": "Catedral de Milà",
    "llest": true
  },
  "fitxa": [
    [
      "Ciutat",
      "Milà"
    ],
    [
      "Data del descobriment",
      "24 de setembre de 1500"
    ],
    [
      "Víctima",
      "Ottavio Bruni"
    ],
    [
      "Edat",
      "62 anys"
    ],
    [
      "Professió",
      "Mestre d’un taller de picapedrers"
    ],
    [
      "Lloc del crim",
      "Plataforma de les obres de la catedral"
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
          "text": "<div class=\"acta\"><p>Milà · 24 de setembre de 1500</p><h2>Què ha passat?</h2><p>Ottavio inspeccionava unes maquetes dalt d’una plataforma. Algú l’ha empès i ha mort en caure.</p><h2>Què va veure l’aprenenta?</h2><p>Era a baix. Ha sentit una discussió i ha vist l’empenta. Una vela li tapava la cara de l’agressor. Al coll li penjava una placa rectangular amb dos motius tallats.</p><h2>Què hi havia?</h2><p>Al calaix d’Ottavio hi havia dues versions de la seva decisió, un projecte copiat i una denúncia sense enviar. També hi havia una làpida amb el seu nom. Era un regal de broma dels treballadors.</p><h2>Què donem per segur?</h2><p>Només els quatre candidats podien pujar a la plataforma. Cadascú duia una placa al coll, fixada amb una cinta i un segell de cera. Els segells continuaven intactes quan els van identificar.</p><span>Investigació oberta</span></div>"
        },
        {
          "id": "victima",
          "nom": "Fitxa de la víctima",
          "tipus": "fitxa",
          "titol": "Ottavio Bruni",
          "retrat": {
            "src": "imatges/victima.webp",
            "fitxer": "victima.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Ottavio Bruni",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Ottavio Bruni"
            ],
            [
              "Edat",
              "62 anys"
            ],
            [
              "Professió",
              "Mestre d’un taller de picapedrers"
            ],
            [
              "Ciutat",
              "Milà"
            ]
          ],
          "text": [
            "Un picapedrer talla i treballa la pedra. Ottavio dirigia un taller de les obres de la catedral. Estava a punt de retirar-se.",
            "Havia promès deixar el taller a la persona que presentés el millor disseny per a una capella. Aquell matí va descobrir que algú havia canviat les etiquetes de les maquetes. Una maqueta és un model petit d’un edifici."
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
              "alt": "Plataforma d’obres amb tres marcadors. 1 a la barana, 2 a les maquetes i 3 al calaix.",
              "peu": "Recreació del joc. Els números grocs són per observar la foto.",
              "llest": false
            }
          ],
          "text": [
            "La plataforma és alta i té una barana. Al damunt hi ha una taula amb les maquetes i un moble amb un calaix. Una vela penja a un costat i tapa part de la vista des de baix.",
            "El concurs, el taller i la plataforma són inventats. La catedral de Milà és real."
          ]
        },
        {
          "id": "elements",
          "nom": "Anotacions de l’inspector",
          "tipus": "document",
          "paper": "inspector",
          "portada": "elements",
          "text": "<p class=\"dia\">Milà, 24 de setembre de 1500</p><p>L’aprenenta va veure l’empenta. Una vela li tapava la cara de l’agressor.</p><p>Recorda una placa amb dos motius. Els descriu molt bé. Diu que l’ordre és important.</p><p>He trobat una làpida amb el nom d’Ottavio. M’ha fet esgarrifar.</p><p class=\"marge\"><s>Algú tenia preparada la seva mort.</s><br>Rectifico. La làpida era una broma dels treballadors per al dia que es retirés. Encara no sé què hi té a veure.</p>"
        }
      ],
      "fitxa": [
        "Estudi de l’escena del crim",
        [
          [
            "Identifico el cas",
            "Llegeix l’informe i la fitxa de la víctima. Si falta alguna dada, escriu «pendent de confirmar».",
            "Ciutat i data → …",
            "Lloc exacte → …",
            "Nom i edat de la víctima → …",
            "La seva feina era …",
            "Va morir perquè …"
          ],
          [
            "Observo l’escena del crim",
            "Amplia la reconstrucció. Copia la taula amb tres files. Escriu primer què veus i després què creus que vol dir.",
            [
              [
                "Número",
                "Què hi veig?",
                "Què em fa pensar?"
              ],
              [
                "1 · Barana",
                "…",
                "…"
              ],
              [
                "2 · Maquetes",
                "…",
                "…"
              ],
              [
                "3 · Calaix",
                "…",
                "…"
              ]
            ]
          ],
          [
            "Formulo la meva primera hipòtesi",
            "Llegeix les anotacions de l’inspector sense copiar-les. Tria una pista i completa les dues frases. Encara no cal acusar ningú. Guarda la teva explicació per al judici.",
            "Crec que …",
            "Ho penso perquè …"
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
          "id": "pietro-bruni",
          "nom": "Pietro Bruni",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-a.webp",
            "fitxer": "sospitos-a.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Pietro Bruni",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Pietro Bruni"
            ],
            [
              "Edat",
              "30 anys"
            ],
            [
              "Relació amb la víctima",
              "Nebot del mestre"
            ],
            [
              "Possible mòbil",
              "Volia heretar el taller"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">No diu on era. Diu en quin moment li van lligar la placa</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Et corresponia el taller?",
              "resposta": [
                "Tinc el seu cognom. Resulta que per a ell això no valia ni un sac de pols."
              ]
            },
            {
              "pregunta": "Què vas agafar?",
              "resposta": [
                "La clau del calaix. Volia saber a qui pensava deixar el negoci."
              ]
            },
            {
              "pregunta": "Recordes la teva placa?",
              "resposta": [
                "Me la van lligar quan va acabar de passar en Luca. Jo mirava on desava la clau el meu oncle."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Mireu el registre de les cintes. I si no enteneu què hi ha tallat a les plaques, pregunteu a Giovanni Antonio Amadeo, que treballa a la catedral."
              ]
            }
          ]
        },
        {
          "id": "maddalena-serra",
          "nom": "Maddalena Serra",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-b.webp",
            "fitxer": "sospitos-b.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Maddalena Serra",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Maddalena Serra"
            ],
            [
              "Edat",
              "29 anys"
            ],
            [
              "Relació amb la víctima",
              "Dibuixant del taller"
            ],
            [
              "Possible mòbil",
              "Li havien robat un dibuix"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">No diu on era. Diu que el projecte de les roses és seu</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Qui va traçar el projecte de les roses?",
              "resposta": [
                "Jo. Tinc els esbossos i les punxades del compàs. Algú els va calcar mentre era fora."
              ]
            },
            {
              "pregunta": "Per què vas trencar una maqueta?",
              "resposta": [
                "Només en vaig arrencar la cartolina del nom. Duia el de la persona que m’havia robat el dibuix."
              ]
            },
            {
              "pregunta": "Quina era la teva ambició?",
              "resposta": [
                "Signar les meves pròpies obres."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Compareu els dibuixos. Jo treballo amb les tres regles de Vitruvi, l’arquitecte romà. Un bon edifici ha de ser sòlid, útil i bell."
              ]
            }
          ]
        },
        {
          "id": "luca-bellini",
          "nom": "Luca Bellini",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-c.webp",
            "fitxer": "sospitos-c.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Luca Bellini",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Luca Bellini"
            ],
            [
              "Edat",
              "45 anys"
            ],
            [
              "Relació amb la víctima",
              "Tallista. Li devia diners"
            ],
            [
              "Possible mòbil",
              "Un deute que el lligava al taller deu anys més"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Va pujar abans de la festa. Ningú no ho confirma</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Què devies al mestre?",
              "resposta": [
                "Una fortuna. Em perdonava el deute si em quedava al taller deu anys més."
              ]
            },
            {
              "pregunta": "Per què et vas endur la làpida?",
              "resposta": [
                "La broma era meva. Després de la caiguda em va semblar monstruosa."
              ]
            },
            {
              "pregunta": "On eres?",
              "resposta": [
                "Vaig pujar abans de la festa. No tinc ningú que ho confirmi."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Compareu les plaques amb els edificis. Per als arcs de la catedral, busqueu Amadeo. Per als de San Satiro, busqueu Bramante."
              ]
            }
          ]
        },
        {
          "id": "caterina-valli",
          "nom": "Caterina Valli",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-d.webp",
            "fitxer": "sospitos-d.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Caterina Valli",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Caterina Valli"
            ],
            [
              "Edat",
              "32 anys"
            ],
            [
              "Relació amb la víctima",
              "Constructora de maquetes"
            ],
            [
              "Possible mòbil",
              "Ottavio es feia enrere d’una promesa"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">No diu on era. Diu com va aprendre a dibuixar</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Qui t’ensenyava perspectiva?",
              "resposta": [
                "Copiava els dibuixos del mestre. Com tothom."
              ]
            },
            {
              "pregunta": "I el projecte de les roses?",
              "resposta": [
                "Me’l van atribuir. No penso renunciar al taller perquè algú cridi més que jo."
              ]
            },
            {
              "pregunta": "Què discutíeu?",
              "resposta": [
                "Ottavio es volia desdir de la seva promesa. Jo ja havia venut casa meva per comprar eines."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Vaig aprendre copiant dibuixos. El millor exemple és el cor que va fer Bramante a San Satiro. Mireu-lo de cara i de costat."
              ]
            }
          ]
        }
      ],
      "fitxa": [
        "Interrogatori dels sospitosos",
        [
          [
            "Comparo les declaracions",
            "Obre els quatre retrats. Clica les quatre preguntes. Busca què va passar, on era i com es pot comprovar. El mòbil és el motiu. Deixa espai per afegir-hi pistes.",
            [
              [
                "Nom",
                "Quin problema tenia amb la víctima?",
                "On diu que era?",
                "Quin detall puc comprovar?"
              ],
              [
                "Pietro",
                "…",
                "…",
                "…"
              ],
              [
                "Maddalena",
                "…",
                "…",
                "…"
              ],
              [
                "Luca",
                "…",
                "…",
                "…"
              ],
              [
                "Caterina",
                "…",
                "…",
                "…"
              ]
            ]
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
          "id": "amadeo",
          "nom": "Giovanni Antonio Amadeo",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-1.webp",
            "fitxer": "testimoni-1.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Giovanni Antonio Amadeo",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Giovanni Antonio Amadeo"
            ],
            [
              "Ens hi envia…",
              "Pietro Bruni <span class=\"cita\">«pregunteu a Giovanni Antonio Amadeo, que treballa a la catedral.»</span><br>Luca Bellini <span class=\"cita\">«Per als arcs de la catedral, busqueu Amadeo.»</span>"
            ],
            [
              "Volem comprovar…",
              "Quina forma tenen els arcs del Duomo i què s’hi construïa el 1500"
            ]
          ],
          "text": [
            "És escultor i arquitecte. El 1500 dirigeix obres al Duomo de Milà amb altres mestres. S’ocupa sobretot del cimbori. L’absis i els finestrals són més antics i els van fer altres persones."
          ],
          "interrogatori": [
            {
              "pregunta": "Què és el cimbori?",
              "resposta": [
                "És la torre baixa que cobreix el creuer. El creuer és el lloc on es troben les naus de l’església. El meu projecte i el de Dolcebuono es va triar l’any 1490."
              ]
            },
            {
              "pregunta": "Com són els arcs de la catedral?",
              "resposta": [
                "El Duomo és una catedral gòtica. Mireu el finestral més gran de l’absis des del carrer. Seguiu només el marc de fora, fins al punt més alt, i dibuixeu-ne la forma."
              ]
            },
            {
              "pregunta": "L’agulla amb l’estàtua daurada és teva?",
              "resposta": [
                "No. És del segle XVIII. En una foto d’avui es barregen obres de sis segles. Cal separar què hi havia el 1500 i què es va afegir després."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/duomo\">Obre F1 i dibuixa el finestral →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/obres\">Obre F4 i busca l’any 1490 →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/pietro-bruni\">Torna a la declaració de Pietro →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/luca-bellini\">Torna a la declaració de Luca →</a>"
          ]
        },
        {
          "id": "bramante",
          "nom": "Donato Bramante",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-2.webp",
            "fitxer": "testimoni-2.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Donato Bramante",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Donato Bramante"
            ],
            [
              "Ens hi envia…",
              "Luca Bellini <span class=\"cita\">«Per als de San Satiro, busqueu Bramante.»</span><br>Caterina Valli <span class=\"cita\">«El millor exemple és el cor que va fer Bramante a San Satiro.»</span>"
            ],
            [
              "Volem comprovar…",
              "Quina forma té l’arc de San Satiro i com fa semblar fondo un espai petit"
            ]
          ],
          "text": [
            "És arquitecte. Va treballar molts anys a Milà i hi va fer el cor de San Satiro. El cor és l’espai de darrere l’altar. El 1500 ja vivia a Roma. No va ser al taller d’Ottavio i no coneixia Caterina."
          ],
          "interrogatori": [
            {
              "pregunta": "Què vas fer si faltava espai darrere l’altar?",
              "resposta": [
                "Una il·lusió. De cara sembla que hi hagi gairebé deu metres. De costat es veu que no arriba a un metre."
              ]
            },
            {
              "pregunta": "Com s’aconsegueix aquest engany?",
              "resposta": [
                "Amb la perspectiva. Vaig fer un relleu de guix pintat. Els quadres enfonsats del sostre, que es diuen cassetons, es fan cada vegada més petits."
              ]
            },
            {
              "pregunta": "Com és l’arc que emmarca el cor?",
              "resposta": [
                "Mireu-lo de cara, des del mig de la nau. Seguiu la línia amb el dit d’una banda a l’altra. Compareu-la amb la del finestral del Duomo."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/satiro-caterina\">Obre F3 i mira el cor de cara i de costat →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/luca-bellini\">Torna a la declaració de Luca →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/caterina-valli\">Torna a la declaració de Caterina →</a>"
          ]
        },
        {
          "id": "vitruvi",
          "nom": "Vitruvi",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-3.webp",
            "fitxer": "testimoni-3.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Vitruvi",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Vitruvi"
            ],
            [
              "Ens hi envia…",
              "Maddalena Serra <span class=\"cita\">«Jo treballo amb les tres regles de Vitruvi, l’arquitecte romà.»</span>"
            ],
            [
              "Volem comprovar…",
              "Quines són les tres regles i si serveixen per saber de qui és un dibuix"
            ]
          ],
          "text": [
            "Va ser un arquitecte de l’antiga Roma, del segle I abans de Crist. Va escriure un llibre sobre com construir. No va veure mai el Milà del 1500. Aquí parla a través del seu text."
          ],
          "interrogatori": [
            {
              "pregunta": "Què demanes a un edifici?",
              "resposta": [
                "Que sigui sòlid, útil i bell. Sòlid vol dir que no caigui. Útil vol dir que serveixi per al que s’ha fet. Bell vol dir que les parts tinguin bones proporcions."
              ]
            },
            {
              "pregunta": "Per què et llegeixen el 1500?",
              "resposta": [
                "Els arquitectes del Renaixement volen aprendre de Roma. Miren les ruïnes i busquen explicacions als llibres antics. El meu és dels pocs que s’han conservat."
              ]
            },
            {
              "pregunta": "El teu llibre pot dir de qui és el projecte de les roses?",
              "resposta": [
                "No. Serveix per valorar si un edifici està ben pensat. Per saber qui el va dibuixar cal mirar els papers, les correccions i les firmes."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/text-vitruvi\">Obre F5 i busca les tres paraules →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/maddalena-serra\">Torna a la declaració de Maddalena →</a>"
          ]
        }
      ],
      "fitxa": [
        "Els personatges reals",
        [
          [
            "Investigo tres persones reals",
            "Obre els tres retrats i consulta els apunts. Busca a les fonts l’època de cadascú. Fes una fitxa curta per persona.",
            "Nom i època → …",
            "Ofici o funció → …",
            "Obra o text → …",
            "Va aportar …",
            "M’ajuda a entendre …",
            "Ho he trobat a …"
          ]
        ]
      ]
    },
    {
      "id": "proves",
      "num": "04",
      "titol": "Les proves",
      "objecte": "sobre",
      "objectiu": "Relacionar les plaques, el projecte i la làpida per saber qui era a la plataforma.",
      "documents": [
        {
          "id": "p1",
          "codi": "P1",
          "nom": "Declaració de l’aprenenta",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "imatges/p1.webp",
              "fitxer": "p1.webp",
              "proporcio": "3:2",
              "alt": "Declaració de l’aprenenta",
              "peu": "P1 · Declaració de l’aprenenta",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>«Quan va estirar els braços per empènyer el mestre, la placa li va quedar penjant sobre la barana. L’arc de dalt era com el que encercla tot el gran finestral de l’absis del Duomo, vist des del carrer. El de baix era com el que emmarca el cor de Bramante, mirant de cara l’altar de San Satiro. El forat de la cinta era a dalt. Això sí que ho vaig veure bé.»</p></details>"
        },
        {
          "id": "p2",
          "codi": "P2",
          "nom": "Quatre plaques",
          "tipus": "document",
          "paper": "mostrari",
          "imatges": [
            {
              "src": "imatges/p2.webp",
              "fitxer": "p2.webp",
              "proporcio": "3:2",
              "alt": "Quatre plaques amb arcs gravats",
              "peu": "P2 · Quatre plaques",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>El gravador anota sempre primer l’arc superior i després l’inferior.</p><div class=\"graella caixa\"><table><tr><th scope=\"col\">Placa</th><th scope=\"col\">Arc de dalt</th><th scope=\"col\">Arc de baix</th></tr><tr><td>I</td><td>De mig punt</td><td>Apuntat</td></tr><tr><td>II</td><td>Apuntat</td><td>Apuntat</td></tr><tr><td>III</td><td>De mig punt</td><td>De mig punt</td></tr><tr><td>IV</td><td>Apuntat</td><td>De mig punt</td></tr></table></div><p>Un arc de mig punt és mitja circumferència. Un arc apuntat acaba en punxa.</p></details>"
        },
        {
          "id": "p3",
          "codi": "P3",
          "nom": "El registre de les cintes",
          "tipus": "document",
          "paper": "registre",
          "imatges": [
            {
              "src": "imatges/p3.webp",
              "fitxer": "p3.webp",
              "proporcio": "3:2",
              "alt": "Registre de les cintes",
              "peu": "P3 · El registre de les cintes",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Els candidats portaven les plaques numerades per ordre d’arribada, de la primera a la quarta.</p><p>Luca va arribar primer.</p><p>Pietro va arribar immediatament després de Luca.</p><p>Maddalena ja duia la cinta quan Caterina va arribar.</p></details>"
        },
        {
          "id": "p4",
          "codi": "P4",
          "nom": "El plànol punxat",
          "tipus": "document",
          "paper": "inventari",
          "imatges": [
            {
              "src": "imatges/p4.webp",
              "fitxer": "p4.webp",
              "proporcio": "3:2",
              "alt": "Dos plànols de rosasses",
              "peu": "P4 · El plànol punxat",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>L’original del projecte de les roses té marques de compàs i correccions. Al dors, un rebut de compra del paper a nom de Maddalena.</p><p>La còpia conserva fins i tot una línia errònia que a l’original està ratllada.</p></details>"
        },
        {
          "id": "p5",
          "codi": "P5",
          "nom": "El calaix d’Ottavio",
          "tipus": "document",
          "paper": "esborrany",
          "imatges": [
            {
              "src": "imatges/p5.webp",
              "fitxer": "p5.webp",
              "proporcio": "3:2",
              "alt": "Dos papers del calaix",
              "peu": "P5 · El calaix d’Ottavio",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Un primer esborrany diu «El taller serà per a Caterina, pel projecte de les roses».</p><p>A sota hi ha una rectificació datada el mateix matí. «Aturo l’adjudicació fins que s’aclareixi l’autoria.» L’adjudicació és la decisió de donar el taller a algú.</p><p>No hi ha cap testament definitiu.</p></details>"
        },
        {
          "id": "p6",
          "codi": "P6",
          "nom": "La cartolina falsa",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "imatges/p6.webp",
              "fitxer": "p6.webp",
              "proporcio": "3:2",
              "alt": "Base d’una maqueta amb una cartolina",
              "peu": "P6 · La cartolina falsa",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>A la maqueta amb la cartolina de Caterina hi ha una base signada per Maddalena.</p><p>La cola de la cartolina encara és tendra. La fusta de la base té la firma sota la primera capa de vernís.</p></details>"
        },
        {
          "id": "p7",
          "codi": "P7",
          "nom": "La làpida",
          "tipus": "document",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/p7.webp",
              "fitxer": "p7.webp",
              "proporcio": "3:2",
              "alt": "Encàrrec de la làpida",
              "peu": "P7 · La làpida",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>A la làpida hi ha gravat «Aquí descansa, per fi, l’home que no ens deixava descansar».</p><p>L’encàrrec és de fa dos mesos. El rebut el signen dotze treballadors. Al marge diu «Per al sopar de comiat».</p></details>"
        }
      ],
      "fitxa": [
        "Tres investigacions",
        [
          [
            "La placa",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p1\">P1</a>, <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a> i <a class=\"enllac-intern\" href=\"#proves/p3\">P3</a>. Dibuixa els dos arcs de cada placa, de dalt a baix. Després mira el finestral de <a class=\"enllac-intern\" href=\"#arxiu/duomo\">F1</a> i el cor de <a class=\"enllac-intern\" href=\"#arxiu/satiro-luca\">F3</a>. Quina placa va veure l’aprenenta?",
            "Després de mirar el finestral queden les plaques … i …",
            "Després de mirar el cor queda la placa …",
            "La duia … perquè va arribar en el lloc número …"
          ],
          [
            "El projecte",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p4\">P4</a>, <a class=\"enllac-intern\" href=\"#proves/p5\">P5</a> i <a class=\"enllac-intern\" href=\"#proves/p6\">P6</a>. De qui era el projecte de les roses i a qui perjudicava saber-ho?",
            "El projecte era de … Ho sé perquè …",
            "La rectificació d’Ottavio perjudicava …"
          ],
          [
            "La làpida",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p7\">P7</a>. Demostra que algú volia matar Ottavio o té una altra explicació?",
            "La làpida demostra / no demostra … perquè …"
          ],
          [
            "La meva conclusió",
            "Torna a la taula del pas 2. Afegeix-hi només el que ha canviat. Aquí escriu una sola frase.",
            "Les proves P…, P… i P… juntes indiquen que …"
          ]
        ]
      ]
    },
    {
      "id": "arxiu",
      "num": "05",
      "titol": "L’arxiu històric",
      "objecte": "llibre",
      "objectiu": "Comprovar les versions amb el Duomo, San Satiro i el llibre de Vitruvi.",
      "documents": [
        {
          "id": "obres",
          "nom": "Pietro Bruni · F4 Qui construïa el Duomo?",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f1-absis.webp",
              "fitxer": "f1-absis.webp",
              "proporcio": "3:4",
              "alt": "Absis del Duomo de Milà, fotografia actual",
              "peu": "Absis del Duomo · Fotografia actual",
              "llest": false
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Pietro?</h2><p>«Me la van lligar quan va acabar de passar en Luca.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/amadeo\">Giovanni Antonio Amadeo →</a></p><h2>Què hi pots mirar?</h2><p>Busca al document «1490» i «Amadeo». Fes una línia del temps amb tres dates. Qui va dirigir la solució escollida per al cimbori?</p><p>No atribueixis tota la catedral a la mateixa persona. L’absis és anterior a Amadeo.</p><p>Aquesta font només aporta context. Per saber l’ordre de les plaques, mira <a class=\"enllac-intern\" href=\"#proves/p3\">P3</a>.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://re.public.polimi.it/retrieve/handle/11311/739413/426867/Cathedral%20of%20Milan-Structural%20History%20of%20the%20Load-Bearing%20System_11311-739413_Coronelli.pdf#page=10\" target=\"_blank\" rel=\"noopener noreferrer\">Politècnic de Milà | Història estructural de la catedral ↗</a><a class=\"font-externa\" href=\"https://www.duomomilano.it/cultura-e-arte/la-cattedrale/\" target=\"_blank\" rel=\"noopener noreferrer\">Veneranda Fabbrica | La catedral de Milà ↗</a><details><summary>Necessites ajuda?</summary><p>El document és en anglès. <b>Tiburio</b> és el cimbori. <b>Apse</b> és l’absis, la part rodona del final de l’església.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/pietro-bruni\">Torna a la declaració de Pietro →</a></p></div>"
        },
        {
          "id": "text-vitruvi",
          "nom": "Maddalena Serra · F5 Vitruvi. De architectura, I, 3, 2",
          "tipus": "document",
          "paper": "antic",
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Maddalena?</h2><p>«Un bon edifici ha de ser sòlid, útil i bell.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/vitruvi\">Vitruvi →</a></p><h2>Què hi pots mirar?</h2><p><em lang=\"la\">«Firmitatis, utilitatis, venustatis.»</em><br>Solidesa, utilitat i bellesa.</p><p>Tria un detall del Duomo o de San Satiro per a cada paraula. Un espai fingit pot ser útil?</p><p>El text és de l’antiga Roma. No diu de qui era el dibuix. Per a això, compara <a class=\"enllac-intern\" href=\"#proves/p4\">P4</a> i <a class=\"enllac-intern\" href=\"#proves/p6\">P6</a>.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/1%2A.html\" target=\"_blank\" rel=\"noopener noreferrer\">Vitruvi | De architectura, I, 3, 2 ↗</a><details><summary>Necessites ajuda?</summary><p>La pàgina és en anglès. Busca el capítol <b>3</b>, punt <b>2</b>. <b>Strength</b> vol dir solidesa, <b>utility</b> vol dir utilitat i <b>beauty</b> vol dir bellesa.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/maddalena-serra\">Torna a la declaració de Maddalena →</a></p></div>"
        },
        {
          "id": "duomo",
          "nom": "Luca Bellini · F1 L’absis del Duomo de Milà",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f1-absis.webp",
              "fitxer": "f1-absis.webp",
              "proporcio": "3:4",
              "alt": "Absis del Duomo de Milà, fotografia actual",
              "peu": "Absis del Duomo · Fotografia actual",
              "llest": false
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Luca?</h2><p>«Per als arcs de la catedral, busqueu Amadeo.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/amadeo\">Giovanni Antonio Amadeo →</a></p><h2>Què hi pots mirar?</h2><p>Obre la fotografia de l’absis. Busca el finestral més gran, just damunt de l’arbre. Segueix el marc de fora fins al punt més alt. No miris les formes petites de dins.</p><p>Dibuixa la forma de l’arc. Compara-la amb l’arc de dalt de cada placa de <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a>.</p><p>La foto és d’avui. Busca a la història de la catedral si l’absis ja existia el 1500.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://commons.wikimedia.org/wiki/File%3AApse_exterior-Duomo_%28Milan%29-2.jpg\" target=\"_blank\" rel=\"noopener noreferrer\">Wikimedia Commons | Fotografia de l’absis del Duomo ↗</a><a class=\"font-externa\" href=\"https://www.duomomilano.it/cultura-e-arte/la-cattedrale/\" target=\"_blank\" rel=\"noopener noreferrer\">Veneranda Fabbrica | La catedral de Milà ↗</a><details><summary>Necessites ajuda?</summary><p><b>Abside</b> vol dir absis. <b>Marmo di Candoglia</b> és el marbre de l’edifici. La <b>traceria</b> són les formes de pedra de dins del finestral.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/luca-bellini\">Torna a la declaració de Luca →</a></p></div>"
        },
        {
          "id": "satiro-luca",
          "nom": "Luca Bellini · F3 Santa Maria presso San Satiro",
          "autor": "Donato Bramante",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f3-cor.webp",
              "fitxer": "f3-cor.webp",
              "proporcio": "3:4",
              "alt": "Interior de Santa Maria presso San Satiro, de cara a l’altar",
              "peu": "San Satiro · Vista de cara a l’altar",
              "llest": false
            },
            {
              "src": "imatges/f3-cor-costat.webp",
              "fitxer": "f3-cor-costat.webp",
              "proporcio": "4:3",
              "alt": "El cor de San Satiro vist de costat",
              "peu": "San Satiro · Vista de costat",
              "llest": false
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Luca?</h2><p>«Per als de San Satiro, busqueu Bramante.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/bramante\">Donato Bramante →</a></p><h2>Què hi pots mirar?</h2><p>Obre la fotografia de la nau. Segueix amb el dit l’arc que emmarca el cor, darrere l’altar. Dibuixa’n la forma.</p><p>Compara-la amb l’arc de baix de les plaques que et quedaven a <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a>.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://commons.wikimedia.org/wiki/File%3AMilano_-_Santa_Maria_presso_San_Satiro_-_Interno_e_finto_coro_del_Bramante.jpg\" target=\"_blank\" rel=\"noopener noreferrer\">Wikimedia Commons | Fotografia de la nau i del cor ↗</a><a class=\"font-externa\" href=\"https://www.yesmilano.it/esplora/luoghi/chiesa-di-santa-maria-presso-san-satiro\" target=\"_blank\" rel=\"noopener noreferrer\">Ajuntament de Milà | Santa Maria presso San Satiro ↗</a><details><summary>Necessites ajuda?</summary><p><b>Finto coro</b> vol dir cor fingit. <b>Volta a botte</b> és una volta amb forma de mig cilindre.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/luca-bellini\">Torna a la declaració de Luca →</a></p></div>"
        },
        {
          "id": "satiro-caterina",
          "nom": "Caterina Valli · F3 Santa Maria presso San Satiro",
          "autor": "Donato Bramante",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f3-cor.webp",
              "fitxer": "f3-cor.webp",
              "proporcio": "3:4",
              "alt": "Interior de Santa Maria presso San Satiro, de cara a l’altar",
              "peu": "San Satiro · Vista de cara a l’altar",
              "llest": false
            },
            {
              "src": "imatges/f3-cor-costat.webp",
              "fitxer": "f3-cor-costat.webp",
              "proporcio": "4:3",
              "alt": "El cor de San Satiro vist de costat",
              "peu": "San Satiro · Vista de costat",
              "llest": false
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Caterina?</h2><p>«Vaig aprendre copiant dibuixos.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/bramante\">Donato Bramante →</a></p><h2>Què hi pots mirar?</h2><p>Compara la vista de cara amb la de costat. Quants metres sembla que tingui el cor? Quants en té de veritat?</p><p>La pintura i el guix confirmen que Bramante dominava la perspectiva. Saber perspectiva demostra que el projecte de les roses era de Caterina? Mira <a class=\"enllac-intern\" href=\"#proves/p4\">P4</a> i <a class=\"enllac-intern\" href=\"#proves/p6\">P6</a>.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.yesmilano.it/esplora/luoghi/chiesa-di-santa-maria-presso-san-satiro\" target=\"_blank\" rel=\"noopener noreferrer\">Ajuntament de Milà | Santa Maria presso San Satiro ↗</a><a class=\"font-externa\" href=\"https://commons.wikimedia.org/wiki/File%3AMilano_-_Santa_Maria_presso_San_Satiro_-_Interno_e_finto_coro_del_Bramante.jpg\" target=\"_blank\" rel=\"noopener noreferrer\">Wikimedia Commons | Fotografia de la nau i del cor ↗</a><details><summary>Necessites ajuda?</summary><p>Busca a la fitxa <b>profondità</b> (profunditat) i <b>illusione ottica</b> (il·lusió òptica).</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/caterina-valli\">Torna a la declaració de Caterina →</a></p></div>"
        },
        {
          "id": "vitrall",
          "nom": "Pietro Bruni · F2 Un vitrall del Museu del Duomo",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f2-vitrall.webp",
              "fitxer": "f2-vitrall.webp",
              "proporcio": "3:4",
              "alt": "Vitrall de la creació de les plantes",
              "peu": "La creació de les plantes · Vitrall",
              "llest": false
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Pietro?</h2><p>«Jo mirava on desava la clau el meu oncle.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/amadeo\">Giovanni Antonio Amadeo →</a></p><h2>Què hi pots mirar?</h2><p>Mira com s’uneixen els trossos de vidre. Què passa amb la llum quan el travessa?</p><p>Busca de quin any és. Ja existia el 1500?</p><p>Aquesta font només aporta context sobre els finestrals. No dona cap pista sobre Pietro.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.duomomilano.it/cultura-e-arte/catalogo-opere/la-creazione-delle-piante/\" target=\"_blank\" rel=\"noopener noreferrer\">Museu del Duomo | La creació de les plantes ↗</a><details><summary>Necessites ajuda?</summary><p><b>Vetrata</b> vol dir vitrall. Un vitrall és una finestra feta amb vidres de colors units amb plom.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/pietro-bruni\">Torna a la declaració de Pietro →</a></p></div>"
        }
      ],
      "fitxa": [
        "Comprovació de les quatre versions",
        [
          [
            "Comprovo les versions",
            "Obre les entrades de cada sospitós. Al final tria «És possible», «Es contradiu» o «No ho podem saber» i escriu per què. Que un lloc existeixi no prova que la persona hi fos.",
            [
              [
                "Sospitós",
                "Obra o font",
                "Què hem descobert?",
                "És possible la seva versió?"
              ],
              [
                "Pietro",
                "…",
                "…",
                "…"
              ],
              [
                "Maddalena",
                "…",
                "…",
                "…"
              ],
              [
                "Luca",
                "…",
                "…",
                "…"
              ],
              [
                "Caterina",
                "…",
                "…",
                "…"
              ]
            ]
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
            "<strong>Situeu la ciutat.</strong> Mostreu Milà en un mapa. Qui pagava una catedral tan gran i què volia mostrar?",
            "<strong>Ensenyeu el lloc.</strong> Mostreu el Duomo. Què ja existia el 1500 i què s’hi va afegir després? Què inventa el joc?",
            "<strong>Presenteu tres figures reals.</strong> Giovanni Antonio Amadeo, Donato Bramante i Vitruvi. Digueu qui no era del seu temps i què els relaciona.",
            "<strong>Obra A · Absis del Duomo.</strong> Parla un membre de la parella. Ressegueix l’arc del gran finestral. No el confonguis amb el cimbori.",
            "<strong>Obra B · Cor de San Satiro.</strong> Parla l’altre membre. Marca l’arc i les línies que fan profunditat. Compareu els dos arcs amb les plaques.",
            "<strong>Font escrita · Vitruvi.</strong> Llegiu les tres paraules. Apliqueu-ne una a un detall dels edificis. Què no ens diu el text?",
            "<strong>Comproveu una declaració.</strong> Què diu un sospitós? Contrasteu-ho amb un edifici o un document. Què podeu confirmar i què és una deducció?",
            "<strong>Defenseu l’acusació.</strong> Mostreu com heu descartat les plaques, primer amb el finestral i després amb el cor. Qui duia la placa que queda? Relacioneu mòbil, oportunitat i dues proves numerades. Descarteu una alternativa. Digueu en una frase quina prova us ha fet canviar o mantenir la primera hipòtesi.",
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
            "Primer treballa individualment. Revisa les taules i les proves abans de parlar amb la parella.",
            "Acuso … perquè …",
            "Va tenir l’oportunitat de fer-ho quan …",
            "La prova P… demostra …",
            "La prova P… hi està relacionada perquè …",
            "He descartat … perquè …"
          ],
          [
            "Reviso la meva primera hipòtesi",
            "Rellegeix el pas 1, apartat 03. Compara’l amb la teva acusació sense esborrar la primera versió.",
            "Al principi pensava que …",
            "Ara mantinc o canvio la meva explicació perquè la prova P… mostra que …"
          ],
          [
            "Preparo la meva intervenció",
            "Ara compareu les conclusions i repartiu-vos les dues obres.",
            "Jo explicaré …",
            "A la imatge assenyalaré …",
            "Això ens ajuda a entendre el cas perquè …"
          ]
        ],
        "Obriu el guió del judici i feu un sol Canva de 10 diapositives per parella. Incloeu les tres figures reals, les dues obres amb detalls marcats i les tres paraules de Vitruvi. Cadascú explica una obra. Assageu 4 minuts i lliureu el Canva a Classroom."
      ]
    }
  ],
  "credits": [
    "Portades del joc recreades amb IA. Les proves P1–P7 són fictícies."
  ]
}

// Activa les imatges que ja s'han desat
CAS.carpetes.forEach(c => c.documents.forEach(d => [...(d.imatges || []), ...(d.retrat ? [d.retrat] : [])].forEach(m => { if (IMATGES_LLESTES.includes(m.fitxer)) m.llest = true })))
