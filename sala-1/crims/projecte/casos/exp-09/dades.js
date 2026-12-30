/* EXPEDIENT 09 — EL SANT SENSE CAP
   Arxiu gràfic incorporat.
   ATENCIÓ: aquest fitxer és públic. */
const IMATGES_LLESTES = ["victima.webp","escena.webp","sospitos-a.webp","sospitos-b.webp","sospitos-c.webp","sospitos-d.webp","testimoni-1.webp","testimoni-2.webp","testimoni-3.webp","p1.webp","p2.webp","p3.webp","p4.webp","p5.webp","p6.webp","p7.webp","f5-rodes.webp","f3-claus.webp","f3-claus-primer-pla.webp","f2-medalla.webp","f3-claus-fons.webp"]

const CAS = {
  "num": "09",
  "titol": "El sant sense cap",
  "ciutat": "Roma",
  "estat": "Cas obert",
  "foto": {
    "src": "../../imatges/indici-09.webp",
    "alt": "Expedient 09. El sant sense cap.",
    "nota": "Sant Pere del Vaticà",
    "llest": true
  },
  "fitxa": [
    [
      "Ciutat",
      "Roma"
    ],
    [
      "Data del descobriment",
      "29 de juny de 1510"
    ],
    [
      "Víctima",
      "Gaspare Lupo"
    ],
    [
      "Edat",
      "Pendent de confirmar"
    ],
    [
      "Professió",
      "Mercader de relíquies"
    ],
    [
      "Lloc del crim",
      "Un magatzem de les obres de Sant Pere"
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
          "text": "<div class=\"acta\"><p>Roma · 29 de juny de 1510</p><h2>Què ha passat?</h2><p>Dues persones han anat a buscar la mateixa relíquia. Totes dues l’havien pagada. Quan han entrat a la cambra, Gaspare era mort. Algú li havia donat un cop.</p><h2>Què hi havia?</h2><p>La capsa de la relíquia era oberta i buida. A dins només quedava una etiqueta amb dues claus dibuixades.</p><h2>Qui va ser?</h2><p>L’escrivent va veure com una sola persona donava el cop i sortia. No li va veure la cara. Va veure l’estoig que duia al cinturó. Un estoig és una capsa petita per guardar papers.</p><h2>Què donem per segur?</h2><p>Només quatre persones podien entrar a la cambra. Cadascuna duia el seu estoig. Ningú no se’l va canviar.</p><span>Investigació oberta</span></div>"
        },
        {
          "id": "victima",
          "nom": "Fitxa de la víctima",
          "tipus": "fitxa",
          "titol": "Gaspare Lupo",
          "retrat": {
            "src": "imatges/victima.webp",
            "fitxer": "victima.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Gaspare Lupo",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Gaspare Lupo"
            ],
            [
              "Edat",
              "Pendent de confirmar"
            ],
            [
              "Professió",
              "Mercader de relíquies"
            ],
            [
              "Ciutat",
              "Roma"
            ]
          ],
          "text": [
            "Una relíquia és una part del cos o un objecte d’un sant. La gent hi anava a resar i hi deixava diners.",
            "Gaspare deia que tenia un tros del cap de sant Pere. Deia que venia d’un monestir de l’Empordà, Sant Pere de Rodes."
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
              "alt": "Dipòsit amb tres marcadors. 1 al reliquiari, 2 a l’etiqueta i 3 a la porta interior.",
              "peu": "Recreació del joc. Els números grocs són per observar la foto.",
              "llest": true
            }
          ],
          "text": [
            "El magatzem té una sala per rebre la gent i una cambra a dins. Una sola porta les uneix.",
            "El magatzem és inventat. Les obres de Sant Pere són reals. El 1510 tot just havien començat."
          ]
        },
        {
          "id": "elements",
          "nom": "Anotacions de l’inspector",
          "tipus": "document",
          "paper": "inspector",
          "portada": "elements",
          "text": "<p class=\"dia\">Roma, 29 de juny de 1510</p><p>Hi ha dos compradors per a una sola relíquia. Tots dos tenen un rebut.</p><p>La capsa és buida.</p><p>Un frare m’ha explicat una llegenda molt antiga.</p><p class=\"marge\"><s>Han robat el cap de sant Pere.</s><br>Rectifico. Falta el que hi havia a la capsa. No sé què era.</p>"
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
                "1 · Capsa",
                "És oberta i buida",
                "Algú s’ha endut el que hi havia"
              ],
              [
                "2 · Etiqueta",
                "…",
                "…"
              ],
              [
                "3 · Porta",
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
          "id": "fra-tomas",
          "nom": "Fra Tomàs",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-a.webp",
            "fitxer": "sospitos-a.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Fra Tomàs",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Fra Tomàs"
            ],
            [
              "Edat",
              "56 anys"
            ],
            [
              "Relació amb la víctima",
              "Frare de l’Empordà. Havia vingut a Roma a resar"
            ],
            [
              "Possible mòbil",
              "Gaspare feia servir el nom del seu monestir"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">No diu on era</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què estaves enfadat amb Gaspare?",
              "resposta": [
                "Feia servir el nom del meu monestir per guanyar diners."
              ]
            },
            {
              "pregunta": "Has vist mai la relíquia?",
              "resposta": [
                "No. N’he sentit explicar la història moltes vegades. Veure-la és una altra cosa."
              ]
            },
            {
              "pregunta": "Què podem mirar per comprovar-ho?",
              "resposta": [
                "Llegiu la llegenda de Sant Pere de Rodes. I pregunteu per l’apòstol Pere."
              ]
            }
          ]
        },
        {
          "id": "aurelia-costa",
          "nom": "Aurelia Costa",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-b.webp",
            "fitxer": "sospitos-b.webp",
            "proporcio": "4:5",
            "alt": "Retrat d’Aurelia Costa",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Aurelia Costa"
            ],
            [
              "Edat",
              "39 anys"
            ],
            [
              "Relació amb la víctima",
              "Sòcia de Gaspare"
            ],
            [
              "Possible mòbil",
              "Gaspare li havia promès la meitat dels diners"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">No diu on era</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què estaves enfadada amb Gaspare?",
              "resposta": [
                "Em va prometre la meitat dels diners. Després vaig saber que marxava sol en un vaixell."
              ]
            },
            {
              "pregunta": "Com és el teu estoig?",
              "resposta": [
                "Per davant és igual que el del frare. Qualsevol podia confondre’ns."
              ]
            },
            {
              "pregunta": "Què podem mirar per comprovar-ho?",
              "resposta": [
                "Busqueu el dibuix del davant a la pintura de Perugino."
              ]
            }
          ]
        },
        {
          "id": "matteo-orsini",
          "nom": "Matteo Orsini",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-c.webp",
            "fitxer": "sospitos-c.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Matteo Orsini",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Matteo Orsini"
            ],
            [
              "Edat",
              "43 anys"
            ],
            [
              "Relació amb la víctima",
              "Primer comprador"
            ],
            [
              "Possible mòbil",
              "Havia pagat per una relíquia venuda dues vegades"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Diu que va arribar amb Rosa quan Gaspare ja era mort</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què estaves enfadat amb Gaspare?",
              "resposta": [
                "Em va vendre la relíquia i després la va vendre a una altra persona. Vaig trencar una cadira."
              ]
            },
            {
              "pregunta": "Vas entrar a la cambra?",
              "resposta": [
                "Hi vaig entrar amb Rosa. Gaspare ja era mort."
              ]
            },
            {
              "pregunta": "Què podem mirar per comprovar-ho?",
              "resposta": [
                "Mireu el darrere del meu estoig. Hi ha el mateix edifici que a la medalla de Caradosso."
              ]
            }
          ]
        },
        {
          "id": "rosa-vitale",
          "nom": "Rosa Vitale",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-d.webp",
            "fitxer": "sospitos-d.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Rosa Vitale",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Rosa Vitale"
            ],
            [
              "Edat",
              "48 anys"
            ],
            [
              "Relació amb la víctima",
              "Segona compradora. Feia objectes d’or i de plata"
            ],
            [
              "Possible mòbil",
              "Gaspare li copiava la marca"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Diu que va arribar amb Matteo. Tenia una còpia de la clau</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què estaves enfadada amb Gaspare?",
              "resposta": [
                "Copiava la meva marca en objectes falsos. Em podia arruïnar."
              ]
            },
            {
              "pregunta": "Què vas amagar als guàrdies?",
              "resposta": [
                "Que tenia una còpia de la clau. Tenir una clau no vol dir haver entrat."
              ]
            },
            {
              "pregunta": "Què podem mirar per comprovar-ho?",
              "resposta": [
                "Mireu el darrere del meu estoig. El vaig copiar del fons d’una pintura de Perugino."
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
                "Fra Tomàs",
                "Gaspare feia servir el nom del seu monestir per guanyar diners",
                "La llegenda de Sant Pere de Rodes"
              ],
              [
                "Aurelia",
                "…",
                "…"
              ],
              [
                "Matteo",
                "…",
                "…"
              ],
              [
                "Rosa",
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
      "avis": "Aquesta figura és real o de la tradició cristiana. L’entrevista és inventada per aprendre. No va veure el crim.",
      "documents": [
        {
          "id": "pere",
          "nom": "L’apòstol Pere",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-1.webp",
            "fitxer": "testimoni-1.webp",
            "proporcio": "4:5",
            "alt": "Retrat de L’apòstol Pere",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "L’apòstol Pere"
            ],
            [
              "Ens hi envia…",
              "Fra Tomàs <span class=\"cita\">«I pregunteu per l’apòstol Pere.»</span>"
            ],
            [
              "Volem comprovar…",
              "Què diuen els textos sobre Pere"
            ]
          ],
          "text": [
            "Era un dels dotze amics més propers de Jesús. Va viure al segle I. Les respostes surten de textos antics."
          ],
          "interrogatori": [
            {
              "pregunta": "Què explica la llegenda de Rodes?",
              "resposta": [
                "Que uns monjos van portar el meu cap de Roma a l’Empordà, amb vaixell."
              ]
            },
            {
              "pregunta": "Això demostra que el cap era a Rodes?",
              "resposta": [
                "No. Una llegenda és una història que la gent explica. Per demostrar-ho calen documents."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/llegenda\">Llegeix la llegenda →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/fra-tomas\">Torna a la declaració de Fra Tomàs →</a>"
          ]
        },
        {
          "id": "caradosso",
          "nom": "Caradosso",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-2.webp",
            "fitxer": "testimoni-2.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Caradosso",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Caradosso"
            ],
            [
              "Ens hi envia…",
              "Matteo Orsini <span class=\"cita\">«Hi ha el mateix edifici que a la medalla de Caradosso.»</span>"
            ],
            [
              "Volem comprovar…",
              "Com és l’edifici de la medalla"
            ]
          ],
          "text": [
            "Feia medalles. Va fer la que recorda l’inici de les obres de la nova basílica de Sant Pere. Va viure entre els segles XV i XVI."
          ],
          "interrogatori": [
            {
              "pregunta": "Quin edifici hi ha a la medalla?",
              "resposta": [
                "La nova basílica de Sant Pere, tal com la volien fer. Mireu què té a cada costat."
              ]
            },
            {
              "pregunta": "Aquell edifici ja existia el 1510?",
              "resposta": [
                "No. Les obres van començar el 1506. La medalla ensenya un projecte, una cosa que encara s’ha de fer."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/medalla-aurelia\">Mira la medalla →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/matteo-orsini\">Torna a la declaració de Matteo →</a>"
          ]
        },
        {
          "id": "perugino",
          "nom": "Pietro Perugino",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-3.webp",
            "fitxer": "testimoni-3.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Pietro Perugino",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Pietro Perugino"
            ],
            [
              "Ens hi envia…",
              "Aurelia Costa <span class=\"cita\">«Busqueu el dibuix del davant a la pintura de Perugino.»</span><br>Rosa Vitale <span class=\"cita\">«El vaig copiar del fons d’una pintura de Perugino.»</span>"
            ],
            [
              "Volem comprovar…",
              "Què hi ha al davant i al fons de la pintura"
            ]
          ],
          "text": [
            "Era pintor. Va pintar una paret de la Capella Sixtina cap al 1481. Va viure entre els segles XV i XVI."
          ],
          "interrogatori": [
            {
              "pregunta": "Què passa al davant de la pintura?",
              "resposta": [
                "Jesús dona un objecte a Pere, que està agenollat. Mireu què és."
              ]
            },
            {
              "pregunta": "Què hi ha al fons?",
              "resposta": [
                "Una plaça amb un temple al mig. A cada costat hi ha un arc. Mireu si toquen el temple o si estan separats."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/claus-aurelia\">Mira el davant de la pintura →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/claus-rosa\">Mira el fons de la pintura →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/aurelia-costa\">Torna a la declaració d’Aurelia →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/rosa-vitale\">Torna a la declaració de Rosa →</a>"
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
                "Pere",
                "Al segle I",
                "Era un dels dotze amics de Jesús",
                "Ens explica què diu la llegenda"
              ],
              [
                "Caradosso",
                "…",
                "…",
                "…"
              ],
              [
                "Perugino",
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
      "id": "proves",
      "num": "04",
      "titol": "Les proves",
      "objecte": "sobre",
      "objectiu": "Respondre tres preguntes. La relíquia, l’estafa i el crim.",
      "documents": [
        {
          "id": "p1",
          "codi": "P1",
          "nom": "El certificat del mercader",
          "tipus": "document",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/p1.webp",
              "fitxer": "p1.webp",
              "proporcio": "3:2",
              "alt": "Certificat amb una firma",
              "peu": "P1 · El certificat del mercader",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>«Jo, Gaspare Lupo, dic que aquest tros va sortir de Sant Pere de Rodes i que va anar directament a Roma.»</p><p>Només hi ha la firma de Gaspare. L’espai per a l’altra firma és buit.</p></details>"
        },
        {
          "id": "p2",
          "codi": "P2",
          "nom": "Quadern de viatge",
          "tipus": "document",
          "paper": "quadern",
          "imatges": [
            {
              "src": "imatges/p2.webp",
              "fitxer": "p2.webp",
              "proporcio": "3:2",
              "alt": "Quadern de viatge",
              "peu": "P2 · Quadern de viatge",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Gaspare hi va apuntar un vaixell de Barcelona a Gènova, una nit en una fonda i un transport amb animals.</p><p>No hi diu què portava a la capsa.</p></details>"
        },
        {
          "id": "p3",
          "codi": "P3",
          "nom": "Les dues vendes",
          "tipus": "document",
          "paper": "registre",
          "imatges": [
            {
              "src": "imatges/p3.webp",
              "fitxer": "p3.webp",
              "proporcio": "3:2",
              "alt": "Dos contractes",
              "peu": "P3 · Les dues vendes",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Un ducat era una moneda. Els dos contractes són del mateix dia.</p><div class=\"graella caixa\"><table><tr><th scope=\"col\">Qui compra</th><th scope=\"col\">Peça</th><th scope=\"col\">Paga</th></tr><tr><td>Matteo</td><td>R-17</td><td>60 ducats</td></tr><tr><td>Rosa</td><td>R-17</td><td>60 ducats</td></tr></table></div><p>Als dos contractes diu «Només per a vostè». Gaspare va cobrar els dos pagaments.</p></details>"
        },
        {
          "id": "p4",
          "codi": "P4",
          "nom": "El passatge",
          "tipus": "document",
          "paper": "esborrany",
          "imatges": [
            {
              "src": "imatges/p4.webp",
              "fitxer": "p4.webp",
              "proporcio": "3:2",
              "alt": "Bitllet de vaixell i acord",
              "peu": "P4 · El passatge",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>És un bitllet de vaixell per a una sola persona, Gaspare Lupo.</p><p>A la bossa de Gaspare hi ha els 120 ducats i un paper. Diu que la meitat dels diners són per a Aurelia.</p><p>No hi ha cap rebut que digui que ella ha cobrat.</p></details>"
        },
        {
          "id": "p5",
          "codi": "P5",
          "nom": "El registre dels estoigs",
          "tipus": "document",
          "paper": "inventari",
          "imatges": [
            {
              "src": "imatges/p5.webp",
              "fitxer": "p5.webp",
              "proporcio": "3:2",
              "alt": "Registre de quatre estoigs",
              "peu": "P5 · El registre dels estoigs",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><div class=\"graella caixa\"><table><tr><th scope=\"col\">Nom</th><th scope=\"col\">Davant</th><th scope=\"col\">Darrere</th></tr><tr><td>Tomàs</td><td>Dues claus</td><td>Temple amb dos arcs separats</td></tr><tr><td>Aurelia</td><td>Dues claus</td><td>Edifici amb dues torres</td></tr><tr><td>Matteo</td><td>Una petxina</td><td>Edifici amb dues torres</td></tr><tr><td>Rosa</td><td>Una petxina</td><td>Temple amb dos arcs separats</td></tr></table></div></details>"
        },
        {
          "id": "p6",
          "codi": "P6",
          "nom": "El que va veure l’escrivent",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "imatges/p6.webp",
              "fitxer": "p6.webp",
              "proporcio": "3:2",
              "alt": "Declaració de l’escrivent",
              "peu": "P6 · El que va veure l’escrivent",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>«La persona que va donar el cop es va girar. Vaig veure el <b>darrere</b> del seu estoig. Hi havia el mateix edifici que a la medalla de Caradosso.»</p></details>"
        },
        {
          "id": "p7",
          "codi": "P7",
          "nom": "El que va veure el porter",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "imatges/p7.webp",
              "fitxer": "p7.webp",
              "proporcio": "3:2",
              "alt": "Declaració del porter",
              "peu": "P7 · El que va veure el porter",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>«Una sola persona va sortir corrents. La vaig perdre de vista entre la gent de la sala. No li vaig veure la cara. Vaig veure el <b>davant</b> del seu estoig. Hi havia l’objecte que Jesús dona a Pere a la pintura de Perugino.»</p></details>"
        }
      ],
      "fitxa": [
        "Tres preguntes, d’una en una",
        [
          [
            "La relíquia era autèntica?",
            "Llegeix <a class=\"enllac-intern\" href=\"#proves/p1\">P1</a>, <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a> i la <a class=\"enllac-intern\" href=\"#arxiu/llegenda\">llegenda</a>. Autèntica vol dir que és de veritat. Escriu «sí» o «no» a cada casella. La primera fila ja està feta.",
            [
              [
                "Què diuen?",
                "Ho explica algú?",
                "Ho podem demostrar?"
              ],
              [
                "Gaspare va pagar un vaixell",
                "Sí",
                "Sí, amb P2"
              ],
              [
                "El cap de Pere va arribar a Rodes",
                "…",
                "…"
              ],
              [
                "El tros de la capsa era del cap de Pere",
                "…",
                "…"
              ]
            ],
            "Sabem que la relíquia era autèntica? → Sí / No / No ho podem saber",
            "Ho penso perquè …"
          ],
          [
            "Hi ha hagut una estafa?",
            "Llegeix <a class=\"enllac-intern\" href=\"#proves/p3\">P3</a> i <a class=\"enllac-intern\" href=\"#proves/p4\">P4</a>. Una estafa és enganyar algú per quedar-se els seus diners.",
            "Gaspare va vendre la mateixa peça a … i a …",
            "En total va cobrar … ducats.",
            "Si marxava sol, … es quedava sense la seva part."
          ],
          [
            "Qui ha matat Gaspare?",
            "Primer mira <a class=\"enllac-intern\" href=\"#proves/p6\">P6</a> i la <a class=\"enllac-intern\" href=\"#arxiu/medalla-aurelia\">medalla</a>. Després mira <a class=\"enllac-intern\" href=\"#proves/p7\">P7</a> i la <a class=\"enllac-intern\" href=\"#arxiu/claus-aurelia\">pintura</a>. Al final busca l’estoig a <a class=\"enllac-intern\" href=\"#proves/p5\">P5</a>.",
            "Al darrere hi havia … Poden ser … i …",
            "Al davant hi havia … Poden ser … i …",
            "L’única persona que surt les dues vegades és …"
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
      "objectiu": "Comparar el que diuen els sospitosos amb una medalla, una pintura i una llegenda.",
      "documents": [
        {
          "id": "llegenda",
          "nom": "Fra Tomàs · F4 i F5 La llegenda de Sant Pere de Rodes",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f5-rodes.webp",
              "fitxer": "f5-rodes.webp",
              "proporcio": "3:2",
              "alt": "Monestir de Sant Pere de Rodes, fotografia actual",
              "peu": "Sant Pere de Rodes · Fotografia actual",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Fra Tomàs?</h2><p>«N’he sentit explicar la història moltes vegades.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/pere\">L’apòstol Pere →</a></p><h2>Què hi pots mirar?</h2><p><b>La llegenda, resumida.</b> Un papa tenia por que robessin les relíquies de Roma. Tres monjos es van endur amb vaixell el cap i el braç dret de Pere. Van arribar a prop del cap de Creus.</p><p><b>L’Evangeli de Mateu.</b> «Tu ets Pere i sobre aquesta pedra edificaré la meva Església.» Al vers següent, Jesús li promet les claus del regne del cel.</p><p>L’Evangeli diu on és el cap de Pere? La llegenda ho demostra o només ho explica?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.museunacional.cat/sites/default/files/dossier_sant_pere_de_rodes_i_el_mestre_de_cabestany_cat_0.pdf#page=16\" target=\"_blank\" rel=\"noopener noreferrer\">Museu Nacional d’Art de Catalunya | La llegenda de Rodes ↗</a><a class=\"font-externa\" href=\"https://www.vatican.va/news_services/liturgy/libretti/2013/20130629-libretto-santi-pietro-paolo.pdf#page=36\" target=\"_blank\" rel=\"noopener noreferrer\">Mateu 16,18–19 | Text en un llibret litúrgic modern ↗</a><details><summary>Necessites ajuda?</summary><p>La llegenda és en català, a la pàgina 16 del document. El text de Mateu és en italià. <b>Chiavi</b> vol dir claus.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/fra-tomas\">Torna a la declaració de Fra Tomàs →</a></p></div>"
        },
        {
          "id": "claus-aurelia",
          "nom": "Aurelia Costa · F3 La pintura, el davant",
          "autor": "Perugino",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f3-claus.webp",
              "fitxer": "f3-claus.webp",
              "proporcio": "48:29",
              "alt": "El lliurament de les claus, de Perugino",
              "peu": "El lliurament de les claus · Vista general",
              "llest": true
            },
            {
              "src": "imatges/f3-claus-primer-pla.webp",
              "fitxer": "f3-claus-primer-pla.webp",
              "proporcio": "4:3",
              "alt": "Detall del primer pla",
              "peu": "El lliurament de les claus · Detall del primer pla",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Aurelia?</h2><p>«Per davant és igual que el del frare.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/perugino\">Pietro Perugino →</a></p><h2>Què hi pots mirar?</h2><p>La pintura es diu «El lliurament de les claus». Mira els dos homes del mig.</p><p>Què dona Jesús a Pere?</p><p>Busca a <a class=\"enllac-intern\" href=\"#proves/p5\">P5</a> quins dos estoigs tenen aquest dibuix al davant.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.museivaticani.va/content/museivaticani/it/collezioni/musei/cappella-sistina/parete-nord/storie-di-cristo/consegna-delle-chiavi.html\" target=\"_blank\" rel=\"noopener noreferrer\">Museus Vaticans | Perugino, El lliurament de les claus ↗</a><details><summary>Necessites ajuda?</summary><p>Pere és l’home que està agenollat. La fitxa del museu és en italià. <b>Chiavi</b> vol dir claus.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/aurelia-costa\">Torna a la declaració d’Aurelia →</a></p></div>"
        },
        {
          "id": "medalla-aurelia",
          "nom": "Matteo Orsini · F1 i F2 La medalla de Sant Pere",
          "autor": "Caradosso",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f2-medalla.webp",
              "fitxer": "f2-medalla.webp",
              "proporcio": "1:1",
              "alt": "Revers d’una medalla amb un edifici",
              "peu": "Medalla fundacional de Sant Pere · Revers",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Matteo?</h2><p>«Hi ha el mateix edifici que a la medalla de Caradosso.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/caradosso\">Caradosso →</a></p><h2>Què hi pots mirar?</h2><p>Mira l’edifici de la medalla. Al mig hi ha una cúpula. Què hi ha a cada costat?</p><p>Dibuixa l’edifici amb tres formes senzilles.</p><p>Busca a <a class=\"enllac-intern\" href=\"#proves/p5\">P5</a> quins dos estoigs tenen aquest edifici al darrere.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.nga.gov/artworks/44671-view-saint-peters-reverse\" target=\"_blank\" rel=\"noopener noreferrer\">National Gallery of Art | Vista de Sant Pere, revers ↗</a><a class=\"font-externa\" href=\"https://www.basilicasanpietro.va/es/san-pietro/la-basilica\" target=\"_blank\" rel=\"noopener noreferrer\">Basílica de Sant Pere | Història de la construcció ↗</a><details><summary>Necessites ajuda?</summary><p>Una <b>cúpula</b> és un sostre rodó. La fitxa de la medalla és en anglès. <b>Towers</b> vol dir torres.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/matteo-orsini\">Torna a la declaració de Matteo →</a></p></div>"
        },
        {
          "id": "claus-rosa",
          "nom": "Rosa Vitale · F3 La pintura, el fons",
          "autor": "Perugino",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f3-claus.webp",
              "fitxer": "f3-claus.webp",
              "proporcio": "48:29",
              "alt": "El lliurament de les claus, de Perugino",
              "peu": "El lliurament de les claus · Vista general",
              "llest": true
            },
            {
              "src": "imatges/f3-claus-fons.webp",
              "fitxer": "f3-claus-fons.webp",
              "proporcio": "4:3",
              "alt": "Detall dels edificis del fons",
              "peu": "El lliurament de les claus · Detall del fons",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Rosa?</h2><p>«El vaig copiar del fons d’una pintura de Perugino.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/perugino\">Pietro Perugino →</a></p><h2>Què hi pots mirar?</h2><p>Mira el fons de la pintura. Hi ha un temple i dos arcs. Es toquen o estan separats?</p><p>Compara’l amb l’edifici de la <a class=\"enllac-intern\" href=\"#arxiu/medalla-aurelia\">medalla</a>. Són iguals?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.museivaticani.va/content/museivaticani/it/collezioni/musei/cappella-sistina/parete-nord/storie-di-cristo/consegna-delle-chiavi.html\" target=\"_blank\" rel=\"noopener noreferrer\">Museus Vaticans | Perugino, El lliurament de les claus ↗</a><details><summary>Necessites ajuda?</summary><p>Un <b>arc</b> és una porta molt gran, com les de l’antiga Roma.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/rosa-vitale\">Torna a la declaració de Rosa →</a></p></div>"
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
                "Fra Tomàs",
                "La llegenda de Rodes",
                "…",
                "…"
              ],
              [
                "Aurelia",
                "El davant de la pintura",
                "…",
                "…"
              ],
              [
                "Matteo",
                "La medalla",
                "…",
                "…"
              ],
              [
                "Rosa",
                "El fons de la pintura",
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
            "<strong>Situeu la ciutat.</strong> Mostreu Roma en un mapa. Marqueu també Sant Pere de Rodes. Qui manava a Roma el 1510?",
            "<strong>Ensenyeu el lloc.</strong> Mostreu la basílica de Sant Pere. Ja estava acabada el 1510?",
            "<strong>Presenteu tres figures.</strong> L’apòstol Pere, Caradosso i Perugino. Quan va viure cadascun i què feia?",
            "<strong>Obra A · La medalla.</strong> Parla un membre de la parella. Assenyala la cúpula i les torres. Compara-les amb els estoigs.",
            "<strong>Obra B · El lliurament de les claus.</strong> Parla l’altre membre. Assenyala les claus i el temple del fons. Què volen dir les claus?",
            "<strong>Fonts escrites · Mateu i la llegenda.</strong> Què s’explica sobre Pere? Què podem demostrar?",
            "<strong>Comproveu què diu un sospitós.</strong> Trieu-ne un. Què diu? Què heu mirat? Té raó?",
            "<strong>Defenseu l’acusació.</strong> Responeu tres preguntes. La relíquia era autèntica? Hi ha hagut una estafa? Qui ha matat Gaspare? En alguna podeu dir «no ho podem saber» si expliqueu per què. Relacioneu mòbil, oportunitat i dues proves numerades. Descarteu una alternativa. Digueu en una frase quina prova us ha fet canviar o mantenir la primera hipòtesi.",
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
        "Obriu el guió del judici i feu un sol Canva de 10 diapositives per parella. Incloeu les tres figures reals, les dues obres amb detalls marcats i una frase de Mateu o de la llegenda. Cadascú explica una obra. Assageu 4 minuts i lliureu el Canva a Classroom."
      ]
    }
  ],
  "credits": [
    "Portades, escenes i retrats recreats amb IA. Els marcadors són moderns. Les proves P1–P7 són fictícies.",
    "<a href=\"https://commons.wikimedia.org/wiki/File:Monasterio_Sant_Pere_de_Rodes.JPG\">Monestir de Sant Pere de Rodes, fotografia actual</a> · commons.wikimedia.org · Reproducció o detall.",
    "<a href=\"https://commons.wikimedia.org/wiki/File:Entrega_de_las_llaves_a_San_Pedro_%28Perugino%29.jpg\">El lliurament de les claus, de Perugino</a> · commons.wikimedia.org · Reproducció o detall.",
    "<a href=\"https://api.nga.gov/iiif/f3eb2764-7e93-436f-b9e5-7c3299823559/full/!800,800/0/default.jpg\">Revers d’una medalla amb un edifici</a> · api.nga.gov · Reproducció o detall."
  ]
}

// Activa les imatges que ja s'han desat
CAS.carpetes.forEach(c => c.documents.forEach(d => [...(d.imatges || []), ...(d.retrat ? [d.retrat] : [])].forEach(m => { if (IMATGES_LLESTES.includes(m.fitxer)) m.llest = true })))

