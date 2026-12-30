/* EXPEDIENT 04 — EL QUADERN DESAPAREGUT
   Arxiu gràfic incorporat.
   ATENCIÓ: aquest fitxer és públic. */
const IMATGES_LLESTES = ["victima.webp","escena.webp","sospitos-a.webp","sospitos-b.webp","sospitos-c.webp","sospitos-d.webp","testimoni-1.webp","testimoni-2.webp","testimoni-3.webp","p1.webp","p2.webp","p3.webp","p4.webp","p5.webp","p6.webp","p7.webp","f1-reina-ors.webp","f1-reina-ors-detall.webp","f2-pala.webp","f2-pala-duquessa.webp","f2-pala-duc.webp","f4-castell.webp"]

const CAS = {
  "num": "04",
  "titol": "El quadern desaparegut",
  "ciutat": "Milà",
  "estat": "Cas obert",
  "foto": {
    "src": "../../imatges/indici-04.webp",
    "alt": "Expedient 04. El quadern desaparegut.",
    "nota": "Castell dels Sforza",
    "llest": true
  },
  "fitxa": [
    [
      "Ciutat",
      "Milà"
    ],
    [
      "Data del descobriment",
      "6 de desembre de 1498"
    ],
    [
      "Víctima",
      "Martino Riva"
    ],
    [
      "Edat",
      "28 anys"
    ],
    [
      "Professió",
      "Copista. Passava a net dibuixos d’enginys"
    ],
    [
      "Lloc del crim",
      "Taller del copista, al Castell dels Sforza"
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
          "text": "<div class=\"acta\"><p>Milà · 6 de desembre de 1498</p><h2>Què ha passat?</h2><p>Avui hi havia assaig d’una festa per al duc. A la tercera estrofa de la cançó, un patge amb capa blava ha travessat l’escenari i s’ha aturat davant del tron buit. Un patge és un noi que serveix a la cort.</p><p>A la mateixa hora, a l’altra banda del pati, algú ha matat Martino d’un cop al cap.</p><h2>Què hi havia?</h2><p>A la taula només quedava una tira de paper escrita a l’inrevés. Ha desaparegut el quadern on Martino anotava les millores dels enginys.</p><h2>Què va veure l’ajudant?</h2><p>Una ajudant ha vist l’agressió des d’una finestra. Només ha distingit una esquena. La tercera estrofa ja havia començat i encara no havia acabat quan l’agressor ha sortit amb el quadern.</p><h2>Què donem per segur?</h2><p>Només els quatre sospitosos podien entrar al taller. Ningú no va tenir còmplices, és a dir, ningú no va rebre ajuda.</p><span>Investigació oberta</span></div>"
        },
        {
          "id": "victima",
          "nom": "Fitxa de la víctima",
          "tipus": "fitxa",
          "titol": "Martino Riva",
          "retrat": {
            "src": "imatges/victima.webp",
            "fitxer": "victima.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Martino Riva",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Martino Riva"
            ],
            [
              "Edat",
              "28 anys"
            ],
            [
              "Professió",
              "Copista. Passava a net dibuixos d’enginys"
            ],
            [
              "Ciutat",
              "Milà"
            ]
          ],
          "text": [
            "Un copista copia textos i dibuixos a mà. Martino passava a net els dibuixos dels enginys per a les festes de la cort. Un enginy és una màquina o un mecanisme.",
            "Feia dies que algú venia còpies dels seus invents a un agent d’una altra cort italiana. Martino volia saber qui era."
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
              "alt": "Taller de copista amb tres marcadors. 1 a terra, 2 a la taula i 3 a la finestra.",
              "peu": "Recreació del joc. Els números grocs són per observar la foto.",
              "llest": true
            }
          ],
          "text": [
            "A un extrem del pati hi ha el taller del copista. A l’altre, la sala d’assaig, amb una tarima i una cortina al fons. Darrere la cortina hi cap una persona sense que la vegi el públic.",
            "El taller i la tarima són inventats. El castell dels Sforza és real."
          ]
        },
        {
          "id": "elements",
          "nom": "Anotacions de l’inspector",
          "tipus": "document",
          "paper": "inspector",
          "portada": "elements",
          "text": "<p class=\"dia\">Milà, 6 de desembre de 1498</p><p>Tothom m’explica el mateix. El públic va veure passar una capa blava davant del tron.</p><p>A la taula de Martino he trobat una tira escrita a l’inrevés. El quadern no hi era.</p><p>A la coberta del seu registre hi ha una frase. «A cadascú, una història. A la sortida, una sola veritat». Encara no l’entenc.</p><p class=\"marge\"><s>El patge va travessar l’escenari.</s><br>Rectifico. El públic va veure una capa blava que avançava. Ningú no m’ha dit que hagués vist qui hi havia a sota.</p>"
        }
      ],
      "fitxa": [
        "Estudi de l’escena del crim",
        [
          [
            "Identifico el cas",
            "Llegeix l’informe i la fitxa de la víctima.",
            "Ciutat i data → …",
            "Lloc exacte → …",
            "Nom, edat i feina de la víctima → …",
            "Va morir perquè …"
          ],
          [
            "Observo l’escena del crim",
            "Amplia la reconstrucció. La primera fila és un exemple. Completa les altres dues.",
            [
              [
                "Número",
                "Què hi veig?",
                "Què em fa pensar?"
              ],
              [
                "1 · Terra",
                "…",
                "…"
              ],
              [
                "2 · Taula",
                "Només queda una tira de paper",
                "Algú s’ha endut el quadern"
              ],
              [
                "3 · Finestra",
                "…",
                "…"
              ]
            ]
          ],
          [
            "Formulo la meva primera hipòtesi",
            "Llegeix les anotacions de l’inspector sense copiar-les. Tria una pista. Encara no cal acusar ningú.",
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
          "id": "agostino-serra",
          "nom": "Agostino Serra",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-a.webp",
            "fitxer": "sospitos-a.webp",
            "proporcio": "4:5",
            "alt": "Retrat d’Agostino Serra",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Agostino Serra"
            ],
            [
              "Edat",
              "36 anys"
            ],
            [
              "Relació amb la víctima",
              "Mestre de fusteria. Construïa els enginys que dibuixava Martino"
            ],
            [
              "Possible mòbil",
              "La fama se l’enduia Martino"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Sota la tarima, estirant la corda del patge</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què discuties amb Martino?",
              "resposta": [
                "Ell dibuixava una roda en un moment. Jo trigava dies a fer que girés. I després la gent només recordava el seu nom."
              ]
            },
            {
              "pregunta": "On eres durant la tercera estrofa?",
              "resposta": [
                "Vaig entrar sota la tarima abans de començar i en vaig sortir quan van aplaudir. Vaig estirar la corda del patge durant tota la travessia. Si em deixeu anar, us faré una demostració."
              ]
            },
            {
              "pregunta": "Què hi havia sota la capa?",
              "resposta": [
                "Fusta, roba i una corda. A Milà tot sembla més complicat del que és."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "El sastre em va brodar el puny. El meu puny seguia la forma de tota la carta. Busqueu la reina de la baralla que va pintar Bonifacio Bembo."
              ]
            }
          ]
        },
        {
          "id": "lucia-verri",
          "nom": "Lucia Verri",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-b.webp",
            "fitxer": "sospitos-b.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Lucia Verri",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Lucia Verri"
            ],
            [
              "Edat",
              "23 anys"
            ],
            [
              "Relació amb la víctima",
              "Miniaturista. Pintava figures molt petites als dibuixos"
            ],
            [
              "Possible mòbil",
              "Martino signava els seus dibuixos"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">A l’escenari, aguantant la partitura a la cantant</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "De qui eren els dibuixos?",
              "resposta": [
                "Les figures eren meves. Les va signar ell. Si recupero el quadern, us puc ensenyar les meves inicials sota la tinta."
              ]
            },
            {
              "pregunta": "Qui et va veure treballar?",
              "resposta": [
                "La cantant. Vaig aguantar-li la partitura oberta des de la primera nota fins als aplaudiments."
              ]
            },
            {
              "pregunta": "Per què duies una còpia del retaule?",
              "resposta": [
                "Estudiava el pentinat de la duquessa. Bé, també volia ensenyar-la a un client que em contractaria d’amagat."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Mireu el pentinat de Beatrice d’Este al retaule. Un retaule és la pintura que hi ha darrere d’un altar. El dibuix del meu puny surt d’una altra banda, de la reina de la baralla."
              ]
            }
          ]
        },
        {
          "id": "pietro-nava",
          "nom": "Pietro Nava",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-c.webp",
            "fitxer": "sospitos-c.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Pietro Nava",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Pietro Nava"
            ],
            [
              "Edat",
              "19 anys"
            ],
            [
              "Relació amb la víctima",
              "Patge de la cort"
            ],
            [
              "Possible mòbil",
              "El van canviar per un ninot de fusta"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">A la porta del castell, amb la missatgera i el cap de guàrdia</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què et van apartar de la representació?",
              "resposta": [
                "Perquè el duc s’estima més un tros de fusta que un noi que vol cobrar. Jo havia de portar la carta."
              ]
            },
            {
              "pregunta": "On eres quan va sortir el teu substitut?",
              "resposta": [
                "A la porta del castell, amb la missatgera i el cap de guàrdia. Li havia venut una cinta de la cort a la missatgera. Per això no volia dir on era."
              ]
            },
            {
              "pregunta": "Què t’havia promès Martino?",
              "resposta": [
                "Que ningú no perdria la feina per culpa del seu invent. Va ser l’última mentida que li vaig sentir."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "El duc volia que el patge arribés fins al tron. Pregunteu a Ludovico Sforza per què li importaven tant les festes."
              ]
            }
          ]
        },
        {
          "id": "isotta-bellini",
          "nom": "Isotta Bellini",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-d.webp",
            "fitxer": "sospitos-d.webp",
            "proporcio": "4:5",
            "alt": "Retrat d’Isotta Bellini",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Isotta Bellini"
            ],
            [
              "Edat",
              "31 anys"
            ],
            [
              "Relació amb la víctima",
              "Missatgera. Portava els paquets del castell"
            ],
            [
              "Possible mòbil",
              "Coneixia l’agent estranger i en cobrava"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">A la porta del castell, amb Pietro</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Has vist mai l’agent estranger?",
              "resposta": [
                "Sí. Era el meu promès. Em va abandonar, però encara em paga per portar paquets. No em paga per obrir-los."
              ]
            },
            {
              "pregunta": "On eres?",
              "resposta": [
                "A la porta, amb Pietro. A la tercera estrofa el cap de guàrdia ens estava renyant a tots dos."
              ]
            },
            {
              "pregunta": "Què vas recollir abans de l’assaig?",
              "resposta": [
                "Un sobre sense remitent. El vaig deixar a la bústia de sortida. Quan vaig tornar, els guardes ja l’havien obert."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Mireu com és el castell i on té les portes. És la casa de Ludovico Sforza."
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
            "Obre els quatre retrats i clica les preguntes. La primera fila és un exemple. El mòbil és el motiu.",
            [
              [
                "Nom",
                "Quin problema tenia amb la víctima?",
                "On diu que era?",
                "Quin detall puc comprovar?"
              ],
              [
                "Agostino",
                "…",
                "…",
                "…"
              ],
              [
                "Lucia",
                "…",
                "…",
                "…"
              ],
              [
                "Pietro",
                "Un ninot de fusta li va prendre la feina",
                "A la porta del castell",
                "Si algú el va veure a la porta"
              ],
              [
                "Isotta",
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
          "id": "bembo",
          "nom": "Bonifacio Bembo",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-1.webp",
            "fitxer": "testimoni-1.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Bonifacio Bembo",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Bonifacio Bembo"
            ],
            [
              "Ens hi envia…",
              "Agostino Serra <span class=\"cita\">«Busqueu la reina de la baralla que va pintar Bonifacio Bembo.»</span>"
            ],
            [
              "Volem comprovar…",
              "Quina diferència hi ha entre el contorn d’una carta i el de l’objecte que hi ha pintat"
            ]
          ],
          "text": [
            "Va ser un pintor del segle XV que treballava per als ducs de Milà. El 1498 ja havia mort. Aquí parla a través de la seva obra. El museu diu que la baralla se li atribueix. Atribuir vol dir que els experts creuen que és seva, però no n’hi ha una firma."
          ],
          "interrogatori": [
            {
              "pregunta": "Què diferencia una reina d’una altra?",
              "resposta": [
                "La corona diu que és una reina, però totes en porten. Cada reina té un altre objecte que indica el pal. Els pals són les quatre famílies de la baralla: copes, espases, bastons i ors."
              ]
            },
            {
              "pregunta": "Què pot copiar un brodador d’una carta?",
              "resposta": [
                "Si només té un fil, en copia el contorn. El contorn és la línia de fora. No és el mateix resseguir tota la carta que resseguir l’objecte que porta la reina."
              ]
            },
            {
              "pregunta": "Qui es podia pagar una baralla així?",
              "resposta": [
                "La família del duc. Les cartes tenen or i colors cars. Servien per jugar i també per ensenyar riquesa."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/carta-agostino\">Obre F1 i ressegueix els dos contorns →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/agostino-serra\">Torna a la declaració d’Agostino →</a>"
          ]
        },
        {
          "id": "ludovico",
          "nom": "Ludovico Sforza, el Moro",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-2.webp",
            "fitxer": "testimoni-2.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Ludovico Sforza, el Moro",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Ludovico Sforza, el Moro"
            ],
            [
              "Ens hi envia…",
              "Pietro Nava <span class=\"cita\">«Pregunteu a Ludovico Sforza per què li importaven tant les festes.»</span><br>Isotta Bellini <span class=\"cita\">«Mireu com és el castell i on té les portes.»</span>"
            ],
            [
              "Volem comprovar…",
              "Com mostrava el poder un duc i què era el castell"
            ]
          ],
          "text": [
            "És el duc de Milà el 1498. Viu al castell i encarrega festes, pintures i edificis. Coneix la cort. No va ser al taller de Martino ni pot dir on era cadascú."
          ],
          "interrogatori": [
            {
              "pregunta": "Què vols que recordin de la teva família?",
              "resposta": [
                "Que Déu i els sants ens protegeixen. Al retaule soc de genolls, amb la meva dona i els fills. Mireu quin sant tinc al darrere i on em posa la mà."
              ]
            },
            {
              "pregunta": "Per què t’importen tant les festes?",
              "resposta": [
                "Els convidats en parlen quan tornen a casa. Si veuen un enginy que ningú més no té, pensen que Milà és rica i poderosa. Per això no vull que ningú copiï els dibuixos."
              ]
            },
            {
              "pregunta": "Si un ninot camina, hi ha d’haver algú a dins?",
              "resposta": [
                "No sempre. Un mecanisme el pot moure sol. El públic veu el moviment i s’imagina la resta. Per saber-ho cal obrir-lo i mirar-hi."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/pala-pietro\">Obre F2 i F3 i busca el sant i el duc →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/castell\">Obre F4 i mira com és el castell →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/pietro-nava\">Torna a la declaració de Pietro →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/isotta-bellini\">Torna a la declaració d’Isotta →</a>"
          ]
        },
        {
          "id": "beatrice",
          "nom": "Beatrice d’Este",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-3.webp",
            "fitxer": "testimoni-3.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Beatrice d’Este",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Beatrice d’Este"
            ],
            [
              "Ens hi envia…",
              "Lucia Verri <span class=\"cita\">«Mireu el pentinat de Beatrice d’Este al retaule.»</span>"
            ],
            [
              "Volem comprovar…",
              "Quin detall va copiar Lucia de cada obra"
            ]
          ],
          "text": [
            "Era la dona de Ludovico i duquessa de Milà. Va morir el gener del 1497, gairebé dos anys abans del crim. Aquí parla a través del seu retrat al retaule."
          ],
          "interrogatori": [
            {
              "pregunta": "Com et reconeixerem al retaule?",
              "resposta": [
                "Soc de genolls, davant del duc. Porto una trena llarga lligada amb cintes, perles i un vestit amb molt d’or. La roba diu que soc la duquessa."
              ]
            },
            {
              "pregunta": "El retaule explica com era la teva família?",
              "resposta": [
                "Explica com volíem que ens recordessin. Qui paga una pintura tria què s’hi veu. Per això cal separar el que veieu del que us diu el museu."
              ]
            },
            {
              "pregunta": "El teu pentinat serveix per saber on era Lucia?",
              "resposta": [
                "No. Només confirma que coneixia el retaule. El dibuix del seu puny surt de la reina de la baralla. Compareu-lo amb el que va veure la cantant."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/pala-lucia\">Obre F2 i F3 i busca la duquessa →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/carta-lucia\">Obre F1 i mira què porta la reina →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/lucia-verri\">Torna a la declaració de Lucia →</a>"
          ]
        }
      ],
      "fitxa": [
        "Els personatges reals",
        [
          [
            "Investigo tres persones reals",
            "Obre els tres retrats i consulta les fonts. Fes una fitxa curta per persona.",
            "Nom i època → …",
            "Ofici o funció → …",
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
      "objectiu": "Relacionar el missatge, el mecanisme i les declaracions per saber qui podia ser al taller.",
      "documents": [
        {
          "id": "p1",
          "codi": "P1",
          "nom": "Una tira de paper",
          "tipus": "document",
          "paper": "esborrany",
          "imatges": [
            {
              "src": "imatges/p1.webp",
              "fitxer": "p1.webp",
              "proporcio": "3:2",
              "alt": "Tira de paper escrita",
              "peu": "P1 · Una tira de paper",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p><span class=\"tira-text\">EGTAP LE | ATISSECEN ON | ADROC PAC</span></p><p>Llegiu cada grup de dreta a esquerra i conserveu l’ordre dels grups. És una convenció del joc.</p></details>"
        },
        {
          "id": "p2",
          "codi": "P2",
          "nom": "Quatre fitxes de taller",
          "tipus": "document",
          "paper": "mostrari",
          "imatges": [
            {
              "src": "imatges/p2.webp",
              "fitxer": "p2.webp",
              "proporcio": "3:2",
              "alt": "Quatre fitxes amb dibuixos de taller",
              "peu": "P2 · Quatre fitxes de taller",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><div class=\"graella caixa\"><table><tr><th scope=\"col\">Fitxa</th><th scope=\"col\">Què hi diu</th></tr><tr><td>Carro A</td><td>Fa sis passes si algú l’arrossega tota l’estona amb una corda tibant.</td></tr><tr><td>Carro B</td><td>Un mecanisme preparat abans de començar fa girar les rodes quan s’allibera el fre. Recorre sis passes sense cap persona al costat.</td></tr><tr><td>Carro C</td><td>Les rodes són decoratives. Cal que dues persones el portin a coll.</td></tr><tr><td>Esbós del patge</td><td>La capa tapa les rodes i a l’esquena hi ha una portella.</td></tr></table></div><p>El sastre només ha brodat dos punys. Per a Lucia ha resseguit el contorn de la peça que indica el pal de la reina de F1. Per a Agostino, el contorn exterior de la carta sencera. Tots dos portaven la seva roba durant tot l’assaig.</p></details>"
        },
        {
          "id": "p3",
          "codi": "P3",
          "nom": "El que va veure el públic",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "imatges/p3.webp",
              "fitxer": "p3.webp",
              "proporcio": "3:2",
              "alt": "Acta amb el que va veure el públic",
              "peu": "P3 · El que va veure el públic",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Observació verificada.</p><p>Durant la tercera estrofa, el patge va recórrer sis passes. No es veia què hi havia sota la capa ni darrere la cortina.</p><p>Dos convidats van declarar «El fuster devia ser allà sota». Cap dels dos el va veure entrar ni sortir.</p></details>"
        },
        {
          "id": "p4",
          "codi": "P4",
          "nom": "La prova de l’assaig",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "imatges/p4.webp",
              "fitxer": "p4.webp",
              "proporcio": "3:2",
              "alt": "Acta de la prova de l’assaig",
              "peu": "P4 · La prova de l’assaig",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Observació verificada.</p><p>Un ajudant va deixar anar el fre a l’inici de la tercera estrofa.</p><p>La corda d’arrossegament era dins d’un cofre tancat des d’abans de començar.</p><p>Al final de l’assaig es va obrir la portella i s’hi va trobar el mecanisme del carro B.</p></details>"
        },
        {
          "id": "p5",
          "codi": "P5",
          "nom": "El registre de Martino",
          "tipus": "document",
          "paper": "registre",
          "imatges": [
            {
              "src": "imatges/p5.webp",
              "fitxer": "p5.webp",
              "proporcio": "3:2",
              "alt": "Pàgina del registre de Martino",
              "peu": "P5 · El registre de Martino",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Martino va donar en privat un amagatall fals diferent a cada sospitós per descobrir qui passava informació.</p><div class=\"graella caixa\"><table><tr><th scope=\"col\">Nom</th><th scope=\"col\">Què li va dir</th></tr><tr><td>Agostino</td><td>«Darrere la còpia del retaule familiar»</td></tr><tr><td>Lucia</td><td>«Sota el seient del duc»</td></tr><tr><td>Pietro</td><td>«Al bagul de la capa»</td></tr><tr><td>Isotta</td><td>«Entre els llibres del cor»</td></tr></table></div><p>No van intercanviar aquestes dades abans de la sortida del sobre.</p></details>"
        },
        {
          "id": "p6",
          "codi": "P6",
          "nom": "El sobre obert pels guardes",
          "tipus": "document",
          "paper": "carta",
          "imatges": [
            {
              "src": "imatges/p6.webp",
              "fitxer": "p6.webp",
              "proporcio": "3:2",
              "alt": "Carta sense firma",
              "peu": "P6 · El sobre obert pels guardes",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>«Cerqueu el quadern darrere la còpia on un sant posa la mà a l’espatlla del duc agenollat. Quan en tingueu la còpia, pagueu-me el que vam pactar.»</p><p>El missatge és anterior a l’assaig. Qui va passar la informació i qui va portar el sobre poden ser dues persones diferents.</p></details>"
        },
        {
          "id": "p7",
          "codi": "P7",
          "nom": "Dues declaracions verificades",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "imatges/p7.webp",
              "fitxer": "p7.webp",
              "proporcio": "3:2",
              "alt": "Dues declaracions",
              "peu": "P7 · Dues declaracions verificades",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>El cap de guàrdia va tenir Pietro i Isotta al davant, a la porta del castell, durant tota la tercera estrofa.</p><p>La cantant declara «Des de la primera nota fins als aplaudiments, algú em va aguantar la partitura a l’escenari. La partitura em tapava la cara de qui m’ajudava, però veia un cercle brodat al puny de la màniga».</p><p>El taller és a l’altra banda del pati.</p></details>"
        }
      ],
      "fitxa": [
        "La investigació",
        [
          [
            "El missatge",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p1\">P1</a>. Llegeix les lletres de cada grup de dreta a esquerra. El primer grup ja està fet.",
            "EGTAP LE → EL PATGE",
            "ATISSECEN ON → …",
            "ADROC PAC → …"
          ],
          [
            "El mecanisme",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a> i <a class=\"enllac-intern\" href=\"#proves/p4\">P4</a>. Quin carro hi havia sota la capa? La primera fila està feta.",
            [
              [
                "Carro",
                "Què necessita per moure’s?",
                "Podia ser el de l’assaig?"
              ],
              [
                "A",
                "Algú que estiri una corda",
                "No. La corda era en un cofre tancat (P4)"
              ],
              [
                "B",
                "…",
                "…"
              ],
              [
                "C",
                "…",
                "…"
              ]
            ],
            "Per tant, durant la tercera estrofa calia que hi hagués algú estirant? → …"
          ],
          [
            "Qui va passar la informació",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p5\">P5</a> i <a class=\"enllac-intern\" href=\"#proves/p6\">P6</a>. Mira el retaule a <a class=\"enllac-intern\" href=\"#arxiu/pala-pietro\">F2 i F3</a>.",
            "L’amagatall que diu el sobre és … Només el sabia …"
          ],
          [
            "On era cadascú",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p3\">P3</a> i <a class=\"enllac-intern\" href=\"#proves/p7\">P7</a>. Compara el puny amb la reina de <a class=\"enllac-intern\" href=\"#arxiu/carta-lucia\">F1</a>. La primera fila està feta.",
            [
              [
                "Nom",
                "On era?",
                "Qui ho confirma?"
              ],
              [
                "Pietro",
                "A la porta del castell",
                "El cap de guàrdia (P7)"
              ],
              [
                "Isotta",
                "…",
                "…"
              ],
              [
                "Lucia",
                "…",
                "…"
              ],
              [
                "Agostino",
                "…",
                "…"
              ]
            ],
            "Al taller hi podia ser …"
          ],
          [
            "La meva conclusió",
            "Torna a la taula del pas 2 i afegeix-hi el que ha canviat. Aquí escriu una sola frase.",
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
      "objectiu": "Comprovar les versions amb la baralla, el retaule i el castell dels Sforza.",
      "documents": [
        {
          "id": "carta-agostino",
          "nom": "Agostino Serra · F1 Una reina a la mà",
          "autor": "Atribuïda a Bonifacio Bembo",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f1-reina-ors.webp",
              "fitxer": "f1-reina-ors.webp",
              "proporcio": "87:173",
              "alt": "La reina d’ors de la baralla Visconti-Sforza",
              "peu": "La reina d’ors · Carta sencera",
              "llest": true
            },
            {
              "src": "imatges/f1-reina-ors-detall.webp",
              "fitxer": "f1-reina-ors-detall.webp",
              "proporcio": "4:3",
              "alt": "Detall de les mans de la reina",
              "peu": "La reina d’ors · Detall",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Agostino?</h2><p>«El meu puny seguia la forma de tota la carta.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/bembo\">Bonifacio Bembo →</a></p><h2>Què hi pots mirar?</h2><p>Ressegueix amb el dit la vora de la carta. Dibuixa’n la forma. Després ressegueix l’objecte que porta la reina i dibuixa’l al costat.</p><p>Compara els dos dibuixos amb <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a> i <a class=\"enllac-intern\" href=\"#proves/p7\">P7</a>. Per saber si va estirar la corda, mira <a class=\"enllac-intern\" href=\"#proves/p4\">P4</a>.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.themorgan.org/collection/tarot-cards/the-queen-of-coins\" target=\"_blank\" rel=\"noopener noreferrer\">Morgan Library & Museum | The Queen of Coins ↗</a><details><summary>Necessites ajuda?</summary><p>La fitxa és en anglès. <b>Queen</b> vol dir reina i <b>coins</b> vol dir monedes. En català, aquest pal s’anomena ors.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/agostino-serra\">Torna a la declaració d’Agostino →</a></p></div>"
        },
        {
          "id": "carta-lucia",
          "nom": "Lucia Verri · F1 Una reina a la mà",
          "autor": "Atribuïda a Bonifacio Bembo",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f1-reina-ors.webp",
              "fitxer": "f1-reina-ors.webp",
              "proporcio": "87:173",
              "alt": "La reina d’ors de la baralla Visconti-Sforza",
              "peu": "La reina d’ors · Carta sencera",
              "llest": true
            },
            {
              "src": "imatges/f1-reina-ors-detall.webp",
              "fitxer": "f1-reina-ors-detall.webp",
              "proporcio": "4:3",
              "alt": "Detall de les mans de la reina",
              "peu": "La reina d’ors · Detall",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Lucia?</h2><p>«El dibuix del meu puny surt d’una altra banda, de la reina de la baralla.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/beatrice\">Beatrice d’Este →</a><br><a class=\"enllac-intern\" href=\"#testimonis/bembo\">Bonifacio Bembo →</a></p><h2>Què hi pots mirar?</h2><p>Busca l’objecte que indica el pal. Compara aquesta reina amb una altra de la mateixa baralla. Què es manté i què canvia?</p><p>Una corona no diu quin pal és. Què ho diu? Dibuixa’n només el contorn.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.themorgan.org/collection/tarot-cards/the-queen-of-coins\" target=\"_blank\" rel=\"noopener noreferrer\">Morgan Library & Museum | The Queen of Coins ↗</a><a class=\"font-externa\" href=\"https://www.themorgan.org/collection/tarot-cards\" target=\"_blank\" rel=\"noopener noreferrer\">Morgan Library & Museum | Baralla Visconti-Sforza ↗</a><details><summary>Necessites ajuda?</summary><p><b>Cups</b> vol dir copes, <b>swords</b> vol dir espases, <b>staves</b> vol dir bastons i <b>coins</b> vol dir ors.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/lucia-verri\">Torna a la declaració de Lucia →</a></p></div>"
        },
        {
          "id": "pala-lucia",
          "nom": "Lucia Verri · F2 i F3 Una família agenollada",
          "autor": "Mestre de la Pala Sforzesca",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f2-pala.webp",
              "fitxer": "f2-pala.webp",
              "proporcio": "165:230",
              "alt": "Pala Sforzesca",
              "peu": "Pala Sforzesca · Vista general",
              "llest": true
            },
            {
              "src": "imatges/f2-pala-duquessa.webp",
              "fitxer": "f2-pala-duquessa.webp",
              "proporcio": "4:3",
              "alt": "Detall d’una dona agenollada",
              "peu": "Pala Sforzesca · Detall de la dreta",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Lucia?</h2><p>«Estudiava el pentinat de la duquessa.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/beatrice\">Beatrice d’Este →</a></p><h2>Què hi pots mirar?</h2><p>Busca la duquessa. Mira el pentinat, les perles i la tela del vestit.</p><p>El retaule confirma que el pentinat existeix. No diu on era Lucia durant l’assaig.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://pinacotecabrera.org/collezioni/collezione-on-line/madonna-in-trono-con-il-bambino-i-dottori-della-chiesa-e-la-famiglia-di-ludovico-il-moro-pala-sforzesca/\" target=\"_blank\" rel=\"noopener noreferrer\">Pinacoteca di Brera | Pala Sforzesca ↗</a><details><summary>Necessites ajuda?</summary><p>La fitxa és en italià. <b>Acconciatura</b> vol dir pentinat i <b>perle</b> vol dir perles.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/lucia-verri\">Torna a la declaració de Lucia →</a></p></div>"
        },
        {
          "id": "pala-pietro",
          "nom": "Pietro Nava · F2 i F3 Una lectura actual del poder",
          "autor": "Mestre de la Pala Sforzesca",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f2-pala.webp",
              "fitxer": "f2-pala.webp",
              "proporcio": "165:230",
              "alt": "Pala Sforzesca",
              "peu": "Pala Sforzesca · Vista general",
              "llest": true
            },
            {
              "src": "imatges/f2-pala-duc.webp",
              "fitxer": "f2-pala-duc.webp",
              "proporcio": "4:3",
              "alt": "Detall d’un home agenollat i un sant",
              "peu": "Pala Sforzesca · Detall de l’esquerra",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Pietro?</h2><p>«El duc volia que el patge arribés fins al tron.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/ludovico\">Ludovico Sforza, el Moro →</a></p><h2>Què hi pots mirar?</h2><p>Busca el duc agenollat. Quin sant té al darrere? On li posa la mà? Compara-ho amb <a class=\"enllac-intern\" href=\"#proves/p5\">P5</a> i <a class=\"enllac-intern\" href=\"#proves/p6\">P6</a>.</p><p>Busca a la fitxa «manifesto di propaganda politica». Tria un gest o un vestit que ho expliqui.</p><p>El retaule és del segle XV. El comentari del museu és d’avui.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://pinacotecabrera.org/collezioni/collezione-on-line/madonna-in-trono-con-il-bambino-i-dottori-della-chiesa-e-la-famiglia-di-ludovico-il-moro-pala-sforzesca/\" target=\"_blank\" rel=\"noopener noreferrer\">Pinacoteca di Brera | Pala Sforzesca i comentari ↗</a><details><summary>Necessites ajuda?</summary><p><b>Manifesto di propaganda politica</b> vol dir una imatge feta per convèncer la gent que algú té poder. <b>Sant’Ambrogio</b> és sant Ambròs, el patró de Milà.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/pietro-nava\">Torna a la declaració de Pietro →</a></p></div>"
        },
        {
          "id": "castell",
          "nom": "Isotta Bellini · F4 El castell i la ficció",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f4-castell.webp",
              "fitxer": "f4-castell.webp",
              "proporcio": "3:2",
              "alt": "Pati del castell dels Sforza, fotografia actual",
              "peu": "El castell dels Sforza · Fotografia actual",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Isotta?</h2><p>«A la porta, amb Pietro.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/ludovico\">Ludovico Sforza, el Moro →</a></p><h2>Què hi pots mirar?</h2><p>Busca els patis i les portes a la guia. Separa l’edifici real del taller i de la tarima inventats.</p><p>La guia no diu on era Isotta. Quina prova ho pot dir?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.milanocastello.it/documents/d/castello-sforzesco/guida-musei-per-bimbi-al-castello-pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Castell dels Sforza | Guia de visita ↗</a><details><summary>Necessites ajuda?</summary><p><b>Cortile</b> vol dir pati. <b>Torre</b> vol dir torre. <b>Piazza d’Armi</b> és el pati gran.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/isotta-bellini\">Torna a la declaració d’Isotta →</a></p></div>"
        }
      ],
      "fitxa": [
        "Comprovació de les quatre versions",
        [
          [
            "Comprovo les versions",
            "Obre les entrades de cada sospitós. Tria «És possible», «Es contradiu» o «No ho podem saber» i escriu per què. Hi ha una fila d’exemple.",
            [
              [
                "Sospitós",
                "Obra o font",
                "Què hem descobert?",
                "És possible la seva versió?"
              ],
              [
                "Agostino",
                "…",
                "…",
                "…"
              ],
              [
                "Lucia",
                "…",
                "…",
                "…"
              ],
              [
                "Pietro",
                "…",
                "…",
                "…"
              ],
              [
                "Isotta",
                "F4 · El castell dels Sforza",
                "El castell té patis i portes",
                "És possible. El lloc existeix, però la guia no diu on era ella"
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
            "<strong>Situeu la ciutat.</strong> Mostreu Milà en un mapa. Qui era el duc? Com feia servir les festes i l’art per mostrar poder?",
            "<strong>Ensenyeu el lloc.</strong> Mostreu el castell dels Sforza. Quins patis són reals? Què inventa el joc?",
            "<strong>Presenteu tres persones reals.</strong> Bonifacio Bembo, Ludovico Sforza i Beatrice d’Este. Digueu quins ja eren morts el 1498 i què els relaciona amb la cort de Milà.",
            "<strong>Obra A · La reina d’ors.</strong> Parla un membre de la parella. Ressegueix l’objecte que indica el pal. Compara’n la forma amb els brodats de l’assaig.",
            "<strong>Obra B · Pala Sforzesca.</strong> Parla l’altre membre. Marca la família i el gest de protecció. Quina imatge descriu el missatge de P6? Compareu el luxe de les dues obres.",
            "<strong>Font escrita · La fitxa de Brera.</strong> Llegiu «manifesto di propaganda politica» i expliqueu-ho. Què diu el museu i què veieu vosaltres?",
            "<strong>Comproveu una coartada.</strong> Què diu un sospitós? Contrasteu-ho amb una obra. Què podeu confirmar i què és una deducció?",
            "<strong>Defenseu l’acusació.</strong> Separeu dues coses. Qui va passar la informació abans de la festa? Qui podia ser al taller durant la tercera estrofa? Relacioneu mòbil, oportunitat i dues proves numerades. Descarteu una alternativa. Digueu en una frase quina prova us ha fet canviar o mantenir la primera hipòtesi.",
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
            "Primer treballa individualment. Revisa les taules i les proves.",
            "Acuso … perquè …",
            "Va tenir l’oportunitat de fer-ho quan …",
            "La prova P… demostra …",
            "La prova P… hi està relacionada perquè …",
            "He descartat … perquè …"
          ],
          [
            "Reviso la meva primera hipòtesi",
            "Rellegeix el pas 1, apartat 03, sense esborrar-lo.",
            "Al principi pensava que …",
            "Ara mantinc o canvio la meva explicació perquè la prova P… mostra que …"
          ],
          [
            "Preparo la meva intervenció",
            "Compareu les conclusions i repartiu-vos les dues obres.",
            "Jo explicaré …",
            "A la imatge assenyalaré …",
            "Això ens ajuda a entendre el cas perquè …"
          ]
        ],
        "Obriu el guió del judici i feu un sol Canva de 10 diapositives per parella. Incloeu les tres figures reals, les dues obres amb detalls marcats i una expressió de la fitxa de Brera. Cadascú explica una obra. Assageu 4 minuts i lliureu el Canva a Classroom."
      ]
    }
  ],
  "credits": [
    "Portades, escenes i retrats recreats amb IA. Els marcadors són moderns. Les proves P1–P7 són fictícies.",
    "<a href=\"https://ica.themorgan.org/icaimages/6/m630.021.jpg\">La reina d’ors de la baralla Visconti-Sforza</a> · ica.themorgan.org · Reproducció o detall.",
    "<a href=\"https://pinacotecabrera.org/wp-content/uploads/2024/11/Maestro-Pala-Sforzesca-scaled.jpg\">Pala Sforzesca</a> · pinacotecabrera.org · Reproducció o detall.",
    "<a href=\"https://commons.wikimedia.org/wiki/File:The_Duke%27s_Courtyard%2C_Castello_Sforzesco%2C_Milan.jpg\">Pati del castell dels Sforza, fotografia actual</a> · commons.wikimedia.org · Reproducció o detall."
  ]
}

// Activa les imatges que ja s'han desat
CAS.carpetes.forEach(c => c.documents.forEach(d => [...(d.imatges || []), ...(d.retrat ? [d.retrat] : [])].forEach(m => { if (IMATGES_LLESTES.includes(m.fitxer)) m.llest = true })))

