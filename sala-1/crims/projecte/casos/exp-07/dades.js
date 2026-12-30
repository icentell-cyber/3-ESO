/* EXPEDIENT 07 — MORT ENTRE BASTIDES
   Arxiu gràfic incorporat.
   ATENCIÓ: aquest fitxer és públic. */
const IMATGES_LLESTES = ["victima.webp","escena.webp","sospitos-a.webp","sospitos-b.webp","sospitos-c.webp","sospitos-d.webp","testimoni-1.webp","testimoni-2.webp","testimoni-3.webp","p1.webp","p2.webp","p3.webp","p4.webp","p5.webp","p6.webp","p7.webp","f1-adam.webp","f1-adam-detall.webp","f2-diluvi.webp","f2-diluvi-detall.webp"]

const CAS = {
  "num": "07",
  "titol": "Mort entre bastides",
  "ciutat": "Roma",
  "estat": "Cas obert",
  "foto": {
    "src": "../../imatges/indici-07.webp",
    "alt": "Expedient 07. Mort entre bastides.",
    "nota": "Capella Sixtina",
    "llest": true
  },
  "fitxa": [
    [
      "Ciutat",
      "Roma"
    ],
    [
      "Data del descobriment",
      "4 de novembre de 1512"
    ],
    [
      "Víctima",
      "Orazio Nelli"
    ],
    [
      "Edat",
      "56 anys"
    ],
    [
      "Professió",
      "Pèrit en dibuixos"
    ],
    [
      "Lloc del crim",
      "Magatzem de bastides, al costat de la Capella Sixtina"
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
          "text": "<div class=\"acta\"><p>Roma · 4 de novembre de 1512</p><h2>Què ha passat?</h2><p>Fa tres dies que s’ha ensenyat la volta de la capella. A fora es venen còpies i suposats originals. Orazio ha aparegut mort d’un cop, entre taulons apilats. Algú ha cridat «Ha caigut!».</p><h2>Què hi havia?</h2><p>Al costat del cos hi ha una escala tombada. La pols dels graons és intacta. Orazio encara estreny mig full amb el dibuix d’un canell.</p><h2>Què va veure el mosso?</h2><p>Era darrere d’uns taulons. Va veure el cop reflectit en un mirall pla. Una biga li tapava les cares. Va veure la coberta de la carpeta que l’agressor duia penjada a l’esquena.</p><h2>Què donem per segur?</h2><p>Al magatzem només hi havia els quatre citats, Orazio i el mosso. L’agressor va actuar sol.</p><span>Investigació oberta</span></div>"
        },
        {
          "id": "victima",
          "nom": "Fitxa de la víctima",
          "tipus": "fitxa",
          "titol": "Orazio Nelli",
          "retrat": {
            "src": "imatges/victima.webp",
            "fitxer": "victima.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Orazio Nelli",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Orazio Nelli"
            ],
            [
              "Edat",
              "56 anys"
            ],
            [
              "Professió",
              "Pèrit en dibuixos"
            ],
            [
              "Ciutat",
              "Roma"
            ]
          ],
          "text": [
            "Un pèrit és un expert que diu si una obra és autèntica. Orazio havia citat quatre persones per examinar dos fulls.",
            "Un comprador oferia una fortuna per un dibuix de la mà d’Adam, si era de Miquel Àngel. Orazio havia escrit «Comprovar el polze»."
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
              "alt": "Magatzem de bastides amb tres marcadors. 1 a l’escala, 2 al mig full i 3 al mirall.",
              "peu": "Recreació del joc. Els números grocs són per observar la foto.",
              "llest": true
            }
          ],
          "text": [
            "El magatzem és ple de taulons i bastides. Una bastida és una plataforma per treballar enlaire. Hi ha un mirall pla, penjat ben dret, que els copistes fan servir per revisar els dibuixos.",
            "El magatzem és inventat. La Capella Sixtina i la volta són reals."
          ]
        },
        {
          "id": "elements",
          "nom": "Anotacions de l’inspector",
          "tipus": "document",
          "paper": "inspector",
          "portada": "elements",
          "text": "<p class=\"dia\">Roma, 4 de novembre de 1512</p><p>Algú va cridar que havia caigut. L’escala era a terra, al costat d’Orazio.</p><p>He mirat els graons d’un en un. La pols estava intacta.</p><p>Orazio encara estrenyia mig full. No l’hi han pogut prendre.</p><p class=\"marge\"><s>Ha caigut de l’escala.</s><br>Rectifico. Si hi hagués pujat, hauria trepitjat la pols. Algú va dir que havia caigut, però ningú no el va veure caure.</p>"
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
                "1 · Escala",
                "És a terra i té pols als graons",
                "Fa dies que ningú no hi puja"
              ],
              [
                "2 · Mig full",
                "…",
                "…"
              ],
              [
                "3 · Mirall",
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
          "id": "nina-orsini",
          "nom": "Nina Orsini",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-a.webp",
            "fitxer": "sospitos-a.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Nina Orsini",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Nina Orsini"
            ],
            [
              "Edat",
              "25 anys"
            ],
            [
              "Relació amb la víctima",
              "Copista. Havia dibuixat la mà"
            ],
            [
              "Possible mòbil",
              "Copiava sense permís"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">No diu on era. Diu com va fer el dibuix</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Què vas dibuixar?",
              "resposta": [
                "Una mà per a un mostrari. Em van pagar com a copista. No vaig imitar cap firma."
              ]
            },
            {
              "pregunta": "Per què té el polze a l’altra banda?",
              "resposta": [
                "Vaig dibuixar sobre el revers d’un calc. M’havien encarregat dues mans, una de dreta i una de girada."
              ]
            },
            {
              "pregunta": "Què amagaves?",
              "resposta": [
                "Copiava sense permís del responsable del taller."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Vaig copiar la mà pel revers. Compareu-la amb la d’Adam. Pregunteu a Miquel Àngel quina mà és."
              ]
            }
          ]
        },
        {
          "id": "taddeo-greco",
          "nom": "Taddeo Greco",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-b.webp",
            "fitxer": "sospitos-b.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Taddeo Greco",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Taddeo Greco"
            ],
            [
              "Edat",
              "47 anys"
            ],
            [
              "Relació amb la víctima",
              "Marxant. Comprava i venia obres d’art"
            ],
            [
              "Possible mòbil",
              "La venda depenia d’Orazio"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Al magatzem. Diu que va sentir un crit i va sortir</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Què venies?",
              "resposta": [
                "Una joia del mestre. Un dibuix que ningú més tindria."
              ]
            },
            {
              "pregunta": "On és el comprovant?",
              "resposta": [
                "A les mans del comprador. Cobrar per avançat no és cap delicte."
              ]
            },
            {
              "pregunta": "Què vas fer en sentir el cop?",
              "resposta": [
                "Vaig sentir un crit i vaig sortir sense esperar el dictamen. El dictamen és la decisió del pèrit."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "És la mà d’Adam, exactament com es veu a la volta. La va pintar Miquel Àngel i la va encarregar el papa Juli II."
              ]
            }
          ]
        },
        {
          "id": "caterina-nelli",
          "nom": "Caterina Nelli",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-c.webp",
            "fitxer": "sospitos-c.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Caterina Nelli",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Caterina Nelli"
            ],
            [
              "Edat",
              "33 anys"
            ],
            [
              "Relació amb la víctima",
              "Neboda d’Orazio"
            ],
            [
              "Possible mòbil",
              "Cobrava una comissió si el full era bo"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">No diu on era. Diu que va veure l’escala a terra i va cridar</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què volies el dictamen?",
              "resposta": [
                "Si el meu oncle certificava el full, el comprador em donava una comissió. No li ho havia explicat."
              ]
            },
            {
              "pregunta": "Qui va cridar que havia caigut?",
              "resposta": [
                "Jo. Vaig veure l’escala a terra i vaig pensar el pitjor."
              ]
            },
            {
              "pregunta": "Us havíeu discutit?",
              "resposta": [
                "Em va dir que jo també tenia un preu."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "El meu oncle em va ensenyar la capella. Deia que les parets són del temps de Sixt IV i la volta, del temps de Juli II."
              ]
            }
          ]
        },
        {
          "id": "silvio-fanti",
          "nom": "Silvio Fanti",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-d.webp",
            "fitxer": "sospitos-d.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Silvio Fanti",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Silvio Fanti"
            ],
            [
              "Edat",
              "38 anys"
            ],
            [
              "Relació amb la víctima",
              "Encarregat de les bastides"
            ],
            [
              "Possible mòbil",
              "Venia taulons que havia de tornar"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">No diu on era. Diu que va moure l’escala abans de la reunió</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què vas moure l’escala?",
              "resposta": [
                "Feia nosa davant del pas. La vaig estirar a terra abans de la reunió."
              ]
            },
            {
              "pregunta": "Què temies?",
              "resposta": [
                "Si algú prenia mal, revisarien els comptes. Vaig vendre taulons que havia de tornar."
              ]
            },
            {
              "pregunta": "Per què hi havia un mirall al magatzem?",
              "resposta": [
                "Els copistes me’l van fer penjar ben dret. Si el posava tort, deien que no podien jutjar bé els dibuixos."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Els copistes necessitaven el mirall dret. Compareu un dibuix amb el fresc de Miquel Àngel i mireu què canvia al mirall."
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
                "Nina",
                "Copiava dibuixos sense permís",
                "No ho diu",
                "La mà que va copiar"
              ],
              [
                "Taddeo",
                "…",
                "…",
                "…"
              ],
              [
                "Caterina",
                "…",
                "…",
                "…"
              ],
              [
                "Silvio",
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
          "id": "miquel-angel",
          "nom": "Miquel Àngel Buonarroti",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-1.webp",
            "fitxer": "testimoni-1.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Miquel Àngel Buonarroti",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Miquel Àngel Buonarroti"
            ],
            [
              "Ens hi envia…",
              "Nina Orsini <span class=\"cita\">«Pregunteu a Miquel Àngel quina mà és.»</span><br>Taddeo Greco <span class=\"cita\">«La va pintar Miquel Àngel i la va encarregar el papa Juli II.»</span><br>Silvio Fanti <span class=\"cita\">«Compareu un dibuix amb el fresc de Miquel Àngel i mireu què canvia al mirall.»</span>"
            ],
            [
              "Volem comprovar…",
              "Quina mà estén Adam i què canvia quan un dibuix es mira en un mirall"
            ]
          ],
          "text": [
            "És escultor, pintor i poeta. Acaba d’acabar la volta de la Capella Sixtina. No ha venut ni ha firmat el full d’aquest cas."
          ],
          "interrogatori": [
            {
              "pregunta": "Com podem saber quina mà és?",
              "resposta": [
                "No comenceu pel polze. Poseu el dit a l’espatlla i baixeu pel braç fins a la mà. El costat del quadre i el costat del cos no són el mateix."
              ]
            },
            {
              "pregunta": "Què fa un mirall amb una pintura?",
              "resposta": [
                "Canvia la dreta per l’esquerra. El que és a dalt continua a dalt. Per saber com era el dibuix de veritat, només cal tornar a canviar els costats una vegada."
              ]
            },
            {
              "pregunta": "Com vas treballar a tanta altura?",
              "resposta": [
                "Dret, amb el cap enrere i el braç enlaire. La pintura em queia a la cara. Vaig escriure un poema per riure’m de mi mateix."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/adam-nina\">Obre F1 i segueix el braç d’Adam →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/diluvi\">Obre F2 i busca la lona →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/poema\">Obre F5 i llegeix els versos →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/nina-orsini\">Torna a la declaració de Nina →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/taddeo-greco\">Torna a la declaració de Taddeo →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/silvio-fanti\">Torna a la declaració de Silvio →</a>"
          ]
        },
        {
          "id": "juli",
          "nom": "Juli II",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-2.webp",
            "fitxer": "testimoni-2.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Juli II",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Juli II"
            ],
            [
              "Ens hi envia…",
              "Taddeo Greco <span class=\"cita\">«La va pintar Miquel Àngel i la va encarregar el papa Juli II.»</span>"
            ],
            [
              "Volem comprovar…",
              "Què va encarregar el papa i si això fa autèntic un full que es ven a fora"
            ]
          ],
          "text": [
            "És el papa el 1512. Va encarregar a Miquel Àngel la pintura de la volta. No sap res del full que ven Taddeo."
          ],
          "interrogatori": [
            {
              "pregunta": "Què vas encarregar?",
              "resposta": [
                "La volta. El 1508 la vaig demanar a Miquel Àngel. L’1 de novembre del 1512 vam celebrar-hi missa i tothom la va poder veure."
              ]
            },
            {
              "pregunta": "Per què un papa gasta tant en pintures?",
              "resposta": [
                "La gent mira amunt i entén que l’Església és gran i que Roma és important. Això també és poder."
              ]
            },
            {
              "pregunta": "Si tu encarregues la volta, el full de Taddeo és autèntic?",
              "resposta": [
                "No. L’encàrrec demostra qui va pintar el fresc. Un full solt s’ha d’estudiar a part."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/volta\">Obre F3 i busca les dates de la volta →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/taddeo-greco\">Torna a la declaració de Taddeo →</a>"
          ]
        },
        {
          "id": "sixt",
          "nom": "Sixt IV",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-3.webp",
            "fitxer": "testimoni-3.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Sixt IV",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Sixt IV"
            ],
            [
              "Ens hi envia…",
              "Caterina Nelli <span class=\"cita\">«les parets són del temps de Sixt IV i la volta, del temps de Juli II.»</span>"
            ],
            [
              "Volem comprovar…",
              "Quines pintures ja hi havia abans de la volta"
            ]
          ],
          "text": [
            "Va ser papa entre el 1471 i el 1484. Quan passa aquest cas fa molts anys que és mort. Aquí parla a través de la història de la capella que va fer refer."
          ],
          "interrogatori": [
            {
              "pregunta": "Per què es diu Capella Sixtina?",
              "resposta": [
                "Pel meu nom, Sixt. Vaig fer reconstruir una capella vella del Vaticà."
              ]
            },
            {
              "pregunta": "Qui va pintar les parets?",
              "resposta": [
                "Vaig contractar els millors pintors de Florència i d’Úmbria. Hi van treballar Perugino, Botticelli, Ghirlandaio i Rosselli, entre el 1481 i el 1482."
              ]
            },
            {
              "pregunta": "I la volta i la paret de l’altar?",
              "resposta": [
                "La volta la va encarregar un altre papa, Juli II. El Judici Final de la paret de l’altar encara no existeix el 1512. No el feu servir com a prova."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/capella\">Obre F4 i fes la línia del temps →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/caterina-nelli\">Torna a la declaració de Caterina →</a>"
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
      "objectiu": "Relacionar el dibuix, la venda i el reflex per separar l’engany del crim.",
      "documents": [
        {
          "id": "p1",
          "codi": "P1",
          "nom": "El full ofert al comprador",
          "tipus": "document",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/p1.webp",
              "fitxer": "p1.webp",
              "proporcio": "3:2",
              "alt": "Fragment de dibuix i fitxa del venedor",
              "peu": "P1 · El full ofert al comprador",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>El fragment correspon a una mà dreta anatòmica. Vol dir que és la mà dreta d’un cos.</p><p>La fitxa del venedor diu «Mà d’Adam, exactament com es veu a la volta, sense inversió». Invertir vol dir canviar la dreta per l’esquerra.</p></details>"
        },
        {
          "id": "p2",
          "codi": "P2",
          "nom": "L’encàrrec real",
          "tipus": "document",
          "paper": "registre",
          "imatges": [
            {
              "src": "imatges/p2.webp",
              "fitxer": "p2.webp",
              "proporcio": "3:2",
              "alt": "Rebut amb dues firmes",
              "peu": "P2 · L’encàrrec real",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Rebut signat per Nina i Taddeo.</p><p>«Dues còpies de taller, una del dret i l’altra invertida, per a un mostrari. Preu de les dues, quatre ducats.»</p><p>El ducat era una moneda.</p></details>"
        },
        {
          "id": "p3",
          "codi": "P3",
          "nom": "El rastre del calc",
          "tipus": "document",
          "paper": "estripat",
          "imatges": [
            {
              "src": "imatges/p3.webp",
              "fitxer": "p3.webp",
              "proporcio": "3:2",
              "alt": "Dues meitats d’un full",
              "peu": "P3 · El rastre del calc",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Un calc és una còpia feta resseguint un dibuix.</p><p>El mig full té dos forats al canell. El calc de Nina té els mateixos dos forats.</p><p>L’altra meitat del full era al sobre de l’encàrrec de P2. Els dos trossos encaixen.</p></details>"
        },
        {
          "id": "p4",
          "codi": "P4",
          "nom": "La venda",
          "tipus": "document",
          "paper": "carta",
          "imatges": [
            {
              "src": "imatges/p4.webp",
              "fitxer": "p4.webp",
              "proporcio": "3:2",
              "alt": "Document de venda",
              "peu": "P4 · La venda",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>El comprador aporta un document signat per Taddeo.</p><p>«Rebuts vuitanta ducats per l’original de Miquel Àngel. Si el pèrit rebutja l’autoria, tornaré avui el doble de la bestreta.»</p><p>La bestreta és el diner que es paga per avançat.</p></details>"
        },
        {
          "id": "p5",
          "codi": "P5",
          "nom": "El reflex del cop",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "imatges/p5.webp",
              "fitxer": "p5.webp",
              "proporcio": "3:2",
              "alt": "Declaració del mosso",
              "peu": "P5 · El reflex del cop",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>«Al mirall vaig veure el braç que colpejava Orazio. A l’esquena de qui va donar el cop hi havia dues escenes, l’una damunt de l’altra. A dalt, Adam jeia a la meva esquerra. A baix, a la meva esquerra també, hi havia la gran lona que cobria un grup de gent sota la pluja. Us dic on ho veia jo al mirall.»</p></details>"
        },
        {
          "id": "p6",
          "codi": "P6",
          "nom": "El registre de les carpetes",
          "tipus": "document",
          "paper": "inventari",
          "imatges": [
            {
              "src": "imatges/p6.webp",
              "fitxer": "p6.webp",
              "proporcio": "3:2",
              "alt": "Registre del porter",
              "peu": "P6 · El registre de les carpetes",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>El porter va comparar les cobertes amb els frescos abans de la reunió. A cada coberta hi havia la Creació d’Adam a dalt i el Diluvi a baix.</p><div class=\"graella caixa\"><table><tr><th scope=\"col\">Nom</th><th scope=\"col\">Escena de dalt</th><th scope=\"col\">Escena de baix</th></tr><tr><td>Nina</td><td>Com a la volta</td><td>Com a la volta</td></tr><tr><td>Taddeo</td><td>Invertida</td><td>Com a la volta</td></tr><tr><td>Caterina</td><td>Com a la volta</td><td>Invertida</td></tr><tr><td>Silvio</td><td>Invertida</td><td>Invertida</td></tr></table></div><p>Invertida vol dir reflectida d’esquerra a dreta. Els dibuixos de les cobertes són independents dels fulls que examinava Orazio.</p></details>"
        },
        {
          "id": "p7",
          "codi": "P7",
          "nom": "La comprovació del porter",
          "tipus": "document",
          "paper": "quadern",
          "imatges": [
            {
              "src": "imatges/p7.webp",
              "fitxer": "p7.webp",
              "proporcio": "3:2",
              "alt": "Nota del porter",
              "peu": "P7 · La comprovació del porter",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Les carpetes anaven fixades amb corretges segellades. Tots quatre segells continuaven intactes a la sortida.</p><p>El porter confirma que l’escala ja era a terra abans de la reunió.</p></details>"
        }
      ],
      "fitxa": [
        "La investigació",
        [
          [
            "El calc",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p1\">P1</a>, <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a> i <a class=\"enllac-intern\" href=\"#proves/p3\">P3</a>. Segueix el braç d’Adam a <a class=\"enllac-intern\" href=\"#arxiu/adam-nina\">F1</a> des de l’espatlla. El full pot ser «exactament com es veu a la volta»?",
            "Adam estén la mà … Ho sé perquè …",
            "El full el va fer … per encàrrec de …"
          ],
          [
            "La venda",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p4\">P4</a>. Compara-la amb el rebut de <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a>. Qui enganyava el comprador?",
            "A P2 en diu … i a P4 en diu …",
            "Si Orazio deia que era fals, … havia de tornar … ducats."
          ],
          [
            "El reflex",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p5\">P5</a>. Un mirall canvia l’esquerra i la dreta. A la primera fila tens un exemple inventat, una barca. Fes el mateix amb Adam i amb la lona. Per omplir l’última columna, mira <a class=\"enllac-intern\" href=\"#arxiu/diluvi\">F1 i F2</a>. Al final tria «com a la volta» o «invertida».",
            [
              [
                "Què busco?",
                "Al mirall",
                "De cara",
                "Al fresc"
              ],
              [
                "Una barca",
                "Dreta",
                "Esquerra",
                "Esquerra"
              ],
              [
                "Adam",
                "…",
                "…",
                "…"
              ],
              [
                "La lona",
                "…",
                "…",
                "…"
              ]
            ],
            "Exemple. De cara i al fresc, la barca és a la mateixa banda. La carpeta la duu com a la volta.",
            "Adam → La carpeta el duu …",
            "La lona → La carpeta la duu …",
            "Amb aquest resultat, busca la carpeta a <a class=\"enllac-intern\" href=\"#proves/p6\">P6</a>. Era de …"
          ],
          [
            "L’escala i els segells",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p7\">P7</a>. Orazio havia caigut? Algú podia haver canviat de carpeta?",
            "No va caure perquè …",
            "Ningú no podia canviar de carpeta perquè …"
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
      "objectiu": "Comprovar les versions amb els frescos de la volta i la història de la Capella Sixtina.",
      "documents": [
        {
          "id": "adam-nina",
          "nom": "Nina Orsini · F1 La Creació d’Adam",
          "autor": "Miquel Àngel",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f1-adam.webp",
              "fitxer": "f1-adam.webp",
              "proporcio": "60:29",
              "alt": "La Creació d’Adam, de Miquel Àngel",
              "peu": "La Creació d’Adam · Vista general",
              "llest": true
            },
            {
              "src": "imatges/f1-adam-detall.webp",
              "fitxer": "f1-adam-detall.webp",
              "proporcio": "4:3",
              "alt": "Detall d’Adam",
              "peu": "La Creació d’Adam · Detall",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Nina?</h2><p>«Vaig copiar la mà pel revers.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/miquel-angel\">Miquel Àngel Buonarroti →</a></p><h2>Què hi pots mirar?</h2><p>Mira l’escena sencera. A quin costat de la pintura jeu Adam? Posa el dit a l’espatlla i segueix el braç que estén. Quina mà és?</p><p>Compara-ho amb <a class=\"enllac-intern\" href=\"#proves/p1\">P1</a> i amb l’encàrrec de <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a>. Copiar és el mateix que enganyar?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.museivaticani.va/content/museivaticani/es/collezioni/musei/cappella-sistina/volta/storie-centrali/creazione-di-adamo.html\" target=\"_blank\" rel=\"noopener noreferrer\">Museus Vaticans | La Creació d’Adam ↗</a><details><summary>Necessites ajuda?</summary><p>Posa’t en la mateixa postura que Adam. Estén el braç que ell estén i mira quina mà has fet servir.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/nina-orsini\">Torna a la declaració de Nina →</a></p></div>"
        },
        {
          "id": "poema",
          "nom": "Nina Orsini · F5 Miquel Àngel. Rime, poema 5",
          "autor": "Miquel Àngel",
          "tipus": "document",
          "paper": "antic",
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Nina?</h2><p>«Em van pagar com a copista. No vaig imitar cap firma.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/miquel-angel\">Miquel Àngel Buonarroti →</a></p><h2>Què hi pots mirar?</h2><p><em lang=\"it\">«e ’l pennel sopra ’l viso tuttavia / mel fa, gocciando, un ricco pavimento»</em><br>«I el pinzell, degotant-me contínuament damunt la cara, me la converteix en un paviment ben ric.»</p><p>Què exagera el poeta? Què explica sobre pintar una volta?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://it.wikisource.org/wiki/Rime_%28Michelangelo%29/5._I%27_ho_gi%C3%A0_fatto_un_gozzo_in_questo_stento\" target=\"_blank\" rel=\"noopener noreferrer\">Miquel Àngel | Rime, poema 5 ↗</a><details><summary>Necessites ajuda?</summary><p><b>Pennel</b> vol dir pinzell, <b>viso</b> vol dir cara i <b>gocciando</b> vol dir degotant. Un paviment és un terra decorat amb moltes peces de colors.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/nina-orsini\">Torna a la declaració de Nina →</a></p></div>"
        },
        {
          "id": "volta",
          "nom": "Taddeo Greco · F3 La volta de la Capella Sixtina",
          "autor": "Miquel Àngel",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f1-adam.webp",
              "fitxer": "f1-adam.webp",
              "proporcio": "60:29",
              "alt": "La Creació d’Adam, de Miquel Àngel",
              "peu": "La Creació d’Adam · Vista general",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Taddeo?</h2><p>«És la mà d’Adam, exactament com es veu a la volta.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/juli\">Juli II →</a><br><a class=\"enllac-intern\" href=\"#testimonis/miquel-angel\">Miquel Àngel Buonarroti →</a></p><h2>Què hi pots mirar?</h2><p>Busca qui va encarregar la volta i quan es va acabar. Què es podia veure el novembre del 1512?</p><p>Compara la frase de Taddeo amb el braç d’Adam. Després mira <a class=\"enllac-intern\" href=\"#proves/p4\">P4</a>.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.museivaticani.va/content/museivaticani/it/collezioni/musei/cappella-sistina/volta.html\" target=\"_blank\" rel=\"noopener noreferrer\">Museus Vaticans | La volta ↗</a><details><summary>Necessites ajuda?</summary><p>La pàgina és en italià. <b>Volta</b> vol dir volta, el sostre corbat. <b>Ognissanti</b> vol dir Tots Sants.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/taddeo-greco\">Torna a la declaració de Taddeo →</a></p></div>"
        },
        {
          "id": "capella",
          "nom": "Caterina Nelli · F4 Història de la Capella Sixtina",
          "tipus": "document",
          "paper": "antic",
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Caterina?</h2><p>«Deia que les parets són del temps de Sixt IV i la volta, del temps de Juli II.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/sixt\">Sixt IV →</a><br><a class=\"enllac-intern\" href=\"#testimonis/juli\">Juli II →</a></p><h2>Què hi pots mirar?</h2><p>Fes una línia del temps amb els dos papes. Escriu què es va pintar a cada època.</p><p>Quina part de la capella serveix per comprovar les carpetes, les parets o la volta?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/cappella-sistina/storia-cappella-sistina.html\" target=\"_blank\" rel=\"noopener noreferrer\">Museus Vaticans | Història de la Capella Sixtina ↗</a><details><summary>Necessites ajuda?</summary><p>La pàgina és en anglès. <b>Walls</b> vol dir parets i <b>ceiling</b> vol dir sostre. <b>Last Judgment</b> és el Judici Final.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/caterina-nelli\">Torna a la declaració de Caterina →</a></p></div>"
        },
        {
          "id": "diluvi",
          "nom": "Silvio Fanti · F1 i F2 Dues escenes i un mirall",
          "autor": "Miquel Àngel",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f1-adam.webp",
              "fitxer": "f1-adam.webp",
              "proporcio": "60:29",
              "alt": "La Creació d’Adam, de Miquel Àngel",
              "peu": "La Creació d’Adam · Vista general",
              "llest": true
            },
            {
              "src": "imatges/f2-diluvi.webp",
              "fitxer": "f2-diluvi.webp",
              "proporcio": "120:59",
              "alt": "El Diluvi universal, de Miquel Àngel",
              "peu": "El Diluvi universal · Vista general",
              "llest": true
            },
            {
              "src": "imatges/f2-diluvi-detall.webp",
              "fitxer": "f2-diluvi-detall.webp",
              "proporcio": "4:3",
              "alt": "Detall del Diluvi universal",
              "peu": "El Diluvi universal · Detall",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Silvio?</h2><p>«Els copistes necessitaven el mirall dret.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/miquel-angel\">Miquel Àngel Buonarroti →</a></p><h2>Què hi pots mirar?</h2><p>Busca Adam a la Creació. Busca al Diluvi la gran lona que tapa un grup de gent. Apunta a quin costat de cada pintura són.</p><p>Compara-ho amb el que veia el mosso al mirall a <a class=\"enllac-intern\" href=\"#proves/p5\">P5</a>. Gira cada escena una sola vegada.</p><p>Fixa’t també en un home que carrega algú. En què s’assembla al cos d’Adam i en què no?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.museivaticani.va/content/museivaticani/it/collezioni/musei/cappella-sistina/volta/storie-centrali/diluvio-universale.html\" target=\"_blank\" rel=\"noopener noreferrer\">Museus Vaticans | El Diluvi universal ↗</a><a class=\"font-externa\" href=\"https://www.museivaticani.va/content/museivaticani/es/collezioni/musei/cappella-sistina/volta/storie-centrali/creazione-di-adamo.html\" target=\"_blank\" rel=\"noopener noreferrer\">Museus Vaticans | La Creació d’Adam ↗</a><details><summary>Necessites ajuda?</summary><p>Dibuixa un rectangle i fes-hi un punt on és Adam. Mira el full en un mirall. El punt és al mateix costat?</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/silvio-fanti\">Torna a la declaració de Silvio →</a></p></div>"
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
                "Nina",
                "…",
                "…",
                "…"
              ],
              [
                "Taddeo",
                "…",
                "…",
                "…"
              ],
              [
                "Caterina",
                "F4 · Història de la Capella Sixtina",
                "Les parets són del temps de Sixt IV i la volta, del temps de Juli II",
                "És possible. És cert el que diu de la capella, però no diu on era"
              ],
              [
                "Silvio",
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
            "<strong>Situeu la ciutat.</strong> Mostreu Roma en un mapa. Qui hi manava el 1512? Com feia servir l’art?",
            "<strong>Ensenyeu el lloc.</strong> Mostreu la Capella Sixtina. Què s’hi podia veure el novembre del 1512? Què inventa el joc?",
            "<strong>Presenteu tres persones reals.</strong> Miquel Àngel, Juli II i Sixt IV. Digueu qui ja era mort el 1512 i què va encarregar cada papa.",
            "<strong>Obra A · La Creació d’Adam.</strong> Parla un membre de la parella. Segueix el braç des de l’espatlla. Quina mà estén Adam? A quin costat de la imatge és?",
            "<strong>Obra B · El Diluvi universal.</strong> Parla l’altre membre. Marca la lona i compara’n el lloc amb el que veia el mosso al mirall.",
            "<strong>Font escrita · Rime, poema 5.</strong> Llegiu els dos versos. Què explica el pintor sobre la seva feina? Què exagera?",
            "<strong>Comproveu una declaració.</strong> Què diu un sospitós? Contrasteu-ho amb un fresc. Què podeu confirmar i què és una deducció?",
            "<strong>Defenseu l’acusació.</strong> Separeu dues coses. Qui va enganyar el comprador? Qui va donar el cop? Per a la segona no feu servir cap rebut. Relacioneu mòbil, oportunitat i dues proves numerades. Descarteu una alternativa. Digueu en una frase quina prova us ha fet canviar o mantenir la primera hipòtesi.",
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
        "Obriu el guió del judici i feu un sol Canva de 10 diapositives per parella. Incloeu les tres figures reals, les dues obres amb detalls marcats i dos versos de Miquel Àngel. Cadascú explica una obra. Assageu 4 minuts i lliureu el Canva a Classroom."
      ]
    }
  ],
  "credits": [
    "Portades, escenes i retrats recreats amb IA. Els marcadors són moderns. Les proves P1–P7 són fictícies.",
    "<a href=\"https://commons.wikimedia.org/wiki/File:Creaci%C3%B3n_de_Ad%C3%A1n.jpg\">La Creació d’Adam, de Miquel Àngel</a> · commons.wikimedia.org · Reproducció o detall.",
    "<a href=\"https://commons.wikimedia.org/wiki/File:The_Deluge_after_restoration.jpg\">El Diluvi universal, de Miquel Àngel</a> · commons.wikimedia.org · Reproducció o detall."
  ]
}

// Activa les imatges que ja s'han desat
CAS.carpetes.forEach(c => c.documents.forEach(d => [...(d.imatges || []), ...(d.retrat ? [d.retrat] : [])].forEach(m => { if (IMATGES_LLESTES.includes(m.fitxer)) m.llest = true })))

