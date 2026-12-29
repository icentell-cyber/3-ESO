/* EXPEDIENT 09 — EL SANT SENSE CAP
   Imatges pendents: deseu el fitxer a exp-09/imatges/ amb el nom previst i afegiu-ne el nom a IMATGES_LLESTES.
   Mentre no hi és, la web en reserva l'espai buit i no el carrega.
   ATENCIÓ: aquest fitxer és públic. */
const IMATGES_LLESTES = []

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
      "Dipòsit de les obres de la nova basílica de Sant Pere"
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
          "text": "<div class=\"acta\"><p>Roma · 29 de juny de 1510</p><h2>Què ha passat?</h2><p>És el dia de sant Pere. Dos compradors han anat a recollir la mateixa relíquia. Tots dos han pagat per tenir-la en exclusiva. Quan han entrat al dipòsit han trobat Gaspare mort d’un cop.</p><h2>Què hi havia?</h2><p>El reliquiari era obert i buit. Un reliquiari és la capsa on es guarda una relíquia. Al coixí només quedava una etiqueta amb dues claus dibuixades.</p><h2>Què va veure l’escrivent?</h2><p>Mirava des d’una reixeta. Va veure una sola persona colpejar Gaspare i sortir per la porta interior. No li va veure la cara. Va veure el darrere de l’estoig que duia al cinturó.</p><h2>Què donem per segur?</h2><p>Només els quatre citats podien entrar a la cambra. Cadascú duia el seu estoig fixat al cinturó. Els precintes estaven intactes quan els guàrdies els van aturar. Un precinte és un segell que es trenca si s’obre.</p><span>Investigació oberta</span></div>"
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
            "llest": false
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
            "Una relíquia és una part del cos o un objecte d’un sant. La gent hi anava a resar i hi deixava donatius. Per això n’hi havia que en venien de falses.",
            "Gaspare deia que tenia un fragment del crani de sant Pere. Explicava que venia d’un monestir de l’Empordà, en una muntanya des d’on es veu el mar."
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
              "llest": false
            }
          ],
          "text": [
            "El dipòsit té una sala de recepció i una cambra interior. Una sola porta les uneix.",
            "El 1510 les obres de la nova basílica ja havien començat. Encara no hi havia ni la cúpula ni la plaça que es veuen avui.",
            "El dipòsit és inventat. Les obres de Sant Pere són reals."
          ]
        },
        {
          "id": "elements",
          "nom": "Anotacions de l’inspector",
          "tipus": "document",
          "paper": "inspector",
          "portada": "elements",
          "text": "<p class=\"dia\">Roma, 29 de juny de 1510</p><p>Dos compradors afirmen que havien pagat per tenir l’exclusiva. Tots dos m’han ensenyat un rebut.</p><p>El reliquiari era buit. Al coixí hi havia una etiqueta amb dues claus.</p><p>Un frare m’ha parlat d’un monestir de l’Empordà i d’una llegenda molt antiga. He d’escoltar-lo amb calma.</p><p class=\"marge\"><s>Han robat el cap de sant Pere.</s><br>Rectifico. Falta el que hi havia dins la capsa. Ningú no m’ha demostrat què era.</p>"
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
                "1 · Reliquiari",
                "…",
                "…"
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
          "id": "fra-tomas",
          "nom": "Fra Tomàs",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-a.webp",
            "fitxer": "sospitos-a.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Fra Tomàs",
            "peu": "",
            "llest": false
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
              "Pelegrí empordanès. Un pelegrí viatja per fe a un lloc sagrat"
            ],
            [
              "Possible mòbil",
              "Gaspare feia servir el nom del seu monestir"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">No diu on era. Diu què sap de la llegenda</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Has vist la relíquia a Rodes?",
              "resposta": [
                "Hi he sentit explicar la història moltes vegades. Veure-la amb els meus ulls és una altra cosa."
              ]
            },
            {
              "pregunta": "Per què vas amenaçar el mercader?",
              "resposta": [
                "Feia servir el nom del meu monestir per guanyar diners. Vaig dir que li faria empassar el certificat."
              ]
            },
            {
              "pregunta": "Què duies a l’estoig?",
              "resposta": [
                "Una còpia del relat que vaig dictar a un escrivent."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Ho he sentit explicar. Llegiu què diu l’Evangeli de l’apòstol Pere i què diu la llegenda de Sant Pere de Rodes. No són el mateix."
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
            "llest": false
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
              "Sòcia del mercader"
            ],
            [
              "Possible mòbil",
              "Gaspare li havia promès la meitat dels diners"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">No diu on era. Diu que al matí va veure l’estoig del pelegrí</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Sabies que hi havia dos compradors?",
              "resposta": [
                "Jo havia negociat la primera venda. Quan vaig veure el segon rebut, vaig entendre per què Gaspare havia reservat un sol lloc al vaixell."
              ]
            },
            {
              "pregunta": "I els diners?",
              "resposta": [
                "Em va prometre la meitat. Jo havia avançat el cost del viatge."
              ]
            },
            {
              "pregunta": "Quan vas veure l’estoig del pelegrí?",
              "resposta": [
                "Al matí. Teníem el mateix dibuix a la cara del davant. Qualsevol podia confondre’ns."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "El meu estoig i el del pelegrí s’assemblaven per davant. Busqueu el dibuix a la pintura de Perugino. El del darrere el va fer algú que coneixia la medalla de Caradosso."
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
            "llest": false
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
              "Havia pagat per una exclusiva falsa"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Diu que va arribar amb Rosa quan Gaspare ja era mort</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què pagar tant per un fragment?",
              "resposta": [
                "Una relíquia famosa atrauria pelegrins a la capella de la família. I sí, també donatius."
              ]
            },
            {
              "pregunta": "Què vas fer quan vas veure el segon contracte?",
              "resposta": [
                "Vaig exigir que em tornessin els diners. Vaig trencar una cadira."
              ]
            },
            {
              "pregunta": "Vas entrar a la cambra?",
              "resposta": [
                "Quan hi vam arribar tots dos, Gaspare ja era mort."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Mireu el meu estoig. Al darrere hi ha la nova basílica, com a la medalla que va fer Caradosso."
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
            "llest": false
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
              "Orfebre i segona compradora. Una orfebre treballa els metalls preciosos"
            ],
            [
              "Possible mòbil",
              "Gaspare li copiava la marca"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">No diu on era. Admet que tenia una còpia de la clau</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què t’interessava l’objecte?",
              "resposta": [
                "Jo mateixa havia fabricat el reliquiari. Havia venut la capsa, no el contingut."
              ]
            },
            {
              "pregunta": "Per què el volies recuperar?",
              "resposta": [
                "Gaspare copiava el meu punxó en estoigs de llautó. Havia de recuperar l’original abans que m’arruïnés. El punxó és la marca que identifica qui ha fet una peça."
              ]
            },
            {
              "pregunta": "Què vas amagar als guàrdies?",
              "resposta": [
                "Una còpia de la clau. No calia fer saltar el pany."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Tenir una clau no vol dir haver entrat. Mireu el darrere del meu estoig. El vaig copiar del fons d’una pintura de Perugino."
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
                "Fra Tomàs",
                "…",
                "…",
                "…"
              ],
              [
                "Aurelia",
                "…",
                "…",
                "…"
              ],
              [
                "Matteo",
                "…",
                "…",
                "…"
              ],
              [
                "Rosa",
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
      "avis": "Aquesta figura és real o de la tradició cristiana. L’entrevista és una recreació amb finalitat educativa. No va veure el crim.",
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
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "L’apòstol Pere"
            ],
            [
              "Ens hi envia…",
              "Fra Tomàs <span class=\"cita\">«Llegiu què diu l’Evangeli de l’apòstol Pere i què diu la llegenda de Sant Pere de Rodes.»</span>"
            ],
            [
              "Volem comprovar…",
              "Què diuen els textos sobre Pere i sobre el seu cap"
            ]
          ],
          "text": [
            "Va ser un dels dotze apòstols de Jesús, al segle I. Els apòstols eren els seus deixebles més propers. Aquí no parla com a testimoni. Les respostes surten de dos textos, l’Evangeli de Mateu i una llegenda medieval."
          ],
          "interrogatori": [
            {
              "pregunta": "Què diu l’Evangeli de Mateu?",
              "resposta": [
                "Explica que Jesús dona a Pere un paper important a l’Església. Fa servir la imatge d’una pedra i d’uns objectes que obren i tanquen. No parla de les seves restes."
              ]
            },
            {
              "pregunta": "Què diu la llegenda de Rodes?",
              "resposta": [
                "Que un papa va fer treure de Roma unes relíquies perquè no les robessin. Entre elles hi havia el cap i el braç dret de Pere. Tres religiosos les van portar per mar fins a prop del cap de Creus."
              ]
            },
            {
              "pregunta": "La llegenda demostra que el cap era a Rodes?",
              "resposta": [
                "No. Demostra que la gent ho explicava. Una llegenda és un relat que passa de boca en boca. Per saber què va passar calen documents de l’època i saber per quines mans va passar l’objecte."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/mateu\">Obre F4 i llegeix els versos →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/llegenda\">Obre F5 i F6 i llegeix la llegenda →</a>",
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
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Caradosso"
            ],
            [
              "Ens hi envia…",
              "Aurelia Costa <span class=\"cita\">«El del darrere el va fer algú que coneixia la medalla de Caradosso.»</span><br>Matteo Orsini <span class=\"cita\">«Al darrere hi ha la nova basílica, com a la medalla que va fer Caradosso.»</span>"
            ],
            [
              "Volem comprovar…",
              "Com és l’edifici de la medalla i si ja existia el 1510"
            ]
          ],
          "text": [
            "És orfebre i medallista. Va fer la medalla que recorda l’inici de les obres de Sant Pere. El projecte de l’edifici no és seu, és de l’arquitecte Bramante. No ha fet els estoigs d’aquest cas."
          ],
          "interrogatori": [
            {
              "pregunta": "Què hi ha al revers de la medalla?",
              "resposta": [
                "El revers és la cara del darrere. Hi ha la nova basílica tal com l’havien pensat. Mireu què té al mig i què té a cada costat, i dibuixeu-ne la silueta."
              ]
            },
            {
              "pregunta": "Aquell edifici ja estava construït?",
              "resposta": [
                "No. La primera pedra es va posar el 1506. Vam posar medalles com aquesta sota terra. La medalla ensenya un projecte, com un anunci del que es volia fer."
              ]
            },
            {
              "pregunta": "La basílica d’avui és igual?",
              "resposta": [
                "No. Hi van treballar molts arquitectes durant més de cent anys i van canviar el projecte. Per això no podeu fer servir la medalla com si fos una fotografia."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/medalla-aurelia\">Obre F2 i dibuixa la silueta →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/basilica\">Obre F1 i mira les dates de les obres →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/aurelia-costa\">Torna a la declaració d’Aurelia →</a>",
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
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Pietro Perugino"
            ],
            [
              "Ens hi envia…",
              "Aurelia Costa <span class=\"cita\">«Busqueu el dibuix a la pintura de Perugino.»</span><br>Rosa Vitale <span class=\"cita\">«El vaig copiar del fons d’una pintura de Perugino.»</span>"
            ],
            [
              "Volem comprovar…",
              "Quin objecte hi ha al primer pla i quins edificis hi ha al fons"
            ]
          ],
          "text": [
            "És pintor. Va pintar una de les parets de la Capella Sixtina més de vint-i-cinc anys abans d’aquest cas. Coneix cada edifici i cada figura de l’escena. No sap res dels estoigs."
          ],
          "interrogatori": [
            {
              "pregunta": "Què passa al primer pla?",
              "resposta": [
                "Jesús dona un objecte a Pere, que està agenollat. És un símbol. Un símbol és una cosa que en representa una altra. Mireu què li dona."
              ]
            },
            {
              "pregunta": "Què hi ha al fons?",
              "resposta": [
                "Una plaça molt gran amb un edifici al mig. Als costats hi ha dues construccions més, separades. Són de l’estil de l’antiga Roma. Dibuixeu les tres siluetes."
              ]
            },
            {
              "pregunta": "L’edifici del fons és la nova basílica de Sant Pere?",
              "resposta": [
                "No. Quan vaig pintar la paret les obres encara no havien començat. És un temple imaginat, com els arquitectes d’ara somien que era Jerusalem."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/claus-aurelia\">Obre F3 i mira el primer pla →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/claus-rosa\">Obre F3 i dibuixa el fons →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/aurelia-costa\">Torna a la declaració d’Aurelia →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/rosa-vitale\">Torna a la declaració de Rosa →</a>"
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
      "objectiu": "Relacionar els papers del mercader, les vendes i els estoigs per separar l’estafa del crim.",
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
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>«Jo, Gaspare Lupo, certifico que aquest fragment va sortir de la cambra secreta de Sant Pere de Rodes i que va viatjar directament fins a Roma.»</p><p>A sota, només hi ha la firma de Gaspare. Hi ha un espai en blanc on havia de signar la persona que l’hi havia lliurat.</p></details>"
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
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Consten un passatge de Barcelona a Gènova, una nit en una fonda i el pagament a un traginer. Un traginer portava càrregues amb animals.</p><p>No hi ha ni inventari de sortida del monestir ni descripció del contingut de la capsa.</p><p>Què prova un bitllet de vaixell sobre el seu propietari? I sobre un os?</p></details>"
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
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Matteo i Rosa presenten dos contractes vàlids del mateix dia.</p><div class=\"graella caixa\"><table><tr><th scope=\"col\">Comprador</th><th scope=\"col\">Peça</th><th scope=\"col\">Condició</th><th scope=\"col\">Pagat</th></tr><tr><td>Matteo</td><td>R-17</td><td>Exclusiva immediata</td><td>60 ducats</td></tr><tr><td>Rosa</td><td>R-17</td><td>Exclusiva immediata</td><td>60 ducats</td></tr></table></div><p>Gaspare ha signat i cobrat les dues operacions. No hi ha cap anul·lació ni cap divisió de la peça.</p></details>"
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
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Un sol nom, Gaspare Lupo. Sortida a trenc d’alba.</p><p>Al seu equipatge hi ha els 120 ducats i un acord que concedeix a Aurelia la meitat dels ingressos de les vendes.</p><p>No s’ha trobat cap rebut que acrediti que hagi cobrat.</p></details>"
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
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><div class=\"graella caixa\"><table><tr><th scope=\"col\">Nom</th><th scope=\"col\">Cara del davant</th><th scope=\"col\">Cara del darrere</th></tr><tr><td>Tomàs</td><td>Dues claus</td><td>Temple entre dos arcs de triomf independents</td></tr><tr><td>Aurelia</td><td>Dues claus</td><td>Edifici amb dues torres incorporades a la façana</td></tr><tr><td>Matteo</td><td>Una petxina</td><td>Edifici amb dues torres incorporades a la façana</td></tr><tr><td>Rosa</td><td>Una petxina</td><td>Temple entre dos arcs de triomf independents</td></tr></table></div><p>Tots quatre edificis tenen cúpula. Un arc de triomf és una porta monumental de l’antiga Roma.</p></details>"
        },
        {
          "id": "p6",
          "codi": "P6",
          "nom": "La reixeta",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "imatges/p6.webp",
              "fitxer": "p6.webp",
              "proporcio": "3:2",
              "alt": "Declaració de l’escrivent",
              "peu": "P6 · La reixeta",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>«Des de la reixeta vaig veure el darrere de l’estoig quan la persona que havia donat el cop es va girar. Hi havia el mateix edifici que al revers de la medalla que ens havien ensenyat aquell matí.»</p><p>Observació verificada.</p></details>"
        },
        {
          "id": "p7",
          "codi": "P7",
          "nom": "La porta",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "imatges/p7.webp",
              "fitxer": "p7.webp",
              "proporcio": "3:2",
              "alt": "Declaració del porter",
              "peu": "P7 · La porta",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>«Vaig veure sortir corrents una sola persona, sense perdre-la de vista des de la porta interior fins als guardes. A la cara del davant de l’estoig hi havia els objectes que Crist entrega a l’apòstol agenollat.»</p><p>Observació verificada del porter.</p><p>L’estoig identificatiu i el reliquiari del mercader són objectes diferents.</p></details>"
        }
      ],
      "fitxa": [
        "Tres investigacions",
        [
          [
            "La procedència",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p1\">P1</a> i <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a>. La procedència és el camí que ha fet un objecte. Algú, a part de Gaspare, confirma d’on venia la relíquia?",
            "Sabem que Gaspare va … No sabem …"
          ],
          [
            "Els compradors i el viatge",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p3\">P3</a> i <a class=\"enllac-intern\" href=\"#proves/p4\">P4</a>. Hi ha una estafa? Una estafa és un engany per quedar-se diners. A qui perjudicava que Gaspare marxés sol?",
            "Hi ha estafa perquè …",
            "Si Gaspare marxava, … perdia …"
          ],
          [
            "L’estoig i l’accés",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p5\">P5</a>, <a class=\"enllac-intern\" href=\"#proves/p6\">P6</a> i <a class=\"enllac-intern\" href=\"#proves/p7\">P7</a>. Dibuixa la silueta de la medalla de <a class=\"enllac-intern\" href=\"#arxiu/medalla-aurelia\">F2</a> i la del fons de <a class=\"enllac-intern\" href=\"#arxiu/claus-rosa\">F3</a>. De qui era l’estoig?",
            [
              [
                "Imatge",
                "Què té als costats de la cúpula?",
                "És projecte, edifici o símbol?"
              ],
              [
                "Medalla",
                "…",
                "…"
              ],
              [
                "Temple pintat",
                "…",
                "…"
              ]
            ],
            "El darrere de l’estoig era com … i el davant com …",
            "L’estoig era de …"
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
      "objectiu": "Comprovar les versions amb la medalla, la pintura de Perugino, l’Evangeli i la llegenda de Rodes.",
      "documents": [
        {
          "id": "mateu",
          "nom": "Fra Tomàs · F4 Mateu 16,18–19",
          "tipus": "document",
          "paper": "antic",
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Fra Tomàs?</h2><p>«Ho he sentit explicar.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/pere\">L’apòstol Pere →</a></p><h2>Què hi pots mirar?</h2><p><em lang=\"it\">«Tu sei Pietro e su questa pietra edificherò la mia Chiesa.»</em><br>«Tu ets Pere i sobre aquesta pedra edificaré la meva Església.»</p><p>Llegeix el vers següent. Quin objecte promet Jesús a Pere? El trobaràs també a <a class=\"enllac-intern\" href=\"#arxiu/claus-aurelia\">F3</a>.</p><p>Aquest text diu on van anar a parar les restes de Pere?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.vatican.va/news_services/liturgy/libretti/2013/20130629-libretto-santi-pietro-paolo.pdf#page=36\" target=\"_blank\" rel=\"noopener noreferrer\">Mateu 16,18–19 | Text en un llibret litúrgic modern ↗</a><details><summary>Necessites ajuda?</summary><p>El text és en italià modern. <b>Chiavi</b> vol dir claus. <b>Regno dei cieli</b> vol dir regne del cel.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/fra-tomas\">Torna a la declaració de Fra Tomàs →</a></p></div>"
        },
        {
          "id": "llegenda",
          "nom": "Fra Tomàs · F5 i F6 La llegenda de Sant Pere de Rodes",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f5-rodes.webp",
              "fitxer": "f5-rodes.webp",
              "proporcio": "3:2",
              "alt": "Monestir de Sant Pere de Rodes, fotografia actual",
              "peu": "Sant Pere de Rodes · Fotografia actual",
              "llest": false
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Fra Tomàs?</h2><p>«Hi he sentit explicar la història moltes vegades.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/pere\">L’apòstol Pere →</a></p><h2>Què hi pots mirar?</h2><p>Busca quines relíquies surten al relat, qui les va portar i per quin motiu. Marca en un mapa Roma i el cap de Creus.</p><p>Compara les dues publicacions. Expliquen la mateixa llegenda. Són dues proves del viatge o una sola història explicada dues vegades?</p><p>Torna a llegir el certificat de <a class=\"enllac-intern\" href=\"#proves/p1\">P1</a>. Què no queda explicat?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.museunacional.cat/sites/default/files/dossier_sant_pere_de_rodes_i_el_mestre_de_cabestany_cat_0.pdf#page=16\" target=\"_blank\" rel=\"noopener noreferrer\">Museu Nacional d’Art de Catalunya | La llegenda de Rodes ↗</a><a class=\"font-externa\" href=\"https://empresa.gencat.cat/web/.content/20_-_turisme/publicacions/documents/arxius/Sant-Pere-de-Rodes_ca.pdf#page=51\" target=\"_blank\" rel=\"noopener noreferrer\">Generalitat de Catalunya | Sant Pere de Rodes, lloc de pelegrinatge ↗</a><details><summary>Necessites ajuda?</summary><p>Totes dues fonts són en català. Al primer PDF obre la pàgina 16. Al segon, la pàgina 51.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/fra-tomas\">Torna a la declaració de Fra Tomàs →</a></p></div>"
        },
        {
          "id": "medalla-aurelia",
          "nom": "Aurelia Costa · F2 La medalla de Sant Pere",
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
              "llest": false
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Aurelia?</h2><p>«El del darrere el va fer algú que coneixia la medalla de Caradosso.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/caradosso\">Caradosso →</a></p><h2>Què hi pots mirar?</h2><p>Mira el revers de la medalla. Què hi ha al mig? Què hi ha a cada costat? Dibuixa’n la silueta.</p><p>Compara-la amb el registre de <a class=\"enllac-intern\" href=\"#proves/p5\">P5</a> i amb el que va veure l’escrivent a <a class=\"enllac-intern\" href=\"#proves/p6\">P6</a>.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.nga.gov/artworks/44671-view-saint-peters-reverse\" target=\"_blank\" rel=\"noopener noreferrer\">National Gallery of Art | Vista de Sant Pere, revers ↗</a><details><summary>Necessites ajuda?</summary><p>La fitxa és en anglès. <b>Reverse</b> vol dir revers, <b>dome</b> vol dir cúpula i <b>towers</b> vol dir torres.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/aurelia-costa\">Torna a la declaració d’Aurelia →</a></p></div>"
        },
        {
          "id": "claus-aurelia",
          "nom": "Aurelia Costa · F3 El lliurament de les claus",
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
              "llest": false
            },
            {
              "src": "imatges/f3-claus-primer-pla.webp",
              "fitxer": "f3-claus-primer-pla.webp",
              "proporcio": "4:3",
              "alt": "Detall del primer pla",
              "peu": "El lliurament de les claus · Detall del primer pla",
              "llest": false
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Aurelia?</h2><p>«El meu estoig i el del pelegrí s’assemblaven per davant.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/perugino\">Pietro Perugino →</a></p><h2>Què hi pots mirar?</h2><p>Mira el primer pla. Què dona Jesús a l’apòstol agenollat? Què simbolitza?</p><p>Compara-ho amb el que va veure el porter a <a class=\"enllac-intern\" href=\"#proves/p7\">P7</a>. Quins dos estoigs hi encaixen per davant?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.museivaticani.va/content/museivaticani/it/collezioni/musei/cappella-sistina/parete-nord/storie-di-cristo/consegna-delle-chiavi.html\" target=\"_blank\" rel=\"noopener noreferrer\">Museus Vaticans | Perugino, El lliurament de les claus ↗</a><a class=\"font-externa\" href=\"https://www.vatican.va/news_services/liturgy/libretti/2013/20130629-libretto-santi-pietro-paolo.pdf#page=36\" target=\"_blank\" rel=\"noopener noreferrer\">Mateu 16,18–19 | Text en un llibret litúrgic modern ↗</a><details><summary>Necessites ajuda?</summary><p><b>Consegna</b> vol dir lliurament. <b>Inginocchiato</b> vol dir agenollat.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/aurelia-costa\">Torna a la declaració d’Aurelia →</a></p></div>"
        },
        {
          "id": "basilica",
          "nom": "Matteo Orsini · F1 i F2 Un projecte i una basílica",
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
              "llest": false
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Matteo?</h2><p>«Al darrere hi ha la nova basílica, com a la medalla que va fer Caradosso.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/caradosso\">Caradosso →</a></p><h2>Què hi pots mirar?</h2><p>Busca la data de la primera pedra. Què existia el 1510? Què es va fer després?</p><p>La medalla és una fotografia de l’obra o un anunci del que es volia construir?</p><p>Matteo descriu bé el darrere del seu estoig. Per saber si era ell qui va sortir, mira també <a class=\"enllac-intern\" href=\"#proves/p7\">P7</a>.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.basilicasanpietro.va/es/san-pietro/la-basilica\" target=\"_blank\" rel=\"noopener noreferrer\">Basílica de Sant Pere | Història de la construcció ↗</a><a class=\"font-externa\" href=\"https://www.nga.gov/artworks/44671-view-saint-peters-reverse\" target=\"_blank\" rel=\"noopener noreferrer\">National Gallery of Art | Vista de Sant Pere, revers ↗</a><details><summary>Necessites ajuda?</summary><p>La pàgina de la basílica és en castellà. Busca <b>1506</b> i els noms dels arquitectes.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/matteo-orsini\">Torna a la declaració de Matteo →</a></p></div>"
        },
        {
          "id": "claus-rosa",
          "nom": "Rosa Vitale · F3 El lliurament de les claus",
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
              "llest": false
            },
            {
              "src": "imatges/f3-claus-fons.webp",
              "fitxer": "f3-claus-fons.webp",
              "proporcio": "4:3",
              "alt": "Detall dels edificis del fons",
              "peu": "El lliurament de les claus · Detall del fons",
              "llest": false
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Rosa?</h2><p>«El vaig copiar del fons d’una pintura de Perugino.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/perugino\">Pietro Perugino →</a></p><h2>Què hi pots mirar?</h2><p>Mira el fons. Què hi ha a cada costat del temple? Estan units a l’edifici o separats? Dibuixa’n la silueta.</p><p>Compara-la amb la de la medalla de <a class=\"enllac-intern\" href=\"#arxiu/medalla-aurelia\">F2</a>. Quina va veure l’escrivent?</p><p>Tenir una clau demostra que Rosa va entrar a la cambra?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.museivaticani.va/content/museivaticani/it/collezioni/musei/cappella-sistina/parete-nord/storie-di-cristo/consegna-delle-chiavi.html\" target=\"_blank\" rel=\"noopener noreferrer\">Museus Vaticans | Perugino, El lliurament de les claus ↗</a><details><summary>Necessites ajuda?</summary><p><b>Tempio</b> vol dir temple. <b>Archi di trionfo</b> vol dir arcs de triomf.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/rosa-vitale\">Torna a la declaració de Rosa →</a></p></div>"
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
                "Fra Tomàs",
                "…",
                "…",
                "…"
              ],
              [
                "Aurelia",
                "…",
                "…",
                "…"
              ],
              [
                "Matteo",
                "…",
                "…",
                "…"
              ],
              [
                "Rosa",
                "…",
                "…",
                "…"
              ]
            ]
          ],
          [
            "Autentico la relíquia",
            "Compara el text de Mateu amb la llegenda de Rodes. Separa el que s’explica del que es pot demostrar.",
            "Segons la llegenda …",
            "El text bíblic diu …",
            "Per autenticar la relíquia faltaria …"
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
            "<strong>Situeu la ciutat.</strong> Mostreu Roma en un mapa i marqueu-hi també Sant Pere de Rodes. Qui manava a Roma el 1510? Per què volia una basílica nova?",
            "<strong>Ensenyeu el lloc.</strong> Mostreu la basílica d’avui. Què no existia el 1510? Què inventa el joc?",
            "<strong>Presenteu tres figures.</strong> Caradosso, Perugino i l’apòstol Pere. Digueu qui era del Renaixement i qui del segle I. Què els relaciona?",
            "<strong>Obra A · Medalla fundacional.</strong> Parla un membre de la parella. Dibuixa la silueta del projecte. Compara-la amb els estoigs.",
            "<strong>Obra B · El lliurament de les claus.</strong> Parla l’altre membre. Explica el gest del primer pla. Compara el temple del fons amb la medalla.",
            "<strong>Fonts escrites · Mateu i la llegenda.</strong> Compareu els dos textos. Què podem demostrar sobre el cap de l’apòstol?",
            "<strong>Comproveu una declaració.</strong> Què diu un sospitós? Contrasteu-ho amb una obra. Què podeu confirmar i què és una deducció?",
            "<strong>Defenseu l’acusació.</strong> Presenteu tres conclusions separades. És autèntica la relíquia? Hi ha hagut una estafa? Qui ha matat Gaspare? Podeu dir «no es pot determinar» si expliqueu què falta. Relacioneu mòbil, oportunitat i dues proves numerades. Descarteu una alternativa. Digueu en una frase quina prova us ha fet canviar o mantenir la primera hipòtesi.",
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
        "Obriu el guió del judici i feu un sol Canva de 10 diapositives per parella. Incloeu les tres figures reals, les dues obres amb detalls marcats i una frase de Mateu o de la llegenda. Cadascú explica una obra. Assageu 4 minuts i lliureu el Canva a Classroom."
      ]
    }
  ],
  "credits": [
    "Portades del joc recreades amb IA. Les proves P1–P7 són fictícies."
  ]
}

// Activa les imatges que ja s'han desat
CAS.carpetes.forEach(c => c.documents.forEach(d => [...(d.imatges || []), ...(d.retrat ? [d.retrat] : [])].forEach(m => { if (IMATGES_LLESTES.includes(m.fitxer)) m.llest = true })))
