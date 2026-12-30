/* EXPEDIENT 02 — ELS COMPTES DEL BANQUER
   Arxiu gràfic incorporat.
   ATENCIÓ: aquest fitxer és públic. */
const IMATGES_LLESTES = ["victima.webp","escena.webp","sospitos-a.webp","sospitos-b.webp","sospitos-c.webp","sospitos-d.webp","testimoni-1.webp","testimoni-2.webp","testimoni-3.webp","p1.webp","p2.webp","p3.webp","p4.webp","p5.webp","p6.webp","p7.webp","f1-facana.webp","f1-capella.webp","f4-inscripcio.webp","f3-altar.webp","f3-altar-detall.webp","f2-paret-est.webp","f2-detall.webp"]

const CAS = {
  "num": "02",
  "titol": "Els comptes del banquer",
  "ciutat": "Florència",
  "estat": "Cas obert",
  "foto": {
    "src": "../../imatges/indici-02.webp",
    "alt": "Expedient 02. Monedes i llibre de comptes.",
    "nota": "Palau Medici",
    "llest": true
  },
  "fitxa": [
    [
      "Ciutat",
      "Florència"
    ],
    [
      "Data del descobriment",
      "12 de novembre de 1463"
    ],
    [
      "Víctima",
      "Niccolò Vanni"
    ],
    [
      "Edat",
      "51 anys"
    ],
    [
      "Professió",
      "Soci d’una petita banca"
    ],
    [
      "Lloc del crim",
      "Cambra dels comptes del Palau dels Medici, a la via Larga"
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
          "text": "<div class=\"acta\"><p>Florència · 12 de novembre de 1463</p><h2>Què ha passat?</h2><p>Avui, quan ha sonat la campana del migdia, l’ajudant de la banca ha sentit la veu de Niccolò, un crit i un cop. Era a l’altra banda de la porta. Ha obert de seguida i l’ha trobat mort. Algú li havia donat un cop al cap.</p><h2>Què hi havia?</h2><p>A terra hi havia un pes de balança tacat de sang. Una persona fugia per la sortida del pati. Anava d’esquena i duia la caputxa posada.</p><h2>I els diners?</h2><p>El seu soci, Rinaldo Corsi, ha obert la caixa davant dels guàrdies. Ha comptat les monedes dues vegades. Hi ha exactament el que diu el llibre.</p><h2>Qui hi podia entrar?</h2><p>Ahir Niccolò va convocar quatre persones per revisar els comptes. Només elles i Niccolò podien entrar a la cambra a aquella hora. Totes van rebre la mateixa nota.</p><p>«Si els àngels van desaparèixer fa quatre anys, per què encara els veig?»</p><h2>Què donem per segur?</h2><p>La persona que ha fugit va donar el cop. Ningú no la va ajudar.</p><span>Investigació oberta</span></div>"
        },
        {
          "id": "victima",
          "nom": "Fitxa de la víctima",
          "tipus": "fitxa",
          "titol": "Niccolò Vanni",
          "retrat": {
            "src": "imatges/victima.webp",
            "fitxer": "victima.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Niccolò Vanni",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Niccolò Vanni"
            ],
            [
              "Edat",
              "51 anys"
            ],
            [
              "Professió",
              "Soci d’una petita banca"
            ],
            [
              "Ciutat",
              "Florència"
            ]
          ],
          "text": [
            "Niccolò portava la banca amb un altre soci, Rinaldo Corsi. Un soci és una persona que comparteix un negoci. La banca avançava diners als proveïdors del palau. Un proveïdor és qui ven materials o ofereix una feina.",
            "Tenia una filla, Bianca. Desconfiava de tothom i anotava en un llibre qualsevol moviment de diners. Havia convocat quatre persones per revisar els comptes d’una obra acabada feia quatre anys."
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
              "alt": "Cambra dels comptes amb tres marcadors. 1 a terra, 2 a la taula i 3 a la sortida del pati.",
              "peu": "Recreació del joc. Els números grocs són per observar la foto.",
              "llest": true
            }
          ],
          "text": [
            "La cambra té una porta al corredor i una sortida al pati. Una cortina amaga part de la taula. A l’altra banda del pati hi ha el taulell de canvi. En un taulell de canvi es canviaven monedes i es deia quant valien les joies.",
            "Aquesta cambra és inventada. No la busqueu al plànol del palau real."
          ]
        },
        {
          "id": "elements",
          "nom": "Anotacions de l’inspector",
          "tipus": "document",
          "paper": "inspector",
          "portada": "elements",
          "text": "<p class=\"dia\">Florència, 12 de novembre de 1463</p><p>Rinaldo ha comptat els diners dues vegades. Jo era al costat dels guàrdies. La quantitat coincideix amb el llibre.</p><p>L’ajudant ha vist fugir algú <u>d’esquena</u>. Duia la caputxa posada i no li ha vist la cara.</p><p>M’he quedat una de les notes que va enviar Niccolò. Parla d’uns àngels. Encara no sé de quins.</p><p class=\"marge\"><s>No hi ha cap problema amb els pagaments.</s><br>Rectifico. Que la caixa quadri només vol dir això, que la caixa quadra.</p>"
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
                "2 · Taula",
                "…",
                "…",
                "…"
              ],
              [
                "3 · Sortida",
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
      "avis": "Una coartada situa una persona en un altre lloc a l’hora del crim. Compareu les quatre declaracions entre elles i no doneu cap frase per bona fins que un document la confirmi.",
      "documents": [
        {
          "id": "bianca-vanni",
          "nom": "Bianca Vanni",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-a.webp",
            "fitxer": "sospitos-a.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Bianca Vanni",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Bianca Vanni"
            ],
            [
              "Edat",
              "26 anys"
            ],
            [
              "Relació amb la víctima",
              "Filla"
            ],
            [
              "Possible mòbil",
              "Un casament que no volia"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Al taulell de canvi</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què vas discutir amb el teu pare?",
              "resposta": [
                "Em volia casar amb un vidu que li devia diners. Li sortia més barat tenir un gendre que perseguir un deutor. Un deutor és algú que deu diners."
              ]
            },
            {
              "pregunta": "On eres quan va sonar la campana?",
              "resposta": [
                "Al taulell de canvi. Volia saber quant valien unes arracades."
              ]
            },
            {
              "pregunta": "Per què duies un farcell?",
              "resposta": [
                "Eren les meves coses. D’acord, volia fugir. Si el meu pare ho hagués sabut, hauria tancat la porta de casa amb mi a dins. Però d’aquí a matar-lo hi ha un bon tros."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "El taulell és a l’altra banda del pati. Pregunteu a Cosimo de’ Medici per què en aquest palau entra tanta gent a parlar de diners."
              ]
            }
          ]
        },
        {
          "id": "rinaldo-corsi",
          "nom": "Rinaldo Corsi",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-b.webp",
            "fitxer": "sospitos-b.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Rinaldo Corsi",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Rinaldo Corsi"
            ],
            [
              "Edat",
              "44 anys"
            ],
            [
              "Relació amb la víctima",
              "Soci de la banca"
            ],
            [
              "Possible mòbil",
              "Niccolò el volia fer fora del negoci"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Al pati, esperant per entrar</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Què vas trobar quan vas obrir la caixa?",
              "resposta": [
                "Feia setmanes que en Niccolò deia que ens robaven. He comptat les monedes dues vegades davant dels guàrdies i no hi falta ni un florí. Tots els pagaments porten el meu vistiplau, i no me n’amago."
              ]
            },
            {
              "pregunta": "On eres al migdia?",
              "resposta": [
                "Al pati, esperant el moment d’entrar i mirant cap al taulell. Portava la capa grisa de la banca, com sempre. No sé si algú em va reconèixer, perquè feia fred i duia la caputxa posada."
              ]
            },
            {
              "pregunta": "Vas pagar deutes de joc amb diners del negoci?",
              "resposta": [
                "Vaig demanar un avançament. No vaig dir per a què era. Ell em volia fer fora per això."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "La caixa quadra. Per saber què es va demanar al pintor, busqueu la correspondència dels Medici. La correspondència són les cartes. Pregunteu a Piero de’ Medici."
              ]
            }
          ]
        },
        {
          "id": "agnese-lotti",
          "nom": "Agnese Lotti",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-c.webp",
            "fitxer": "sospitos-c.webp",
            "proporcio": "4:5",
            "alt": "Retrat d’Agnese Lotti",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Agnese Lotti"
            ],
            [
              "Edat",
              "37 anys"
            ],
            [
              "Relació amb la víctima",
              "Intermediària dels tallers. Cobrava de la banca i pagava els artesans"
            ],
            [
              "Possible mòbil",
              "La revisió dels pagaments que cobrava"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Al taulell de canvi, amb Bianca</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Com funcionaven els pagaments?",
              "resposta": [
                "Jo cobrava de la banca i després pagava els artesans. Cada taller treballava al seu ritme i jo no podia ser a tot arreu. Sovint signava per feines que no havia fet amb les meves mans."
              ]
            },
            {
              "pregunta": "Què saps dels caps vermells de la capella?",
              "resposta": [
                "L’amo els volia fora. Em van assegurar que els havien esborrat tots. Una ordre d’un Medici es compleix."
              ]
            },
            {
              "pregunta": "On eres quan va sonar la campana?",
              "resposta": [
                "Al taulell, amb Bianca. La meva capa era al penjador. Vaig perdre el fermall fa setmanes. Un fermall és la peça que tanca la capa."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Pregunteu a Piero de’ Medici què va demanar. I pregunteu a Benozzo Gozzoli què hi va pintar."
              ]
            }
          ]
        },
        {
          "id": "neri-fabbri",
          "nom": "Neri Fabbri",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-d.webp",
            "fitxer": "sospitos-d.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Neri Fabbri",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Neri Fabbri"
            ],
            [
              "Edat",
              "31 anys"
            ],
            [
              "Relació amb la víctima",
              "Venia pigments, els colors per pintar"
            ],
            [
              "Possible mòbil",
              "Niccolò el volia denunciar"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Al pati, amb una capa grisa</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què Niccolò et volia denunciar?",
              "resposta": [
                "Vaig canviar part d’un pigment car per un de més barat. Ho vaig tornar a pagar. Ell encara em deia lladre."
              ]
            },
            {
              "pregunta": "On eres al migdia?",
              "resposta": [
                "Al pati, a l’ombra, on ningú no em pogués demanar res. Sí, duia una capa grisa. Mitja Florència en té una."
              ]
            },
            {
              "pregunta": "Què vas veure a la capella?",
              "resposta": [
                "A les parets hi ha gent vestida com prínceps. Entre la gentada, un home porta lletres al barret. Jo sé qui és."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Mireu què hi ha escrit al barret. Després pregunteu-ho a Benozzo Gozzoli."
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
          "id": "cosimo",
          "nom": "Cosimo de’ Medici",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-1.webp",
            "fitxer": "testimoni-1.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Cosimo de’ Medici",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Cosimo de’ Medici"
            ],
            [
              "Ens hi envia…",
              "Bianca Vanni <span class=\"cita\">«Pregunteu a Cosimo de’ Medici per què en aquest palau entra tanta gent a parlar de diners.»</span>"
            ],
            [
              "Volem comprovar…",
              "Com era el palau i per què s’hi rebien convidats"
            ]
          ],
          "text": [
            "És banquer i cap de la família Medici. Va encarregar el palau. Coneix l’edifici i sap per què el va voler així. No pot dir qui era al taulell al migdia. Això ho ha de dir algú que hi fos."
          ],
          "interrogatori": [
            {
              "pregunta": "Per què una família de banquers necessita un palau?",
              "resposta": [
                "La gent ens confia els seus diners. Quan un client veu una casa gran i ben feta, pensa que som rics i de fiar. Per això la vaig encarregar a un bon arquitecte, Michelozzo."
              ]
            },
            {
              "pregunta": "Què veu un convidat quan arriba?",
              "resposta": [
                "A baix veu blocs de pedra que sobresurten, com els d’una fortalesa. Als pisos de dalt la pedra és més llisa. A dins hi ha un pati i, al primer pis, una capella privada."
              ]
            },
            {
              "pregunta": "Què hi guanyeu pagant artistes?",
              "resposta": [
                "D’això se’n diu mecenatge. Un mecenes paga obres d’art i també guanya prestigi. Mireu qui viatja al costat dels Reis Mags a la capella. Els convidats hi podien reconèixer cares de la ciutat."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/palau\">Obre F1 i compara la pedra de cada pis →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/bianca-vanni\">Torna a la declaració de Bianca →</a>"
          ]
        },
        {
          "id": "piero",
          "nom": "Piero de’ Medici",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-2.webp",
            "fitxer": "testimoni-2.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Piero de’ Medici",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Piero de’ Medici"
            ],
            [
              "Ens hi envia…",
              "Rinaldo Corsi <span class=\"cita\">«Per saber què es va demanar al pintor, busqueu la correspondència dels Medici.»</span><br>Agnese Lotti <span class=\"cita\">«Pregunteu a Piero de’ Medici què va demanar.»</span>"
            ],
            [
              "Volem comprovar…",
              "Què es va demanar al pintor i si una ordre demostra que la feina es va fer"
            ]
          ],
          "text": [
            "És fill de Cosimo. Seguia de prop les pintures de la capella i rebia cartes del pintor. Sap què va demanar. No sap què hi ha apuntat a la caixa de Niccolò."
          ],
          "interrogatori": [
            {
              "pregunta": "Qui decidia què es pintava?",
              "resposta": [
                "Benozzo pintava i jo volia saber com anava la feina. Quan era fora de Florència, ens escrivíem. Roberto Martelli també hi deia la seva."
              ]
            },
            {
              "pregunta": "Què no et va agradar de la pintura?",
              "resposta": [
                "Uns serafins que hi havia al cel, prop de l’altar. Un serafí és un àngel que es representa només amb un cap i unes ales. Volia que els traguessin."
              ]
            },
            {
              "pregunta": "Si tu ho demanaves, ja estava fet?",
              "resposta": [
                "No sempre. Una ordre explica què volia jo. Per saber què va passar, busqueu qui va defensar els serafins i mireu què hi ha a la paret."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/cartes\">Obre F4 i busca qui opinava sobre els serafins →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/angels\">Obre F3 i mira la paret de l’altar →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/rinaldo-corsi\">Torna a la declaració de Rinaldo →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/agnese-lotti\">Torna a la declaració d’Agnese →</a>"
          ]
        },
        {
          "id": "gozzoli",
          "nom": "Benozzo Gozzoli",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-3.webp",
            "fitxer": "testimoni-3.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Benozzo Gozzoli",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Benozzo Gozzoli"
            ],
            [
              "Ens hi envia…",
              "Agnese Lotti <span class=\"cita\">«Pregunteu a Benozzo Gozzoli què hi va pintar.»</span><br>Neri Fabbri <span class=\"cita\">«Mireu què hi ha escrit al barret.»</span>"
            ],
            [
              "Volem comprovar…",
              "Què hi ha pintat prop de l’altar i qui és l’home del barret"
            ]
          ],
          "text": [
            "És el pintor de la capella. Coneix cada paret i sap què hi va pintar. Cap al 1463 va marxar a San Gimignano. No consta que fos a Florència el dia del crim i no pot dir on era ningú al migdia."
          ],
          "interrogatori": [
            {
              "pregunta": "Com podem saber qui va fer la pintura?",
              "resposta": [
                "Entre la gent que acompanya els Reis Mags hi ha un home amb lletres al barret. Són dues paraules en llatí. Busqueu-les i copieu-les tal com estan escrites."
              ]
            },
            {
              "pregunta": "Tots els àngels són iguals?",
              "resposta": [
                "No. N’hi ha de drets i n’hi ha d’agenollats. Per damunt seu, al cel, n’hi ha uns altres que només tenen cap i ales. Mireu de quin color són i compteu les ales que envolten cada cara."
              ]
            },
            {
              "pregunta": "És important on es troba cada pintura?",
              "resposta": [
                "Sí. El seguici dels Reis Mags és a les parets de la sala. El seguici és el grup que els acompanya. Els àngels són a l’espai de l’altar, que s’anomena scarsella. Si els busqueu entre els cavalls, no els trobareu."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/angels\">Obre F3 i mira els colors dels àngels →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/viatge\">Obre F2 i busca el barret →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/agnese-lotti\">Torna a la declaració d’Agnese →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/neri-fabbri\">Torna a la declaració de Neri →</a>"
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
      "objectiu": "Relacionar els comptes, les marques i les declaracions per saber què es va pagar i qui era a la cambra.",
      "documents": [
        {
          "id": "p1",
          "codi": "P1",
          "nom": "Caixa dels encàrrecs",
          "tipus": "document",
          "paper": "registre",
          "imatges": [
            {
              "src": "imatges/p1.webp",
              "fitxer": "p1.webp",
              "proporcio": "3:2",
              "alt": "Full del llibre de caixa de 1459",
              "peu": "P1 · Caixa dels encàrrecs",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Extracte de 1459. Un extracte és un resum dels moviments de diners. Totes les sortides són per a la mateixa capella i porten el vistiplau de Rinaldo Corsi.</p><div class=\"graella caixa\"><table><tr><th scope=\"col\">Data</th><th scope=\"col\">Rebut</th><th scope=\"col\">Concepte</th><th scope=\"col\">Florins</th></tr><tr><td></td><td></td><td>Saldo inicial</td><td>100</td></tr><tr><td>03/08</td><td>R17</td><td>Preparació del mur</td><td>24</td></tr><tr><td>10/08</td><td>R18</td><td>Pigments i pa d’or</td><td>32</td></tr><tr><td>21/11</td><td>R19</td><td>Retirada definitiva de tots els caps alats vermells de la zona de l’altar</td><td>18</td></tr><tr><td>30/11</td><td>R20</td><td>Desmuntatge de bastides</td><td>12</td></tr><tr><td></td><td></td><td>Saldo de tancament</td><td>14</td></tr></table></div><p>La caixa es va segellar fins a la revisió. Avui, en obrir-la, hi ha 14 florins.</p><p>El saldo són els diners que queden. El pa d’or són làmines molt fines d’or. Les bastides són les plataformes per treballar enlaire.</p></details>"
        },
        {
          "id": "p2",
          "codi": "P2",
          "nom": "Quadern dels operaris",
          "tipus": "document",
          "paper": "quadern",
          "imatges": [
            {
              "src": "imatges/p2.webp",
              "fitxer": "p2.webp",
              "proporcio": "3:2",
              "alt": "Pàgines d’un quadern de feina",
              "peu": "P2 · Quadern dels operaris",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Feines certificades, amb rebut i signatura dels treballadors.</p><p>R17 · R18 · R20</p><p>A la pàgina de R19 hi diu «Ordre en discussió. Cap operari enviat».</p><p>La revisió confirma que cap altre taller va intervenir i que no es van tornar a pintar els caps.</p></details>"
        },
        {
          "id": "p3",
          "codi": "P3",
          "nom": "El taló del cobrament",
          "tipus": "document",
          "paper": "mostrari",
          "imatges": [
            {
              "src": "imatges/p3.webp",
              "fitxer": "p3.webp",
              "proporcio": "3:2",
              "alt": "Rebut i registre de marques de proveïdors",
              "peu": "P3 · El taló del cobrament",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>El rebut R19 diu «Lliurat en mà a la persona titular de la marca de les dues claus creuades».</p><p>La caixa només paga al titular en persona. El registre de marques no hi posa noms, només oficis.</p><div class=\"graella caixa\"><table><tr><th scope=\"col\">Marca</th><th scope=\"col\">Ofici de la persona titular</th></tr><tr><td>Una clau sola</td><td>Venda de pigments</td></tr><tr><td>Dues claus creuades</td><td>Cobrament i pagament de tallers</td></tr><tr><td>Una balança</td><td>Socis de la banca</td></tr></table></div></details>"
        },
        {
          "id": "p4",
          "codi": "P4",
          "nom": "Declaració de l’ajudant",
          "tipus": "document",
          "paper": "carta",
          "imatges": [
            {
              "src": "imatges/p4.webp",
              "fitxer": "p4.webp",
              "proporcio": "3:2",
              "alt": "Declaració manuscrita",
              "peu": "P4 · Declaració de l’ajudant",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>«A la llum del pati vaig veure una capa grisa. La persona que fugia es va enganxar al ganxo de la porta. Una meitat del fermall va caure als meus peus. L’altra va quedar cosida a la capa. No vaig veure la cara.»</p></details>"
        },
        {
          "id": "p5",
          "codi": "P5",
          "nom": "El penjador i les capes",
          "tipus": "document",
          "paper": "inventari",
          "imatges": [
            {
              "src": "imatges/p5.webp",
              "fitxer": "p5.webp",
              "proporcio": "3:2",
              "alt": "Nota del porter sobre les capes",
              "peu": "P5 · El penjador i les capes",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Just abans de la campanada, el porter va veure els quatre citats. Tots duien la capa posada i al penjador no n’hi havia cap.</p><div class=\"graella caixa\"><table><tr><th scope=\"col\">Nom</th><th scope=\"col\">Fermall de la capa</th></tr><tr><td>Bianca</td><td>Fusta</td></tr><tr><td>Neri</td><td>Fusta</td></tr><tr><td>Rinaldo</td><td>Metall</td></tr><tr><td>Agnese</td><td>Metall</td></tr></table></div><p>El porter també va veure una taca vermella a la màniga de Neri. Ell assegura que és pigment.</p><p>Els dos fermalls de metall són del mateix orfebre. Un orfebre treballa els metalls. El fragment trobat a terra és de metall. El model és corrent.</p></details>"
        },
        {
          "id": "p6",
          "codi": "P6",
          "nom": "El taulell de canvi",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "imatges/p6.webp",
              "fitxer": "p6.webp",
              "proporcio": "3:2",
              "alt": "Declaració de la canviadora",
              "peu": "P6 · El taulell de canvi",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Declara la canviadora.</p><p>«Bianca era amb mi al taulell. Totes dues vam veure un home pel finestró durant tota la campanada, fins que l’ajudant va cridar. Duia la caputxa posada i no li vam veure la cara. El fermall de la capa li brillava amb el sol. Al taulell no hi havia ningú més.»</p><p>El finestró dona a l’extrem oposat del pati, lluny de la sortida de la cambra.</p></details>"
        },
        {
          "id": "p7",
          "codi": "P7",
          "nom": "Informe de l’orfebre",
          "tipus": "document",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/p7.webp",
              "fitxer": "p7.webp",
              "proporcio": "3:2",
              "alt": "Informe de l’orfebre",
              "peu": "P7 · Informe de l’orfebre",
              "llest": true
            }
          ],
          "text": "<p class=\"avis\">Aquest informe està segellat. Primer escriu a la llibreta la hipòtesi de l’apartat 02.</p><details class=\"transcripcio-prova segellat\"><summary>Ja he escrit la hipòtesi. Obre l’informe</summary><p>L’orfebre ha provat el fragment amb els dos fermalls metàl·lics.</p><p>El de Rinaldo es conserva sencer. A l’altre li falta una meitat. Les vores trencades i una ratlla gravada encaixen exactament amb el fragment recollit per l’ajudant.</p><p>Els guàrdies van retenir els quatre citats abans que s’intercanviessin cap peça de roba.</p></details>"
        }
      ],
      "fitxa": [
        "La investigació",
        [
          [
            "Els comptes",
            "Examina <a class=\"enllac-intern\" href=\"#proves/p1\">P1</a>, <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a> i <a class=\"enllac-intern\" href=\"#proves/p3\">P3</a>. Refés els càlculs amb totes les sortides i també només amb les feines certificades. Què no quadra, encara que la caixa quadri? Qui en va treure profit?",
            "Els meus càlculs i la meva explicació → …"
          ],
          [
            "El recorregut",
            "Fes un plànol de la cambra, el pati i el taulell amb <a class=\"enllac-intern\" href=\"#proves/p4\">P4</a>, <a class=\"enllac-intern\" href=\"#proves/p5\">P5</a> i <a class=\"enllac-intern\" href=\"#proves/p6\">P6</a>. Identifica l’home del finestró. Situa-hi tothom i argumenta qui era a la cambra.",
            "El meu plànol i el meu raonament → …"
          ],
          [
            "Les falses aparences",
            "Hi ha indicis contra més d’una persona. Quins resisteixen quan els creues amb altres proves?",
            [
              [
                "Indici",
                "Contra qui apunta?",
                "És concloent? Per què?"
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
            ]
          ],
          [
            "El fermall",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p7\">P7</a> només quan hagis escrit la teva hipòtesi. La confirma o l’has de corregir?",
            "P7 confirma / canvia la meva hipòtesi perquè …"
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
      "objectiu": "Comprovar les quatre versions amb el palau, les pintures de la capella i les cartes dels Medici.",
      "documents": [
        {
          "id": "palau",
          "nom": "Bianca Vanni · F1 El palau i la capella",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f1-facana.webp",
              "fitxer": "f1-facana.webp",
              "proporcio": "3:2",
              "alt": "Façana del Palau Medici Riccardi",
              "peu": "El palau · Façana",
              "llest": true
            },
            {
              "src": "imatges/f1-capella.webp",
              "fitxer": "f1-capella.webp",
              "proporcio": "3:2",
              "alt": "Interior de la capella dels Reis Mags",
              "peu": "La capella dels Reis Mags · Vista general",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Bianca?</h2><p>«Al taulell de canvi. Volia saber quant valien unes arracades.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/cosimo\">Cosimo de’ Medici →</a></p><h2>Què hi pots mirar?</h2><p>Compara la pedra de la planta baixa amb la dels pisos de dalt. Quina impressió havia de causar en un client de la banca?</p><p>Investiga qui va encarregar el palau, qui el va projectar i com s’entrava a la capella. Què ens diu això sobre l’ús polític de l’art?</p><p>La façana d’avui és més llarga que la del 1463. La família Riccardi la va ampliar al segle XVII.</p><p>El taulell de canvi és inventat pel joc. Què pot confirmar aquesta font sobre Bianca i què no?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://mediateca.palazzomediciriccardi.it/works_and_environment/facciata-ed-esterno/\" target=\"_blank\" rel=\"noopener noreferrer\">Mediateca del palau | La façana i l’exterior ↗</a><a class=\"font-externa\" href=\"https://www.palazzomediciriccardi.it/cappella-dei-magi/\" target=\"_blank\" rel=\"noopener noreferrer\">Palazzo Medici Riccardi | La capella dels Reis Mags ↗</a><details><summary>Necessites ajuda?</summary><p>Les fitxes són en italià. <b>Bugnato</b> és la pedra que sobresurt. <b>Committente</b> és qui encarrega l’obra. <b>Cappella</b> vol dir capella.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/bianca-vanni\">Torna a la declaració de Bianca →</a></p></div>"
        },
        {
          "id": "cartes",
          "nom": "Rinaldo Corsi · F4 Les cartes i les inscripcions",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f4-inscripcio.webp",
              "fitxer": "f4-inscripcio.webp",
              "proporcio": "4:3",
              "alt": "Detall amb una inscripció pintada a la paret est de la capella",
              "peu": "La capella dels Reis Mags · Detall de la paret est",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Rinaldo?</h2><p>«La caixa quadra. Per saber què es va demanar al pintor, busqueu la correspondència dels Medici.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/piero\">Piero de’ Medici →</a></p><h2>Què hi pots mirar?</h2><p>Es conserven quatre cartes de l’estiu del 1459 sobre les pintures. A partir del resum de la mediateca, reconstrueix la discussió sobre els serafins. Qui hi va intervenir i com va acabar?</p><p>A la mateixa pàgina busca l’apartat de les inscripcions. Copia’n una i apunta on és.</p><p>Les paraules pintades són una font del segle XV. El resum de les cartes és un text d’avui. Quina diferència hi ha a l’hora de citar-los?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://mediateca.palazzomediciriccardi.it/works_and_environment/il-viaggio-dei-magi/\" target=\"_blank\" rel=\"noopener noreferrer\">Mediateca del palau | Il viaggio dei Magi. Imatges, inscripcions i estudi ↗</a><a class=\"font-externa\" href=\"https://mediateca.palazzomediciriccardi.it/works_and_environment/angeli-cantori-e-adoranti/\" target=\"_blank\" rel=\"noopener noreferrer\">Mediateca del palau | Angeli cantori e adoranti. Fotografies i cartes comentades ↗</a><a class=\"font-externa\" href=\"https://www.museobenozzogozzoli.it/scopri-benozzo-e-il-suo-museo/la-biografia-di-benozzo/firenze-e-san-gimignano/\" target=\"_blank\" rel=\"noopener noreferrer\">Museo Benozzo Gozzoli | L’encàrrec i la vida del pintor a Florència ↗</a><details><summary>Necessites ajuda?</summary><p><b>Lettere</b> vol dir cartes, <b>serafini</b> vol dir serafins i <b>iscrizioni</b> vol dir inscripcions. En llatí, <b>opus</b> vol dir obra i <b>semper</b> vol dir sempre.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/rinaldo-corsi\">Torna a la declaració de Rinaldo →</a></p></div>"
        },
        {
          "id": "angels",
          "nom": "Agnese Lotti · F3 Els àngels de l’altar",
          "autor": "Benozzo Gozzoli",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f3-altar.webp",
              "fitxer": "f3-altar.webp",
              "proporcio": "3:4",
              "alt": "Espai de l’altar de la capella dels Reis Mags",
              "peu": "Els àngels de l’altar · Vista general",
              "llest": true
            },
            {
              "src": "imatges/f3-altar-detall.webp",
              "fitxer": "f3-altar-detall.webp",
              "proporcio": "4:3",
              "alt": "Detall de la part alta de les parets de l’altar",
              "peu": "Els àngels de l’altar · Detall de la part alta",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Agnese?</h2><p>«Em van assegurar que els havien esborrat tots. Una ordre d’un Medici es compleix.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/piero\">Piero de’ Medici →</a><br><a class=\"enllac-intern\" href=\"#testimonis/gozzoli\">Benozzo Gozzoli →</a></p><h2>Què hi pots mirar?</h2><p>Observa la part alta de les parets, prop de l’altar. Aquest espai s’anomena scarsella. Descriu les figures que només tenen cap i ales.</p><p>Compara el que veus amb la versió d’Agnese i amb els documents del pas 4.</p><p>Les fotografies són d’avui. Quina altra informació et cal per saber què hi havia el 1463?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://mediateca.palazzomediciriccardi.it/works_and_environment/angeli-cantori-e-adoranti/\" target=\"_blank\" rel=\"noopener noreferrer\">Mediateca del palau | Angeli cantori e adoranti. Fotografies i cartes comentades ↗</a><details><summary>Necessites ajuda?</summary><p><b>Serafini</b> vol dir serafins i <b>cherubini</b> vol dir querubins. Busca a la fitxa el color de cadascun. <b>Quattro ali</b> vol dir quatre ales.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/agnese-lotti\">Torna a la declaració d’Agnese →</a></p></div>"
        },
        {
          "id": "viatge",
          "nom": "Neri Fabbri · F2 El viatge dels Reis Mags",
          "autor": "Benozzo Gozzoli",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f2-paret-est.webp",
              "fitxer": "f2-paret-est.webp",
              "proporcio": "5:4",
              "alt": "El viatge dels Reis Mags, paret est de la capella",
              "peu": "El viatge dels Reis Mags · Paret est",
              "llest": true
            },
            {
              "src": "imatges/f2-detall.webp",
              "fitxer": "f2-detall.webp",
              "proporcio": "1:1",
              "alt": "Detall del seguici a la paret est",
              "peu": "El viatge dels Reis Mags · Detall del seguici",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Neri?</h2><p>«Entre la gentada, un home porta lletres al barret. Jo sé qui és.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/gozzoli\">Benozzo Gozzoli →</a></p><h2>Què hi pots mirar?</h2><p>És una pintura mural, feta directament sobre la paret. Localitza l’home que descriu Neri i copia les lletres del barret. Per què un pintor es retrataria així?</p><p>Analitza dos detalls de la roba, dels animals o del paisatge. Quin missatge transmetien als convidats dels Medici?</p><p>Què demostra que Neri conegui aquesta pintura?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://mediateca.palazzomediciriccardi.it/works_and_environment/il-viaggio-dei-magi/\" target=\"_blank\" rel=\"noopener noreferrer\">Mediateca del palau | Il viaggio dei Magi. Imatges, inscripcions i estudi ↗</a><details><summary>Necessites ajuda?</summary><p>Busca a la fitxa l’apartat <b>iscrizioni</b> (inscripcions) i la paraula <b>copricapo</b> (barret). <b>Parete est</b> és la paret est. A F4 tens ajuda amb el llatí.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/neri-fabbri\">Torna a la declaració de Neri →</a></p></div>"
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
                "Bianca",
                "…",
                "…",
                "…"
              ],
              [
                "Rinaldo",
                "…",
                "…",
                "…"
              ],
              [
                "Agnese",
                "…",
                "…",
                "…"
              ],
              [
                "Neri",
                "…",
                "…",
                "…"
              ]
            ]
          ],
          [
            "Interpreto l’encàrrec",
            "Escriu un text breu sobre què volien demostrar els Medici amb la capella. Fes servir una imatge, una inscripció i el resum d’una carta.",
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
            "<strong>Situeu la ciutat.</strong> Mostreu Florència en un mapa. Qui tenia el poder el 1463? Com feien servir els Medici els encàrrecs artístics per mostrar-lo?",
            "<strong>Ensenyeu el lloc.</strong> Mostreu el palau i la capella. Per a què servien? Distingiu-los de la cambra i del taulell inventats pel joc.",
            "<strong>Presenteu tres persones reals.</strong> Expliqueu qui eren Cosimo de’ Medici, Piero de’ Medici i Benozzo Gozzoli. Qui pagava, qui vigilava la feina i qui pintava?",
            "<strong>Obra A · El viatge dels Reis Mags.</strong> Parla un membre de la parella. Mostreu l’obra sencera i marqueu una inscripció amb una fletxa. Què diu sobre l’artista o la família?",
            "<strong>Obra B · Els àngels de l’altar.</strong> Parla l’altre membre. Marqueu les figures de dos colors. Compareu-les amb el que diu el rebut R19. Compareu també les dues obres.",
            "<strong>Font escrita · Una inscripció pintada.</strong> Transcriviu-la i traduïu-la. Què ens diu sobre l’encàrrec? Què no ens diu?",
            "<strong>Comproveu una coartada.</strong> Què diu un sospitós? Contrasteu-ho amb una imatge o un document real. Què podeu confirmar i què és una deducció?",
            "<strong>Defenseu l’acusació.</strong> Separeu dues coses. Qui va cobrar una feina que no es va fer? Qui era a la cambra? Relacioneu el mòbil, l’oportunitat i almenys tres proves numerades. Expliqueu per què els indicis contra una altra persona no són concloents.",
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
        "Obriu el guió del judici i feu un sol Canva de 10 diapositives per parella. Incloeu les tres figures reals, les dues obres amb detalls marcats i una inscripció transcrita. Cadascú explica una obra. Assageu 4 minuts i lliureu el Canva a Classroom."
      ]
    }
  ],
  "credits": [
    "Portades, escenes i retrats recreats amb IA. Els marcadors són moderns. Les proves P1–P7 són fictícies.",
    "<a href=\"https://commons.wikimedia.org/wiki/File:Palazzo_Medici_in_Florence_Sep_2017.jpg\">Façana del Palau Medici Riccardi</a> · commons.wikimedia.org · Reproducció o detall.",
    "<a href=\"https://www.museobenozzogozzoli.it/wp-content/uploads/2026/08/Cappella-dei-Magi-parete-con-pastori-212x300.jpg\">Interior de la capella dels Reis Mags</a> · www.museobenozzogozzoli.it · Reproducció o detall.",
    "<a href=\"https://commons.wikimedia.org/wiki/File:Cappella_dei_magi%2C_primo_autoritratto_di_benozzo_gozzoli.jpg\">Detall amb una inscripció pintada a la paret est de la capella</a> · commons.wikimedia.org · Reproducció o detall.",
    "<a href=\"https://www.museobenozzogozzoli.it/wp-content/uploads/2026/08/Cappella-dei-Magi-parete-con-altare-224x300.jpg\">Espai de l’altar de la capella dels Reis Mags</a> · www.museobenozzogozzoli.it · Reproducció o detall.",
    "<a href=\"https://commons.wikimedia.org/wiki/File:Cappella_dei_magi%2C_angeli_in_adorazione_dx.jpg\">Detall de la part alta de les parets de l’altar</a> · commons.wikimedia.org · Reproducció o detall.",
    "<a href=\"https://commons.wikimedia.org/wiki/File:Gozzoli_magi.jpg\">El viatge dels Reis Mags, paret est de la capella</a> · commons.wikimedia.org · Reproducció o detall."
  ]
}

