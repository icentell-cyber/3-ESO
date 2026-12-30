/* EXPEDIENT 06 — EL MESTRE DE LES PEDRES
   Arxiu gràfic incorporat.
   ATENCIÓ: aquest fitxer és públic. */
const IMATGES_LLESTES = ["victima.webp","escena.webp","sospitos-a.webp","sospitos-b.webp","sospitos-c.webp","sospitos-d.webp","testimoni-1.webp","testimoni-2.webp","testimoni-3.webp","p1.webp","p2.webp","p3.webp","p4.webp","p5.webp","p6.webp","p7.webp","f1-absis.webp","f3-cor.webp","f3-cor-costat.webp"]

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
      "Una plataforma de les obres de la catedral"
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
          "text": "<div class=\"acta\"><p>Milà · 24 de setembre de 1500</p><h2>Què ha passat?</h2><p>Ottavio era dalt d’una plataforma. Mirava les maquetes dels quatre projectes. Una maqueta és un edifici en petit. Algú l’ha empès i ha mort en caure.</p><h2>Què va veure l’aprenenta?</h2><p>Era a baix i va veure com l’empenyien. No va veure la cara de la persona. Va veure la placa que li penjava del coll. Hi havia dos arcs dibuixats.</p><h2>Què hi havia al calaix d’Ottavio?</h2><p>Uns papers sobre el taller. També hi havia una làpida amb el seu nom. Una làpida és la pedra que es posa en una tomba.</p><h2>Què donem per segur?</h2><p>Només els quatre candidats podien pujar a la plataforma. Cadascun duia la seva placa. Ningú no se la va canviar.</p><span>Investigació oberta</span></div>"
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
            "llest": true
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
            "Un picapedrer talla la pedra. Ottavio dirigia un taller de les obres de la catedral. Aviat es volia retirar.",
            "Havia promès el taller a qui fes el millor projecte per a una capella. S’hi presentaven quatre persones."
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
              "llest": true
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
          "text": "<p class=\"dia\">Milà, 24 de setembre de 1500</p><p>L’aprenenta recorda molt bé la placa. Tenia un arc a dalt i un altre a baix.</p><p>Hi ha un projecte copiat.</p><p>He trobat una làpida amb el nom d’Ottavio.</p><p class=\"marge\"><s>Algú tenia preparada la seva mort.</s><br>Rectifico. Encara no sé per què hi ha una làpida.</p>"
        }
      ],
      "fitxa": [
        "Estudi de l’escena del crim",
        [
          [
            "Identifico el cas",
            "Llegeix l’informe i la fitxa de la víctima. Copia les frases i completa-les.",
            "El crim va passar a … el dia …",
            "La víctima és … Treballava de …",
            "Va morir perquè …"
          ],
          [
            "Observo l’escena del crim",
            "Mira la foto. La primera fila ja està feta. Fes igual les altres dues.",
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
                "N’hi ha unes quantes damunt la taula",
                "Ottavio les mirava per triar un projecte"
              ],
              [
                "3 · Calaix",
                "…",
                "…"
              ]
            ]
          ],
          [
            "Què en penso, de moment?",
            "Tria una pista. Encara no has d’acusar ningú.",
            "La pista que trio és …",
            "Em fa pensar que …"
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
      "avis": "El mòbil és el motiu. La coartada és on diu que era una persona a l’hora del crim. Per exemple, «Aquella tarda era al mercat». Sempre s’ha de comprovar.",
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
            "llest": true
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
              "Nebot d’Ottavio"
            ],
            [
              "Possible mòbil",
              "Volia quedar-se el taller"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">No diu on era</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què estaves enfadat amb Ottavio?",
              "resposta": [
                "Soc el seu nebot i no em volia donar el taller."
              ]
            },
            {
              "pregunta": "Què vas agafar?",
              "resposta": [
                "La clau del calaix. Volia saber a qui donaria el taller."
              ]
            },
            {
              "pregunta": "Què podem mirar per comprovar-ho?",
              "resposta": [
                "Mireu les plaques. Si voleu entendre els arcs de la catedral, pregunteu a Amadeo."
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
            "llest": true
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
              "Li havien copiat un projecte"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">No diu on era</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què estaves enfadada?",
              "resposta": [
                "Algú va copiar el meu projecte de les roses i hi va posar el seu nom."
              ]
            },
            {
              "pregunta": "Què vas fer amb la maqueta?",
              "resposta": [
                "Vaig intentar arrencar l’etiqueta amb el nom. No vaig poder."
              ]
            },
            {
              "pregunta": "Què podem mirar per comprovar-ho?",
              "resposta": [
                "Compareu els dibuixos. Jo segueixo les tres regles de Vitruvi. Un edifici ha de ser sòlid, útil i bell."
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
            "llest": true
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
              "Tallava la pedra al taller"
            ],
            [
              "Possible mòbil",
              "Devia molts diners a Ottavio"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Diu que va pujar i baixar abans. Ningú no ho confirma</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què tenies problemes amb Ottavio?",
              "resposta": [
                "Li devia molts diners. Havia de treballar per a ell deu anys més."
              ]
            },
            {
              "pregunta": "Què en saps, de la làpida?",
              "resposta": [
                "La vam encarregar els treballadors. Era una broma."
              ]
            },
            {
              "pregunta": "Què podem mirar per comprovar-ho?",
              "resposta": [
                "Mireu les plaques. Si voleu entendre l’arc de San Satiro, pregunteu a Bramante."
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
            "llest": true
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
              "Feia les maquetes"
            ],
            [
              "Possible mòbil",
              "Ottavio li havia promès el taller i es feia enrere"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">No diu on era</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què estaves enfadada amb Ottavio?",
              "resposta": [
                "Em va prometre el taller i després va canviar d’idea. Jo ja m’havia venut la casa."
              ]
            },
            {
              "pregunta": "Qui va fer el projecte de les roses?",
              "resposta": [
                "És meu. Hi ha el meu nom."
              ]
            },
            {
              "pregunta": "Què podem mirar per comprovar-ho?",
              "resposta": [
                "Vaig aprendre a dibuixar copiant obres de Bramante. Mireu el cor de San Satiro."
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
            "Obre els quatre retrats i clica les preguntes. La primera fila ja està feta. Completa les altres tres.",
            [
              [
                "Nom",
                "Per què estava enfadat amb la víctima?",
                "Què diu que podem mirar?"
              ],
              [
                "Pietro",
                "No li volia donar el taller",
                "Les plaques i els arcs de la catedral"
              ],
              [
                "Maddalena",
                "…",
                "…"
              ],
              [
                "Luca",
                "…",
                "…"
              ],
              [
                "Caterina",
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
      "avis": "Aquesta persona va existir. L’entrevista és inventada per aprendre. No va veure el crim.",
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
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Giovanni Antonio Amadeo"
            ],
            [
              "Ens hi envia…",
              "Pietro Bruni <span class=\"cita\">«Si voleu entendre els arcs de la catedral, pregunteu a Amadeo.»</span>"
            ],
            [
              "Volem comprovar…",
              "Quina forma té el finestral gran de la catedral"
            ]
          ],
          "text": [
            "Era arquitecte i escultor. Treballava a la catedral de Milà el 1500. Va viure entre els segles XV i XVI."
          ],
          "interrogatori": [
            {
              "pregunta": "Com són els arcs de la catedral?",
              "resposta": [
                "La catedral de Milà és gòtica. Mireu el finestral més gran. L’arc és rodó o acaba en punxa?"
              ]
            },
            {
              "pregunta": "La vas fer tota tu?",
              "resposta": [
                "No. Hi va treballar molta gent durant segles. La part del finestral és més antiga que jo."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/duomo\">Mira el finestral de la catedral →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/pietro-bruni\">Torna a la declaració de Pietro →</a>"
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
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Donato Bramante"
            ],
            [
              "Ens hi envia…",
              "Luca Bellini <span class=\"cita\">«Si voleu entendre l’arc de San Satiro, pregunteu a Bramante.»</span><br>Caterina Valli <span class=\"cita\">«Vaig aprendre a dibuixar copiant obres de Bramante.»</span>"
            ],
            [
              "Volem comprovar…",
              "Quina forma té l’arc de San Satiro"
            ]
          ],
          "text": [
            "Era arquitecte. Va fer una part de l’església de San Satiro, a Milà. El 1500 ja vivia a Roma. Va viure entre els segles XV i XVI."
          ],
          "interrogatori": [
            {
              "pregunta": "Com és l’arc de San Satiro?",
              "resposta": [
                "Mireu l’arc que hi ha darrere l’altar. És rodó o acaba en punxa?"
              ]
            },
            {
              "pregunta": "Quin truc vas fer darrere l’altar?",
              "resposta": [
                "No hi havia espai. Vaig fer un relleu pintat que enganya l’ull. De cara sembla molt fondo. De costat es veu que és gairebé pla."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/satiro-luca\">Mira l’arc de San Satiro →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/satiro-caterina\">Mira el truc de costat →</a>",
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
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Vitruvi"
            ],
            [
              "Ens hi envia…",
              "Maddalena Serra <span class=\"cita\">«Jo segueixo les tres regles de Vitruvi.»</span>"
            ],
            [
              "Volem comprovar…",
              "Quines són les tres regles d’un bon edifici"
            ]
          ],
          "text": [
            "Era un arquitecte de l’antiga Roma. Va viure al segle I abans de Crist. Els arquitectes del Renaixement llegien el seu llibre."
          ],
          "interrogatori": [
            {
              "pregunta": "Com ha de ser un bon edifici?",
              "resposta": [
                "Sòlid, perquè no caigui. Útil, perquè serveixi. I bell, perquè agradi."
              ]
            },
            {
              "pregunta": "El teu llibre diu de qui és el projecte?",
              "resposta": [
                "No. Per saber-ho heu de mirar els dibuixos i les firmes."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/text-vitruvi\">Llegeix les tres paraules →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/maddalena-serra\">Torna a la declaració de Maddalena →</a>"
          ]
        }
      ],
      "fitxa": [
        "Els personatges històrics",
        [
          [
            "Qui són?",
            "Obre els tres retrats. La primera fila ja està feta.",
            [
              [
                "Nom",
                "Quan va viure?",
                "Què feia?",
                "En què ens ajuda?"
              ],
              [
                "Amadeo",
                "…",
                "…",
                "…"
              ],
              [
                "Bramante",
                "…",
                "…",
                "…"
              ],
              [
                "Vitruvi",
                "Al segle I abans de Crist",
                "Era arquitecte a l’antiga Roma",
                "Ens diu com ha de ser un bon edifici"
              ]
            ]
          ]
        ]
      ]
    },
    {
      "id": "proves",
      "num": "04",
      "titol": "Les proves",
      "objecte": "sobre",
      "objectiu": "Respondre tres preguntes. La placa, el projecte i la làpida.",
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
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>«Vaig veure bé la placa. L’arc de <b>dalt</b> era com el del finestral gran de la catedral. L’arc de <b>baix</b> era com el de San Satiro, darrere l’altar.»</p></details>"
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
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><div class=\"graella caixa\"><table><tr><th scope=\"col\">Placa</th><th scope=\"col\">Arc de dalt</th><th scope=\"col\">Arc de baix</th></tr><tr><td>I</td><td>De mig punt</td><td>Apuntat</td></tr><tr><td>II</td><td>Apuntat</td><td>Apuntat</td></tr><tr><td>III</td><td>De mig punt</td><td>De mig punt</td></tr><tr><td>IV</td><td>Apuntat</td><td>De mig punt</td></tr></table></div><p>Un arc de mig punt és mitja circumferència. Un arc apuntat acaba en punxa.</p></details>"
        },
        {
          "id": "p3",
          "codi": "P3",
          "nom": "El registre de les plaques",
          "tipus": "document",
          "paper": "registre",
          "imatges": [
            {
              "src": "imatges/p3.webp",
              "fitxer": "p3.webp",
              "proporcio": "3:2",
              "alt": "Registre de les plaques",
              "peu": "P3 · El registre de les plaques",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Els candidats van rebre la placa per ordre d’arribada.</p><div class=\"graella caixa\"><table><tr><th scope=\"col\">Ordre</th><th scope=\"col\">Nom</th><th scope=\"col\">Placa</th></tr><tr><td>Primer</td><td>Luca</td><td>I</td></tr><tr><td>Segon</td><td>Pietro</td><td>II</td></tr><tr><td>Tercera</td><td>Maddalena</td><td>III</td></tr><tr><td>Quarta</td><td>Caterina</td><td>IV</td></tr></table></div></details>"
        },
        {
          "id": "p4",
          "codi": "P4",
          "nom": "Els dos plànols",
          "tipus": "document",
          "paper": "inventari",
          "imatges": [
            {
              "src": "imatges/p4.webp",
              "fitxer": "p4.webp",
              "proporcio": "3:2",
              "alt": "Dos plànols de rosasses",
              "peu": "P4 · Els dos plànols",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Hi ha dos plànols del projecte de les roses.</p><p>El primer té correccions. Al darrere hi ha el rebut del paper, a nom de Maddalena.</p><p>El segon és net, però té el mateix error que el primer. És una còpia.</p></details>"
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
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Primer paper. «El taller serà per a Caterina, pel projecte de les roses.»</p><p>Segon paper, escrit el matí del crim. «M’espero. Primer vull saber de qui és el projecte.»</p></details>"
        },
        {
          "id": "p6",
          "codi": "P6",
          "nom": "L’etiqueta de la maqueta",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "imatges/p6.webp",
              "fitxer": "p6.webp",
              "proporcio": "3:2",
              "alt": "Base d’una maqueta amb una etiqueta",
              "peu": "P6 · L’etiqueta de la maqueta",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>A la maqueta de les roses hi ha una etiqueta amb el nom de Caterina. La cola encara és fresca.</p><p>A la fusta de sota hi ha una firma més antiga. És la de Maddalena.</p></details>"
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
              "alt": "Làpida i rebut",
              "peu": "P7 · La làpida",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>A la làpida diu «Aquí descansa, per fi, l’home que no ens deixava descansar».</p><p>Els treballadors la van encarregar fa dos mesos. Al rebut diu «Per al sopar de comiat».</p></details>"
        }
      ],
      "fitxa": [
        "Tres preguntes, d’una en una",
        [
          [
            "De qui era la placa?",
            "Primer mira <a class=\"enllac-intern\" href=\"#proves/p1\">P1</a>. Després mira el <a class=\"enllac-intern\" href=\"#arxiu/duomo\">finestral</a> i l’<a class=\"enllac-intern\" href=\"#arxiu/satiro-luca\">arc de San Satiro</a>. Busca la placa a <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a> i el nom a <a class=\"enllac-intern\" href=\"#proves/p3\">P3</a>. Un arc de mig punt és rodó. Un arc apuntat acaba en punxa.",
            "L’arc de dalt és … Poden ser les plaques … i …",
            "L’arc de baix és … Només queda la placa …",
            "La duia …"
          ],
          [
            "De qui era el projecte?",
            "Llegeix <a class=\"enllac-intern\" href=\"#proves/p4\">P4</a>, <a class=\"enllac-intern\" href=\"#proves/p5\">P5</a> i <a class=\"enllac-intern\" href=\"#proves/p6\">P6</a>.",
            "El projecte de les roses era de …",
            "Ho sé perquè …",
            "Si Ottavio ho descobria, … es quedava sense el taller."
          ],
          [
            "Què volia dir la làpida?",
            "Llegeix <a class=\"enllac-intern\" href=\"#proves/p7\">P7</a>.",
            "Algú preparava un crim o era una broma? → …",
            "Ho sé perquè …"
          ],
          [
            "La meva conclusió",
            "Ajunta el que has descobert. Escriu una sola frase.",
            "Les proves P… i P… juntes indiquen que …"
          ]
        ]
      ]
    },
    {
      "id": "arxiu",
      "num": "05",
      "titol": "L’arxiu històric",
      "objecte": "llibre",
      "objectiu": "Comparar el que diuen els sospitosos amb dos edificis i un text antic.",
      "documents": [
        {
          "id": "duomo",
          "nom": "Pietro Bruni · F1 El finestral de la catedral",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f1-absis.webp",
              "fitxer": "f1-absis.webp",
              "proporcio": "3:4",
              "alt": "Absis del Duomo de Milà, fotografia actual",
              "peu": "Absis del Duomo · Fotografia actual",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Pietro?</h2><p>«Si voleu entendre els arcs de la catedral, pregunteu a Amadeo.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/amadeo\">Giovanni Antonio Amadeo →</a></p><h2>Què hi pots mirar?</h2><p>Busca el finestral més gran. Segueix amb el dit la vora de fora, fins al punt més alt.</p><p>L’arc és rodó o acaba en punxa? Dibuixa’l.</p><p>Busca a <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a> quines dues plaques tenen aquest arc a dalt.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://commons.wikimedia.org/wiki/File%3AApse_exterior-Duomo_%28Milan%29-2.jpg\" target=\"_blank\" rel=\"noopener noreferrer\">Wikimedia Commons | Fotografia de l’absis del Duomo ↗</a><a class=\"font-externa\" href=\"https://www.duomomilano.it/cultura-e-arte/la-cattedrale/\" target=\"_blank\" rel=\"noopener noreferrer\">Veneranda Fabbrica | La catedral de Milà ↗</a><details><summary>Necessites ajuda?</summary><p>La foto és d’avui, però aquesta part de la catedral ja existia el 1500. <b>Duomo</b> vol dir catedral.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/pietro-bruni\">Torna a la declaració de Pietro →</a></p></div>"
        },
        {
          "id": "text-vitruvi",
          "nom": "Maddalena Serra · F4 Les tres regles de Vitruvi",
          "tipus": "document",
          "paper": "antic",
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Maddalena?</h2><p>«Un edifici ha de ser sòlid, útil i bell.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/vitruvi\">Vitruvi →</a></p><h2>Què hi pots mirar?</h2><p><em lang=\"la\">«Firmitatis, utilitatis, venustatis.»</em><br>Vol dir solidesa, utilitat i bellesa.</p><p>Tria una de les tres paraules. Troba un exemple a la catedral o a San Satiro.</p><p>El text diu de qui era el projecte de les roses?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/1%2A.html\" target=\"_blank\" rel=\"noopener noreferrer\">Vitruvi | De architectura, I, 3, 2 ↗</a><details><summary>Necessites ajuda?</summary><p>La pàgina és en anglès. Busca el capítol <b>3</b>, punt <b>2</b>.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/maddalena-serra\">Torna a la declaració de Maddalena →</a></p></div>"
        },
        {
          "id": "satiro-luca",
          "nom": "Luca Bellini · F2 L’arc de San Satiro",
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
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Luca?</h2><p>«Si voleu entendre l’arc de San Satiro, pregunteu a Bramante.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/bramante\">Donato Bramante →</a></p><h2>Què hi pots mirar?</h2><p>Mira l’arc que hi ha darrere l’altar. Segueix-lo amb el dit d’una banda a l’altra.</p><p>L’arc és rodó o acaba en punxa? Dibuixa’l.</p><p>Busca a <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a> quina de les plaques que et queden té aquest arc a baix.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://commons.wikimedia.org/wiki/File%3AMilano_-_Santa_Maria_presso_San_Satiro_-_Interno_e_finto_coro_del_Bramante.jpg\" target=\"_blank\" rel=\"noopener noreferrer\">Wikimedia Commons | Fotografia de la nau i del cor ↗</a><details><summary>Necessites ajuda?</summary><p><b>Altare</b> vol dir altar. Un <b>arc de mig punt</b> és rodó, com mitja circumferència.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/luca-bellini\">Torna a la declaració de Luca →</a></p></div>"
        },
        {
          "id": "satiro-caterina",
          "nom": "Caterina Valli · F3 El truc de Bramante",
          "autor": "Donato Bramante",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f3-cor-costat.webp",
              "fitxer": "f3-cor-costat.webp",
              "proporcio": "4:3",
              "alt": "El cor de San Satiro vist de costat",
              "peu": "San Satiro · Vista de costat",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Caterina?</h2><p>«Vaig aprendre a dibuixar copiant obres de Bramante.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/bramante\">Donato Bramante →</a></p><h2>Què hi pots mirar?</h2><p>De cara, l’espai sembla que tingui gairebé deu metres de fons. De veritat no arriba a un metre. És un truc de perspectiva.</p><p>Dibuixar bé demostra que el projecte era de Caterina?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.yesmilano.it/esplora/luoghi/chiesa-di-santa-maria-presso-san-satiro\" target=\"_blank\" rel=\"noopener noreferrer\">Ajuntament de Milà | Santa Maria presso San Satiro ↗</a><details><summary>Necessites ajuda?</summary><p>La <b>perspectiva</b> és una manera de dibuixar que fa veure profunditat. La fitxa és en italià. <b>Illusione ottica</b> vol dir il·lusió òptica.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/caterina-valli\">Torna a la declaració de Caterina →</a></p></div>"
        }
      ],
      "fitxa": [
        "Comprovo què diuen",
        [
          [
            "Miro una font per a cadascú",
            "Obre l’entrada de cada sospitós. Ja saps què has de mirar. Escriu què hi veus. Després tria «És possible», «Es contradiu» o «No ho podem saber».",
            [
              [
                "Sospitós",
                "Què he de mirar?",
                "Què hi veig?",
                "És possible el que diu?"
              ],
              [
                "Pietro",
                "El finestral",
                "…",
                "…"
              ],
              [
                "Maddalena",
                "Les tres regles",
                "…",
                "…"
              ],
              [
                "Luca",
                "L’arc de San Satiro",
                "…",
                "…"
              ],
              [
                "Caterina",
                "El truc de Bramante",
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
            "<strong>Situeu la ciutat.</strong> Mostreu Milà en un mapa. Per què una ciutat volia una catedral tan gran?",
            "<strong>Ensenyeu el lloc.</strong> Mostreu la catedral de Milà. Ja estava acabada el 1500?",
            "<strong>Presenteu tres figures reals.</strong> Amadeo, Bramante i Vitruvi. Quan va viure cadascun i què feia?",
            "<strong>Obra A · El finestral de la catedral.</strong> Parla un membre de la parella. Assenyala l’arc. Digues quina forma té.",
            "<strong>Obra B · San Satiro.</strong> Parla l’altre membre. Assenyala l’arc. Explica el truc de Bramante.",
            "<strong>Font escrita · Vitruvi.</strong> Digueu les tres paraules. Poseu un exemple d’una.",
            "<strong>Comproveu què diu un sospitós.</strong> Trieu-ne un. Què diu? Què heu mirat? Té raó?",
            "<strong>Defenseu l’acusació.</strong> Expliqueu com heu trobat la placa. Qui la duia? Per què ho va fer? Relacioneu mòbil, oportunitat i dues proves numerades. Descarteu una alternativa. Digueu en una frase quina prova us ha fet canviar o mantenir la primera hipòtesi.",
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
            "Primer treballa sol o sola. Torna a mirar les taules i completa les frases.",
            "Acuso …",
            "Ho va fer perquè volia …",
            "Ho sé perquè la prova P… diu que …",
            "També ho sé perquè la prova P… diu que …",
            "No va ser … perquè …"
          ],
          [
            "Reviso el que pensava",
            "Rellegeix el pas 1, apartat 03.",
            "Al principi pensava que …",
            "Ara penso que … perquè la prova P… diu que …"
          ],
          [
            "Preparo el que diré",
            "Repartiu-vos les dues obres.",
            "Jo explicaré l’obra …",
            "A la imatge assenyalaré …",
            "Això ens ajuda perquè …"
          ]
        ],
        "Obriu el guió del judici i feu un sol Canva de 10 diapositives per parella. Incloeu les tres figures reals, les dues obres amb detalls marcats i les tres paraules de Vitruvi. Cadascú explica una obra. Assageu 4 minuts i lliureu el Canva a Classroom."
      ]
    }
  ],
  "credits": [
    "Portades, escenes i retrats recreats amb IA. Els marcadors són moderns. Les proves P1–P7 són fictícies.",
    "<a href=\"https://commons.wikimedia.org/wiki/File:Apse_exterior-Duomo_%28Milan%29-2.jpg\">Absis del Duomo de Milà, fotografia actual</a> · commons.wikimedia.org · Reproducció o detall.",
    "<a href=\"https://commons.wikimedia.org/wiki/File:Milano_-_Santa_Maria_presso_San_Satiro_-_Interno_e_finto_coro_del_Bramante.jpg\">Interior de Santa Maria presso San Satiro, de cara a l’altar</a> · commons.wikimedia.org · Reproducció o detall.",
    "<a href=\"https://commons.wikimedia.org/wiki/File:SanSatiroInteriors3_crop.jpg\">El cor de San Satiro vist de costat</a> · commons.wikimedia.org · Reproducció o detall."
  ]
}

// Activa les imatges que ja s'han desat
CAS.carpetes.forEach(c => c.documents.forEach(d => [...(d.imatges || []), ...(d.retrat ? [d.retrat] : [])].forEach(m => { if (IMATGES_LLESTES.includes(m.fitxer)) m.llest = true })))

