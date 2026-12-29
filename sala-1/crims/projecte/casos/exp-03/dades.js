/* EXPEDIENT 03 — EL SECRET DE VENUS
   Imatges pendents: deseu el fitxer a exp-03/imatges/ amb el nom previst i afegiu-ne el nom a IMATGES_LLESTES.
   Mentre no hi és, la web en reserva l'espai buit i no el carrega.
   ATENCIÓ: aquest fitxer és públic. */
const IMATGES_LLESTES = []

const CAS = {
  "num": "03",
  "titol": "El secret de Venus",
  "ciutat": "Castello, als afores de Florència",
  "estat": "Cas obert",
  "foto": {
    "src": "../../imatges/indici-03.webp",
    "alt": "Expedient 03. El secret de Venus.",
    "nota": "Botticelli",
    "llest": true
  },
  "fitxa": [
    [
      "Ciutat",
      "Castello, als afores de Florència"
    ],
    [
      "Data del descobriment",
      "18 de maig de 1490"
    ],
    [
      "Víctima",
      "Jacopo Vieri"
    ],
    [
      "Edat",
      "32 anys"
    ],
    [
      "Professió",
      "Poeta. Escrivia versos i cartes per encàrrec"
    ],
    [
      "Lloc del crim",
      "Gabinet de la vil·la de Castello"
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
          "text": "<div class=\"acta\"><p>Castello · 18 de maig de 1490</p><h2>Què ha passat?</h2><p>A la vil·la se celebrava una festa de màscares. La cantant ha tornat a la sala amb les mans tacades de sang. «Han matat el poeta. I algú acaba de sortir a saludar el públic.» Jacopo ha mort d’un cop de daga. Una daga és un ganivet curt.</p><h2>Què va veure la cantant?</h2><p>Una sola persona emmascarada va atacar Jacopo. La cantant va córrer darrere seu i no la va perdre de vista fins que es va aturar en una de les quatre marques de l’escenari. Els altres tres intèrprets ja ocupaven les altres marques.</p><h2>Quina norma tenia la festa?</h2><p>Fins a mitjanit ningú no podia dir el seu nom. Els quatre protagonistes havien de parlar com els déus antics.</p><h2>Què donem per segur?</h2><p>Només quatre persones intervenien en l’escena. Cadascuna va fer el paper que tenia assignat i va acabar a la posició correcta. El segon quadre ja s’havia assajat amb els mateixos intèrprets.</p><span>Investigació oberta</span></div>"
        },
        {
          "id": "victima",
          "nom": "Fitxa de la víctima",
          "tipus": "fitxa",
          "titol": "Jacopo Vieri",
          "retrat": {
            "src": "imatges/victima.webp",
            "fitxer": "victima.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Jacopo Vieri",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Jacopo Vieri"
            ],
            [
              "Edat",
              "32 anys"
            ],
            [
              "Professió",
              "Poeta. Escrivia versos i cartes per encàrrec"
            ],
            [
              "Ciutat",
              "Castello, als afores de Florència"
            ]
          ],
          "text": [
            "Jacopo cobrava per escriure versos de noces, discursos i cartes d’amor. Hi havia gent que preferia confiar-li els secrets a ell. Es quedava una còpia de cada encàrrec.",
            "Aquella nit havia promès llegir en públic una carta autèntica. El nuvi que pagava la festa no l’havia escrit ni l’havia de rebre."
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
              "alt": "Gabinet amb tres marcadors. 1 a terra, 2 a la taula i 3 al passadís.",
              "peu": "Recreació del joc. Els números grocs són per observar la foto.",
              "llest": false
            }
          ],
          "text": [
            "Del gabinet on escrivia Jacopo surt un passadís que es bifurca. A l’esquerra hi ha el menjador. A la dreta, l’accés a l’escenari.",
            "El públic mira l’escenari de cara. A terra hi ha quatre marques. Van de l’1 al 4, d’esquerra a dreta, tal com les veu el públic.",
            "La festa, el gabinet i la companyia són inventats. La vil·la de Castello és real."
          ]
        },
        {
          "id": "elements",
          "nom": "Anotacions de l’inspector",
          "tipus": "document",
          "paper": "inspector",
          "portada": "elements",
          "text": "<p class=\"dia\">Castello, 18 de maig de 1490</p><p>A la festa ningú no podia dir el seu nom. Tothom em parla de déus i de màscares.</p><p>Jacopo guardava còpies de les cartes. N’he trobat una capsa plena.</p><p>Aquesta nit en volia llegir una en públic. He preguntat al nuvi i no en sap res.</p><p class=\"marge\"><s>La carta era del nuvi.</s><br>Rectifico. El nuvi pagava la festa. Ni l’havia escrit ni l’havia de rebre.</p>"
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
                "1 · Terra",
                "…",
                "…"
              ],
              [
                "2 · Taula",
                "…",
                "…"
              ],
              [
                "3 · Passadís",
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
          "id": "livia-altoviti",
          "nom": "Livia Altoviti",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-a.webp",
            "fitxer": "sospitos-a.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Livia Altoviti",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Livia Altoviti"
            ],
            [
              "Edat",
              "21 anys"
            ],
            [
              "Relació amb la víctima",
              "La promesa. Li havia encarregat una carta"
            ],
            [
              "Possible mòbil",
              "El contingut de la carta"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">No diu on era. Diu què feia a l’escena</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Qui va triar el teu futur marit?",
              "resposta": [
                "El meu pare i el seu soci. Jo vaig poder triar el color de les cintes. Tot un detall."
              ]
            },
            {
              "pregunta": "Coneixies Jacopo?",
              "resposta": [
                "Li havia encarregat una carta de comiat. Jo li vaig dictar dues línies. Ell en va escriure vint. Només jo sé quines eren certes."
              ]
            },
            {
              "pregunta": "Què feies a l’escena?",
              "resposta": [
                "Duia la faldilla plena de flors. Les havia d’anar escampant sense que em caiguessin totes de cop."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Busqueu qui escampa flors al jardí. Pregunteu a Sandro Botticelli, que el va pintar."
              ]
            }
          ]
        },
        {
          "id": "giulio-spini",
          "nom": "Giulio Spini",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-b.webp",
            "fitxer": "sospitos-b.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Giulio Spini",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Giulio Spini"
            ],
            [
              "Edat",
              "29 anys"
            ],
            [
              "Relació amb la víctima",
              "Cosí del nuvi"
            ],
            [
              "Possible mòbil",
              "Uns versos que se’n reien"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">No diu on era. Diu què feia a l’escena</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "T’havies barallat amb el poeta?",
              "resposta": [
                "Va escriure uns versos sobre la meva manera de ballar. Fa tres mesos que els canten a la taverna."
              ]
            },
            {
              "pregunta": "Què anaves a fer amb la carta?",
              "resposta": [
                "Res. Bé, havia pagat per escoltar-la abans que els altres. Volia saber si el meu cosí faria el ridícul."
              ]
            },
            {
              "pregunta": "Per què alçaves el braç?",
              "resposta": [
                "Havia d’arribar fins a un núvol pintat. El bastó pesava molt més del que sembla."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Busqueu el bastó i els núvols a la pintura de Botticelli. I si voleu entendre la carta, pregunteu a un poeta de debò, Angelo Poliziano."
              ]
            }
          ]
        },
        {
          "id": "viola-ridolfi",
          "nom": "Viola Ridolfi",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-c.webp",
            "fitxer": "sospitos-c.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Viola Ridolfi",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Viola Ridolfi"
            ],
            [
              "Edat",
              "35 anys"
            ],
            [
              "Relació amb la víctima",
              "Directora de la festa"
            ],
            [
              "Possible mòbil",
              "Els diners que perdria si no hi havia noces"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">No diu on era. Diu que no va sentir el crit</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Què passava si es desfeien les noces?",
              "resposta": [
                "Perdia la meitat del que m’havien de pagar. I el poeta hauria cobrat igual. Li vaig dir que, si obria la boca, el faria callar."
              ]
            },
            {
              "pregunta": "Què volies dir?",
              "resposta": [
                "Vaig pagar als músics perquè toquessin quan ell comencés a llegir. Per això no vaig sentir el crit."
              ]
            },
            {
              "pregunta": "Com anaves vestida?",
              "resposta": [
                "Al primer quadre duia un vestit llarg. Per al segon em van preparar una petxina de fusta. Em va costar mitja tarda aprendre a baixar-ne sense caure."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Compareu el meu vestit i la petxina amb les pintures de Botticelli. I si voleu saber de qui és la vil·la, pregunteu a Lorenzo di Pierfrancesco de’ Medici."
              ]
            }
          ]
        },
        {
          "id": "dario-lanzi",
          "nom": "Dario Lanzi",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-d.webp",
            "fitxer": "sospitos-d.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Dario Lanzi",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Dario Lanzi"
            ],
            [
              "Edat",
              "24 anys"
            ],
            [
              "Relació amb la víctima",
              "Fill del tintorer. Portava teles a casa de Livia"
            ],
            [
              "Possible mòbil",
              "La seva relació amb Livia"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Al menjador. Diu que no va entrar al gabinet</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Com coneixies Livia?",
              "resposta": [
                "Duia les teles a casa seva. No cal inventar-se una història d’amor cada vegada que un noi travessa una porta."
              ]
            },
            {
              "pregunta": "Per què tenies pressa?",
              "resposta": [
                "Havia de tornar al meu lloc abans de l’última nota. Em vaig entretenir al menjador. No he entrat al gabinet."
              ]
            },
            {
              "pregunta": "Quin era el teu paper?",
              "resposta": [
                "Al segon quadre havia d’inflar les galtes. Si ho feia bé, la gent havia d’entendre com es movia la petxina sense rems."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Mireu qui bufa al segon quadre. Botticelli el va pintar i Poliziano en va escriure uns versos."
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
                "Livia",
                "…",
                "…",
                "…"
              ],
              [
                "Giulio",
                "…",
                "…",
                "…"
              ],
              [
                "Viola",
                "…",
                "…",
                "…"
              ],
              [
                "Dario",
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
          "id": "botticelli",
          "nom": "Sandro Botticelli",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-1.webp",
            "fitxer": "testimoni-1.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Sandro Botticelli",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Sandro Botticelli"
            ],
            [
              "Ens hi envia…",
              "Livia Altoviti <span class=\"cita\">«Busqueu qui escampa flors al jardí.»</span><br>Giulio Spini <span class=\"cita\">«Busqueu el bastó i els núvols a la pintura de Botticelli.»</span><br>Viola Ridolfi <span class=\"cita\">«Compareu el meu vestit i la petxina amb les pintures de Botticelli.»</span><br>Dario Lanzi <span class=\"cita\">«Mireu qui bufa al segon quadre.»</span>"
            ],
            [
              "Volem comprovar…",
              "Quin personatge fa cadascú i a quin lloc del quadre és"
            ]
          ],
          "text": [
            "És pintor i treballa a Florència. Va pintar La primavera i El naixement de Venus. Coneix cada figura. No sap qui hi havia sota les màscares de la festa."
          ],
          "interrogatori": [
            {
              "pregunta": "Com es reconeix un déu en una pintura?",
              "resposta": [
                "Per l’atribut. És un objecte o un gest que l’acompanya sempre. Un porta un bastó amb serps, un altre bufa i una altra escampa flors."
              ]
            },
            {
              "pregunta": "Per què Venus surt vestida en una obra i nua en l’altra?",
              "resposta": [
                "Són dos moments diferents. Al jardí és al mig, vestida, i té un nen amb un arc damunt del cap. Al mar acaba de néixer i arriba dreta sobre una petxina."
              ]
            },
            {
              "pregunta": "Què passa als extrems del jardí?",
              "resposta": [
                "Hi ha dos personatges relacionats amb l’aire. Un toca un núvol. L’altre entra entre els arbres. Mireu-los les mans i la boca, i apunteu a quin costat és cadascun."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/jardi-livia\">Obre F2 i busca les figures del jardí →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/mar-dario\">Obre F3 i busca qui bufa →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/livia-altoviti\">Torna a la declaració de Livia →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/giulio-spini\">Torna a la declaració de Giulio →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/viola-ridolfi\">Torna a la declaració de Viola →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/dario-lanzi\">Torna a la declaració de Dario →</a>"
          ]
        },
        {
          "id": "poliziano",
          "nom": "Angelo Poliziano",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-2.webp",
            "fitxer": "testimoni-2.webp",
            "proporcio": "4:5",
            "alt": "Retrat d’Angelo Poliziano",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Angelo Poliziano"
            ],
            [
              "Ens hi envia…",
              "Giulio Spini <span class=\"cita\">«pregunteu a un poeta de debò, Angelo Poliziano.»</span><br>Dario Lanzi <span class=\"cita\">«Botticelli el va pintar i Poliziano en va escriure uns versos.»</span>"
            ],
            [
              "Volem comprovar…",
              "Què expliquen els textos antics sobre Flora, Cloris i el vent"
            ]
          ],
          "text": [
            "És poeta i humanista. Els humanistes estudiaven els textos de Grècia i Roma. Treballava per a la família de Lorenzo el Magnífic. Coneix les històries dels déus. No va llegir la carta de Jacopo."
          ],
          "interrogatori": [
            {
              "pregunta": "Com pot un poeta ajudar a entendre un quadre?",
              "resposta": [
                "Als meus versos una dona arriba a la costa sense vaixell. L’empeny el vent, que en italià en dic «zefiri». Busqueu la paraula «nicchio» i sabreu què li fa de barca."
              ]
            },
            {
              "pregunta": "Una persona pot tenir dos noms?",
              "resposta": [
                "En els mites, sí. Ovidi, un poeta romà, explica que una nimfa va canviar de nom quan es va casar amb el vent. Una nimfa és un esperit de la natura."
              ]
            },
            {
              "pregunta": "El pintor et va copiar?",
              "resposta": [
                "No ho podem assegurar. Que dos artistes expliquin la mateixa història no demostra qui va mirar primer l’obra de l’altre."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/versos\">Obre F4 i llegeix els versos →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/giulio-spini\">Torna a la declaració de Giulio →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/dario-lanzi\">Torna a la declaració de Dario →</a>"
          ]
        },
        {
          "id": "lorenzo",
          "nom": "Lorenzo di Pierfrancesco de’ Medici",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-3.webp",
            "fitxer": "testimoni-3.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Lorenzo di Pierfrancesco de’ Medici",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Lorenzo di Pierfrancesco de’ Medici"
            ],
            [
              "Ens hi envia…",
              "Viola Ridolfi <span class=\"cita\">«si voleu saber de qui és la vil·la, pregunteu a Lorenzo di Pierfrancesco de’ Medici.»</span>"
            ],
            [
              "Volem comprovar…",
              "De qui era la vil·la i què sabem dels quadres el 1490"
            ]
          ],
          "text": [
            "És un Medici, però no és Lorenzo el Magnífic. Són cosins. Va comprar la vil·la de Castello amb el seu germà. Coneix la casa. La festa d’aquest cas és inventada i ell no la va organitzar."
          ],
          "interrogatori": [
            {
              "pregunta": "Ets Lorenzo el Magnífic?",
              "resposta": [
                "No. Tenim el mateix nom de pila i som de la mateixa família. El meu pare es deia Pierfrancesco i el meu germà, Giovanni."
              ]
            },
            {
              "pregunta": "La vil·la era com la veiem avui?",
              "resposta": [
                "No. El 1490 era una casa més senzilla. Els jardins famosos es van començar l’any 1538, quan jo ja era mort."
              ]
            },
            {
              "pregunta": "Els quadres de Botticelli eren a Castello?",
              "resposta": [
                "El 1550 sí que hi eren. Ho va escriure Giorgio Vasari. Al final del segle XV, La primavera era en una casa de la família a Florència. Per al 1490 cal dir «no ho sabem»."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/villa\">Obre F1 i busca els dos germans →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/viola-ridolfi\">Torna a la declaració de Viola →</a>"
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
      "objectiu": "Relacionar els papers de la festa, la carta i les posicions a l’escenari.",
      "documents": [
        {
          "id": "p1",
          "codi": "P1",
          "nom": "El programa de la festa",
          "tipus": "document",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/p1.webp",
              "fitxer": "p1.webp",
              "proporcio": "3:2",
              "alt": "Programa de la festa",
              "peu": "P1 · El programa de la festa",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Primera escena, el jardí. Quatre figures reprodueixen d’esquerra a dreta l’ordre amb què apareixen a La primavera. Suprimim els altres personatges i mantenim l’ordre dels quatre escollits. La posició 1 és la de més a l’esquerra per al públic.</p><p>Segona escena, el mar. Dues persones repeteixen personatge. Una arriba damunt les aigües i l’altra l’empeny amb l’alè.</p><p>Els actors només van arribar a representar el jardí.</p></details>"
        },
        {
          "id": "p2",
          "codi": "P2",
          "nom": "Quatre tires de paper dins una capsa",
          "tipus": "document",
          "paper": "esborrany",
          "imatges": [
            {
              "src": "imatges/p2.webp",
              "fitxer": "p2.webp",
              "proporcio": "3:2",
              "alt": "Cinc tires de paper",
              "peu": "P2 · Quatre tires de paper dins una capsa",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>«Mercuri. Aparta els núvols.»</p><p>«Flora. Escampa les flors del vestit.»</p><p>«Venus. Presideix el jardí.»</p><p>«Zèfir. Entra entre els arbres.»</p><p>Hi ha una cinquena tira ratllada. «Cloris. De la boca et surten flors.» Al revers hi posa «Aquest paper queda fora de la representació».</p></details>"
        },
        {
          "id": "p3",
          "codi": "P3",
          "nom": "El plec de la carta",
          "tipus": "document",
          "paper": "carta",
          "imatges": [
            {
              "src": "imatges/p3.webp",
              "fitxer": "p3.webp",
              "proporcio": "3:2",
              "alt": "Carta plegada",
              "peu": "P3 · El plec de la carta",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>A l’exterior hi ha escrit «Per a qui al mar porta la deessa a la costa i al jardí s’acosta a la nimfa. Que no l’obri el qui aparta els núvols».</p><p>A l’interior, una altra mà ha afegit «Per lliurar després de la festa».</p></details>"
        },
        {
          "id": "p4",
          "codi": "P4",
          "nom": "El fragment que el poeta volia llegir",
          "tipus": "document",
          "paper": "carta",
          "imatges": [
            {
              "src": "imatges/p4.webp",
              "fitxer": "p4.webp",
              "proporcio": "3:2",
              "alt": "Fragment de carta",
              "peu": "P4 · El fragment que el poeta volia llegir",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>«Quan em preguntin si vull casar-me, tothom esperarà un sí. Tu ja saps que ens vam prometre fugir. Aquesta nit no vindré. Crema les cartes i oblida’m. Signat, la que abans es deia Cloris.»</p></details>"
        },
        {
          "id": "p5",
          "codi": "P5",
          "nom": "El rebut dels músics",
          "tipus": "document",
          "paper": "registre",
          "imatges": [
            {
              "src": "imatges/p5.webp",
              "fitxer": "p5.webp",
              "proporcio": "3:2",
              "alt": "Rebut amb una nota a sota",
              "peu": "P5 · El rebut dels músics",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Viola va pagar una peça extraordinària.</p><p>A sota, un músic va apuntar «El cosí del nuvi ens ha ofert el doble si ens quedem callats».</p><p>El director confirma que finalment van tocar.</p></details>"
        },
        {
          "id": "p6",
          "codi": "P6",
          "nom": "La declaració de la cantant",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "imatges/p6.webp",
              "fitxer": "p6.webp",
              "proporcio": "3:2",
              "alt": "Declaració de la cantant",
              "peu": "P6 · La declaració de la cantant",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>«Des del públic, la persona que acabava de sortir del gabinet va ocupar l’última marca de la dreta. Recordo un detall més. No tenia ningú a la seva dreta i, al seu costat, l’altra persona escampava flors.»</p></details>"
        },
        {
          "id": "p7",
          "codi": "P7",
          "nom": "La nota interceptada",
          "tipus": "document",
          "paper": "esborrany",
          "imatges": [
            {
              "src": "imatges/p7.webp",
              "fitxer": "p7.webp",
              "proporcio": "3:2",
              "alt": "Nota sense firma",
              "peu": "P7 · La nota interceptada",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>El missatger va portar al poeta un avís abans de començar la música.</p><p>«M’han ensenyat la còpia. Si la llegeixes, sabran que havíem de fugir i perdré la feina al taller del meu pare.»</p><p>No té signatura.</p></details>"
        }
      ],
      "fitxa": [
        "Tres investigacions",
        [
          [
            "Els papers de la festa",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p1\">P1</a> i <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a>. Mira La primavera a <a class=\"enllac-intern\" href=\"#arxiu/jardi-livia\">F2</a>. Separa el personatge i la persona que duu la màscara. En quin ordre surten d’esquerra a dreta?",
            [
              [
                "Figura",
                "Objecte o gest",
                "Lloc al quadre",
                "Màscara possible"
              ],
              [
                "Mercuri",
                "…",
                "…",
                "…"
              ],
              [
                "Venus",
                "…",
                "…",
                "…"
              ],
              [
                "Flora",
                "…",
                "…",
                "…"
              ],
              [
                "Zèfir",
                "…",
                "…",
                "…"
              ]
            ]
          ],
          [
            "El text i el plec",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p3\">P3</a> i <a class=\"enllac-intern\" href=\"#proves/p4\">P4</a> quan tinguis la taula feta. Consulta <a class=\"enllac-intern\" href=\"#arxiu/versos\">F4</a>. Qui escrivia a qui?",
            "La carta la signa … Ho sé perquè …",
            "L’havia de rebre … perquè el plec diu …"
          ],
          [
            "Qui va tenir temps de sortir",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p5\">P5</a>, <a class=\"enllac-intern\" href=\"#proves/p6\">P6</a> i <a class=\"enllac-intern\" href=\"#proves/p7\">P7</a>. Dibuixa les quatre marques. Qui va arribar últim a l’escenari?",
            "A l’última marca de la dreta hi havia …",
            "P7 fa pensar en … però no ho prova del tot perquè …"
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
      "objectiu": "Comprovar les versions amb les pintures de Botticelli, la vil·la i els versos.",
      "documents": [
        {
          "id": "jardi-livia",
          "nom": "Livia Altoviti · F2 El jardí",
          "autor": "Sandro Botticelli",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f2-primavera.webp",
              "fitxer": "f2-primavera.webp",
              "proporcio": "319:207",
              "alt": "La primavera, de Botticelli",
              "peu": "La primavera · Vista general",
              "llest": false
            },
            {
              "src": "imatges/f2-primavera-detall.webp",
              "fitxer": "f2-primavera-detall.webp",
              "proporcio": "4:3",
              "alt": "Detall de La primavera",
              "peu": "La primavera · Detall",
              "llest": false
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Livia?</h2><p>«Duia la faldilla plena de flors.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/botticelli\">Sandro Botticelli →</a></p><h2>Què hi pots mirar?</h2><p>Obre la pintura sencera. Busca les quatre figures de <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a>. No miris les altres. Qui queda a cada extrem?</p><p>Hi ha dues dones amb flors. A una li surten de la boca. L’altra les escampa des del vestit. Són dos noms de la mateixa història.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.uffizi.it/opere/botticelli-primavera\" target=\"_blank\" rel=\"noopener noreferrer\">Galeries dels Uffizi | La primavera de Botticelli ↗</a><details><summary>Necessites ajuda?</summary><p>La fitxa és en italià. <b>Mercurio</b> és Mercuri, <b>Zefiro</b> és Zèfir i <b>nuvole</b> vol dir núvols. Un atribut és l’objecte o el gest que identifica un personatge.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/livia-altoviti\">Torna a la declaració de Livia →</a></p></div>"
        },
        {
          "id": "jardi-giulio",
          "nom": "Giulio Spini · F2 El jardí",
          "autor": "Sandro Botticelli",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f2-primavera.webp",
              "fitxer": "f2-primavera.webp",
              "proporcio": "319:207",
              "alt": "La primavera, de Botticelli",
              "peu": "La primavera · Vista general",
              "llest": false
            },
            {
              "src": "imatges/f2-primavera-detall.webp",
              "fitxer": "f2-primavera-detall.webp",
              "proporcio": "4:3",
              "alt": "Detall de La primavera",
              "peu": "La primavera · Detall",
              "llest": false
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Giulio?</h2><p>«Havia d’arribar fins a un núvol pintat. El bastó pesava molt més del que sembla.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/botticelli\">Sandro Botticelli →</a><br><a class=\"enllac-intern\" href=\"#testimonis/poliziano\">Angelo Poliziano →</a></p><h2>Què hi pots mirar?</h2><p>Busca qui aixeca un bastó cap als núvols. Apunta a quin costat de la pintura és. Després torna a llegir el plec de <a class=\"enllac-intern\" href=\"#proves/p3\">P3</a>. Parla d’ell?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.uffizi.it/opere/botticelli-primavera\" target=\"_blank\" rel=\"noopener noreferrer\">Galeries dels Uffizi | La primavera de Botticelli ↗</a><details><summary>Necessites ajuda?</summary><p><b>Caduceo</b> és el bastó amb dues serps. <b>Estrema sinistra</b> vol dir a l’extrem esquerre.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/giulio-spini\">Torna a la declaració de Giulio →</a></p></div>"
        },
        {
          "id": "villa",
          "nom": "Viola Ridolfi · F1 Una festa als afores de Florència",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f1-villa.webp",
              "fitxer": "f1-villa.webp",
              "proporcio": "3:2",
              "alt": "Vil·la de Castello, fotografia actual",
              "peu": "La vil·la de Castello · Fotografia actual",
              "llest": false
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Viola?</h2><p>«Al primer quadre duia un vestit llarg.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/lorenzo\">Lorenzo di Pierfrancesco de’ Medici →</a></p><h2>Què hi pots mirar?</h2><p>Busca el cognom dels antics propietaris i el nom dels dos germans que van comprar la vil·la. Separa la casa del segle XV de les reformes i dels jardins posteriors.</p><p>Aquesta font només aporta context. La festa és inventada. No sabem si els dos quadres eren a la vil·la el 1490.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://villegiardinimedicei.it/wp-content/uploads/2024/09/ALLEGATI-Ville-Medicee.pdf#page=12\" target=\"_blank\" rel=\"noopener noreferrer\">Vil·les i jardins dels Medici | Fitxa de Castello, p. 12 del PDF ↗</a><details><summary>Necessites ajuda?</summary><p><b>Acquistata</b> vol dir comprada. <b>Fratelli</b> vol dir germans. <b>Giardino</b> vol dir jardí.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/viola-ridolfi\">Torna a la declaració de Viola →</a></p></div>"
        },
        {
          "id": "mar-viola",
          "nom": "Viola Ridolfi · F3 El mar",
          "autor": "Sandro Botticelli",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f3-naixement.webp",
              "fitxer": "f3-naixement.webp",
              "proporcio": "557:345",
              "alt": "El naixement de Venus, de Botticelli",
              "peu": "El naixement de Venus · Vista general",
              "llest": false
            },
            {
              "src": "imatges/f3-naixement-detall.webp",
              "fitxer": "f3-naixement-detall.webp",
              "proporcio": "4:3",
              "alt": "Detall d’El naixement de Venus",
              "peu": "El naixement de Venus · Detall",
              "llest": false
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Viola?</h2><p>«Per al segon em van preparar una petxina de fusta.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/botticelli\">Sandro Botticelli →</a></p><h2>Què hi pots mirar?</h2><p>Busca qui arriba damunt la petxina. Compara-la amb la figura central del jardí. Quin detall evita confondre les dues pintures?</p><p>La fitxa del museu dona més d’un nom possible per a la dona que ofereix el mantell. Apunta’ls.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.uffizi.it/opere/nascita-di-venere\" target=\"_blank\" rel=\"noopener noreferrer\">Galeries dels Uffizi | El naixement de Venus ↗</a><a class=\"font-externa\" href=\"https://www.uffizi.it/opere/botticelli-primavera\" target=\"_blank\" rel=\"noopener noreferrer\">Galeries dels Uffizi | La primavera de Botticelli ↗</a><details><summary>Necessites ajuda?</summary><p><b>Conchiglia</b> vol dir petxina. <b>Mantello</b> vol dir mantell. <b>Forse</b> vol dir potser.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/viola-ridolfi\">Torna a la declaració de Viola →</a></p></div>"
        },
        {
          "id": "mar-dario",
          "nom": "Dario Lanzi · F3 El mar",
          "autor": "Sandro Botticelli",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f3-naixement.webp",
              "fitxer": "f3-naixement.webp",
              "proporcio": "557:345",
              "alt": "El naixement de Venus, de Botticelli",
              "peu": "El naixement de Venus · Vista general",
              "llest": false
            },
            {
              "src": "imatges/f3-naixement-detall.webp",
              "fitxer": "f3-naixement-detall.webp",
              "proporcio": "4:3",
              "alt": "Detall d’El naixement de Venus",
              "peu": "El naixement de Venus · Detall",
              "llest": false
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Dario?</h2><p>«Al segon quadre havia d’inflar les galtes.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/botticelli\">Sandro Botticelli →</a><br><a class=\"enllac-intern\" href=\"#testimonis/poliziano\">Angelo Poliziano →</a></p><h2>Què hi pots mirar?</h2><p>Busca qui bufa i mira cap a on empeny la petxina. Aquest personatge també surt al jardí. Ha canviat de costat?</p><p>Els versos i la pintura ajuden a saber quin paper feia. No diuen a quina hora era a cada lloc. Per a això, mira <a class=\"enllac-intern\" href=\"#proves/p6\">P6</a>.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.uffizi.it/opere/nascita-di-venere\" target=\"_blank\" rel=\"noopener noreferrer\">Galeries dels Uffizi | El naixement de Venus ↗</a><details><summary>Necessites ajuda?</summary><p><b>Venti</b> vol dir vents. <b>Soffio</b> vol dir buf.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/dario-lanzi\">Torna a la declaració de Dario →</a></p></div>"
        },
        {
          "id": "versos",
          "nom": "Giulio Spini · F4 Un nom antic i uns versos del Renaixement",
          "tipus": "document",
          "paper": "antic",
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Giulio?</h2><p>«havia pagat per escoltar-la abans que els altres.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/poliziano\">Angelo Poliziano →</a></p><h2>Què hi pots mirar?</h2><p><b>Ovidi, Fastos, llibre V, vers 195.</b> Ovidi era un poeta de l’antiga Roma.</p><p><em lang=\"la\">«Chloris eram, quae Flora vocor»</em><br>«Jo era Cloris, ara em dic Flora.»</p><p><b>Angelo Poliziano, Stanze per la giostra, llibre I.</b></p><p><em lang=\"it\">«Da zefiri lascivi spinta a proda / Gir sovra un nicchio»</em><br>«Empesa cap a la riba per zèfirs enjogassats, avança damunt una petxina.»</p><p>Compara el primer text amb la firma de <a class=\"enllac-intern\" href=\"#proves/p4\">P4</a> i el segon amb el plec de <a class=\"enllac-intern\" href=\"#proves/p3\">P3</a>.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://texts.alpheios.net/text/urn%3Acts%3AlatinLit%3Aphi0959.phi007.perseus-lat2/passage/5.181-5.210\" target=\"_blank\" rel=\"noopener noreferrer\">Text llatí | Ovidi, Fastos, V, 181–210 ↗</a><a class=\"font-externa\" href=\"https://it.wikisource.org/wiki/Stanze_de_messer_Angelo_Politiano_cominciate_per_la_giostra_del_magnifico_Giuliano_di_Pietro_de_Medici/Libro_I\" target=\"_blank\" rel=\"noopener noreferrer\">Text italià | Poliziano, Stanze, llibre I. Cerqueu «nicchio» ↗</a><details><summary>Necessites ajuda?</summary><p><b>Nicchio</b> vol dir petxina. <b>Proda</b> vol dir riba. Les traduccions al català són de treball.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/giulio-spini\">Torna a la declaració de Giulio →</a></p></div>"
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
                "Livia",
                "…",
                "…",
                "…"
              ],
              [
                "Giulio",
                "…",
                "…",
                "…"
              ],
              [
                "Viola",
                "…",
                "…",
                "…"
              ],
              [
                "Dario",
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
            "<strong>Situeu la ciutat.</strong> Mostreu Florència i Castello en un mapa. Quina família tenia el poder? Com feia servir l’art per mostrar-lo?",
            "<strong>Ensenyeu el lloc.</strong> Mostreu la vil·la de Castello. Què existia el 1490, què es va fer després i què inventa el joc?",
            "<strong>Presenteu tres persones reals.</strong> Botticelli, Poliziano i Lorenzo di Pierfrancesco de’ Medici. Expliqueu què feia cadascun i un vincle entre ells.",
            "<strong>Obra A · La primavera.</strong> Parla un membre de la parella. Marca els atributs de quatre figures. Reconstrueix l’ordre de la festa.",
            "<strong>Obra B · El naixement de Venus.</strong> Parla l’altre membre. Compara com surt Venus a les dues pintures. Quin detall evita confondre-les?",
            "<strong>Font escrita · Un vers.</strong> Trieu un vers de Poliziano o d’Ovidi. Relacioneu-lo amb un detall pintat. Què demostra? Què no ens diu?",
            "<strong>Comproveu una coartada.</strong> Què diu un sospitós? Contrasteu-ho amb una pintura. Què podeu confirmar i què és una deducció?",
            "<strong>Defenseu l’acusació.</strong> Mostreu la fila de quatre amb un detall per intèrpret. Qui escrivia a qui? Qui va sortir del gabinet? Relacioneu mòbil, oportunitat i dues proves numerades. Descarteu una alternativa. Digueu en una frase quina prova us ha fet canviar o mantenir la primera hipòtesi.",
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
        "Obriu el guió del judici i feu un sol Canva de 10 diapositives per parella. Incloeu les tres figures reals, les dues obres amb detalls marcats i un vers de Poliziano o d’Ovidi. Cadascú explica una obra. Assageu 4 minuts i lliureu el Canva a Classroom."
      ]
    }
  ],
  "credits": [
    "Portades del joc recreades amb IA. Les proves P1–P7 són fictícies."
  ]
}

// Activa les imatges que ja s'han desat
CAS.carpetes.forEach(c => c.documents.forEach(d => [...(d.imatges || []), ...(d.retrat ? [d.retrat] : [])].forEach(m => { if (IMATGES_LLESTES.includes(m.fitxer)) m.llest = true })))
