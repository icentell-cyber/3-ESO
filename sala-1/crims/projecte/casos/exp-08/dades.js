/* EXPEDIENT 08 — EL FILÒSOF ASSASSINAT
   Imatges pendents: deseu el fitxer a exp-08/imatges/ amb el nom previst i afegiu-ne el nom a IMATGES_LLESTES.
   Mentre no hi és, la web en reserva l'espai buit i no el carrega.
   ATENCIÓ: aquest fitxer és públic. */
const IMATGES_LLESTES = []

const CAS = {
  "num": "08",
  "titol": "El filòsof assassinat",
  "ciutat": "Roma",
  "estat": "Cas obert",
  "foto": {
    "src": "../../imatges/indici-08.webp",
    "alt": "Expedient 08. El filòsof assassinat.",
    "nota": "Estança de la Signatura",
    "llest": true
  },
  "fitxa": [
    [
      "Ciutat",
      "Roma"
    ],
    [
      "Data del descobriment",
      "10 de desembre de 1512"
    ],
    [
      "Víctima",
      "Leone Albani"
    ],
    [
      "Edat",
      "59 anys"
    ],
    [
      "Professió",
      "Professor de grec"
    ],
    [
      "Lloc del crim",
      "Gabinet de lectura, al costat de la biblioteca"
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
          "text": "<div class=\"acta\"><p>Roma · 10 de desembre de 1512</p><h2>Què ha passat?</h2><p>Leone havia anunciat «Avui, abans que acabi la lectura, tornaré a una persona el nom que li han robat». Va fer portar quatre llibres al gabinet. Quan van obrir la porta al final del quart torn, era mort. Tenia un tall al pit.</p><h2>Què hi havia?</h2><p>Els quatre llibres eren al gabinet. Al manuscrit li faltava un full, el que duia el nom de qui havia traduït el text. Un manuscrit és un llibre escrit a mà.</p><h2>Com funcionaven les visites?</h2><p>El professor seia darrere d’una mampara, una paret prima que tapa la vista. Entrava una sola persona per torn amb un llibre, el deixava i sortia. Els noms s’apuntaven a la porta. Els títols, en un altre full.</p><h2>Què donem per segur?</h2><p>Els quatre torns van anar seguits i no hi havia cap altra entrada. La persona que era a dins quan es va produir el cop és l’autora del crim.</p><span>Investigació oberta</span></div>"
        },
        {
          "id": "victima",
          "nom": "Fitxa de la víctima",
          "tipus": "fitxa",
          "titol": "Leone Albani",
          "retrat": {
            "src": "imatges/victima.webp",
            "fitxer": "victima.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Leone Albani",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Leone Albani"
            ],
            [
              "Edat",
              "59 anys"
            ],
            [
              "Professió",
              "Professor de grec"
            ],
            [
              "Ciutat",
              "Roma"
            ]
          ],
          "text": [
            "Els deixebles l’anomenaven el Filòsof. Podia recitar pàgines senceres en grec i oblidar on havia deixat les sabates. Un deixeble és algú que aprèn d’un mestre.",
            "Aquell matí li van ensenyar una traducció. El seu autor havia de guanyar una plaça a la biblioteca. A la tercera pàgina, Leone va demanar una cadira. Reconeixia fins i tot els errors."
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
              "alt": "Gabinet de lectura amb tres marcadors. 1 a la cadira, 2 al manuscrit i 3 a la taula dels llibres.",
              "peu": "Recreació del joc. Els números grocs són per observar la foto.",
              "llest": false
            }
          ],
          "text": [
            "Un corredor uneix la biblioteca amb el gabinet de lectura. Al gabinet hi ha una mampara, una cadira i una taula per deixar-hi els llibres.",
            "El gabinet, el corredor i els quatre llibres són inventats. L’Estança de la Signatura i les pintures de Rafael són reals."
          ]
        },
        {
          "id": "elements",
          "nom": "Anotacions de l’inspector",
          "tipus": "document",
          "paper": "inspector",
          "portada": "elements",
          "text": "<p class=\"dia\">Roma, 10 de desembre de 1512</p><p>Leone havia reconegut fins i tot els errors de la traducció. Coneixia el text d’abans.</p><p>Al manuscrit li falta just el full amb el nom de qui la va fer.</p><p>He trobat un esborrany del professor. Diu «Per a qui porta el llibre de la mà estesa, no el del dit que mira al cel. Guarda l’original i no el lliuris a qui el vol comprar». El guardo per més endavant.</p><p class=\"marge\"><s>El full ha caigut.</s><br>Rectifico. L’han arrencat. Queda un tros de paper al cosit.</p>"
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
                "1 · Cadira",
                "…",
                "…"
              ],
              [
                "2 · Manuscrit",
                "…",
                "…"
              ],
              [
                "3 · Llibres",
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
          "id": "andrea-neri",
          "nom": "Andrea Neri",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-a.webp",
            "fitxer": "sospitos-a.webp",
            "proporcio": "4:5",
            "alt": "Retrat d’Andrea Neri",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Andrea Neri"
            ],
            [
              "Edat",
              "28 anys"
            ],
            [
              "Relació amb la víctima",
              "Aspirant a bibliotecari. Va presentar la traducció"
            ],
            [
              "Possible mòbil",
              "La plaça a la biblioteca"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Diu que va fer un torn. No diu a quina hora</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Qui va fer la traducció?",
              "resposta": [
                "Vaig treballar-hi un any. També vaig pagar algú perquè em revisés el grec. No pensava compartir la plaça."
              ]
            },
            {
              "pregunta": "Quin llibre duies?",
              "resposta": [
                "L’Ètica, em sembla. Amb els nervis de la prova, no us en sabria repetir ni la primera paraula."
              ]
            },
            {
              "pregunta": "Per què duies un ganivet petit?",
              "resposta": [
                "Per tallar les plomes. Si això és sospitós, deteniu tots els escrivents de Roma."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Em sembla que duia l’Ètica. És un llibre d’Aristòtil. Busqueu-lo a la pintura de Rafael."
              ]
            }
          ]
        },
        {
          "id": "giulia-conti",
          "nom": "Giulia Conti",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-b.webp",
            "fitxer": "sospitos-b.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Giulia Conti",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Giulia Conti"
            ],
            [
              "Edat",
              "35 anys"
            ],
            [
              "Relació amb la víctima",
              "Traductora"
            ],
            [
              "Possible mòbil",
              "El professor li devia diners"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Diu que va fer un torn. No diu a quina hora</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què el professor et devia diners?",
              "resposta": [
                "Em va prometre que cobraria quan es conegués l’autoria. Mentrestant, un altre es presentava amb el meu treball."
              ]
            },
            {
              "pregunta": "Què et va donar?",
              "resposta": [
                "Un plec lligat amb fil verd. Em va demanar que no l’obrís fins a la reunió."
              ]
            },
            {
              "pregunta": "Per què vas callar?",
              "resposta": [
                "Qui em donaria feina si denunciava un client?"
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Leone parlava sempre amb figures de Rafael. Deia que el meu llibre era el de la mà estesa. Pregunteu a Rafael quina figura és."
              ]
            }
          ]
        },
        {
          "id": "paolo-rosi",
          "nom": "Paolo Rosi",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-c.webp",
            "fitxer": "sospitos-c.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Paolo Rosi",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Paolo Rosi"
            ],
            [
              "Edat",
              "50 anys"
            ],
            [
              "Relació amb la víctima",
              "Llibreter"
            ],
            [
              "Possible mòbil",
              "Li havia venut una còpia falsa"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Diu que va sortir i que Leone encara parlava</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Qui volia comprar el text?",
              "resposta": [
                "Un senyor que paga bé perquè ningú pregunti d’on surten els llibres."
              ]
            },
            {
              "pregunta": "Vas sentir el professor?",
              "resposta": [
                "Sí. Quan vaig sortir encara es queixava que li havia cobrat dues vegades."
              ]
            },
            {
              "pregunta": "Què amagaves?",
              "resposta": [
                "Li havia venut una còpia fent-la passar per un manuscrit antic."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Mireu l’ordre dels llibres. El professor va dibuixar una mà al costat de cada títol del mig. Una era la de Plató, amb el dit amunt. Aquell llibre no era el meu."
              ]
            }
          ]
        },
        {
          "id": "marcella-vico",
          "nom": "Marcella Vico",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-d.webp",
            "fitxer": "sospitos-d.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Marcella Vico",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Marcella Vico"
            ],
            [
              "Edat",
              "42 anys"
            ],
            [
              "Relació amb la víctima",
              "Enquadernadora. Cosia i tapava els llibres"
            ],
            [
              "Possible mòbil",
              "El seu germà també volia la plaça"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Diu que va deixar el llibre i va marxar</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Què portaves?",
              "resposta": [
                "L’únic volum de versos. El meu germà també volia la plaça."
              ]
            },
            {
              "pregunta": "Vas veure el professor?",
              "resposta": [
                "La mampara tapava el professor. Vaig deixar el llibre i vaig marxar. Vaig pensar que dormia."
              ]
            },
            {
              "pregunta": "Què vas treure del gabinet?",
              "resposta": [
                "Un full solt. Era un compte meu que no volia que veiés el llibreter."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Els meus versos no surten al mig de la pintura. Rafael va posar la poesia en una altra paret de la mateixa sala. Ho podeu mirar."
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
                "Andrea",
                "…",
                "…",
                "…"
              ],
              [
                "Giulia",
                "…",
                "…",
                "…"
              ],
              [
                "Paolo",
                "…",
                "…",
                "…"
              ],
              [
                "Marcella",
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
      "avis": "Aquesta figura és real, però l’entrevista és una recreació amb finalitat educativa. No va veure el crim.",
      "documents": [
        {
          "id": "rafael",
          "nom": "Rafael Sanzio",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-1.webp",
            "fitxer": "testimoni-1.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Rafael Sanzio",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Rafael Sanzio"
            ],
            [
              "Ens hi envia…",
              "Giulia Conti <span class=\"cita\">«Pregunteu a Rafael quina figura és.»</span><br>Marcella Vico <span class=\"cita\">«Rafael va posar la poesia en una altra paret de la mateixa sala.»</span>"
            ],
            [
              "Volem comprovar…",
              "Qui són les dues figures del mig i per què la sala té temes tan diferents"
            ]
          ],
          "text": [
            "És pintor i treballa per al papa Juli II. Va pintar l’Estança de la Signatura entre el 1508 i el 1511. Coneix cada figura. No va ser al gabinet i no sap qui va fer la traducció."
          ],
          "interrogatori": [
            {
              "pregunta": "Com pots reunir persones que no van coincidir en vida?",
              "resposta": [
                "Una pintura no és una fotografia. Hi poso junts pensadors de segles diferents perquè comparteixen idees. És com una reunió imaginària."
              ]
            },
            {
              "pregunta": "Com trobem els dos protagonistes?",
              "resposta": [
                "Seguiu els arcs fins al centre. Hi ha dos homes que caminen junts. Un té barba blanca i l’altre és més jove. Mireu les mans i els llibres."
              ]
            },
            {
              "pregunta": "Per què hi ha filosofia i religió a la mateixa sala?",
              "resposta": [
                "Era la biblioteca del papa. En una paret hi ha els filòsofs, que busquen la veritat amb la raó. A la del davant hi ha els teòlegs, que la busquen amb la fe. També hi ha la poesia i la justícia."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/atenes-giulia\">Obre F1 i mira les mans i els llibres →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/sala\">Obre F2 i F3 i compara les parets →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/giulia-conti\">Torna a la declaració de Giulia →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/marcella-vico\">Torna a la declaració de Marcella →</a>"
          ]
        },
        {
          "id": "plato",
          "nom": "Plató",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-2.webp",
            "fitxer": "testimoni-2.webp",
            "proporcio": "4:5",
            "alt": "Retrat de Plató",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Plató"
            ],
            [
              "Ens hi envia…",
              "Paolo Rosi <span class=\"cita\">«Una era la de Plató, amb el dit amunt.»</span>"
            ],
            [
              "Volem comprovar…",
              "Quin llibre porta Plató a la pintura"
            ]
          ],
          "text": [
            "Va ser un filòsof de l’antiga Grècia, del segle IV abans de Crist. No va conèixer Rafael ni va ser mai al Vaticà. Aquí parla a través de la pintura i dels seus llibres."
          ],
          "interrogatori": [
            {
              "pregunta": "Què vols dir amb el teu gest?",
              "resposta": [
                "Per a mi, les coses més certes no es veuen. Són idees, com la justícia o la bellesa. Per això el pintor em fa assenyalar cap a un lloc concret. Mireu cap on."
              ]
            },
            {
              "pregunta": "Com sabrem quin llibre portes?",
              "resposta": [
                "El pintor hi va escriure el títol. Amplieu la imatge i llegiu les lletres de la tapa. Després busqueu-lo al catàleg dels quatre volums."
              ]
            },
            {
              "pregunta": "Això diu qui el portava al gabinet?",
              "resposta": [
                "No. La pintura només us diu quin gest va amb quin llibre. Per saber qui el portava heu de reconstruir els quatre torns."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/atenes-paolo\">Obre F1 i llegeix el títol →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/paolo-rosi\">Torna a la declaració de Paolo →</a>"
          ]
        },
        {
          "id": "aristotil",
          "nom": "Aristòtil",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-3.webp",
            "fitxer": "testimoni-3.webp",
            "proporcio": "4:5",
            "alt": "Retrat d’Aristòtil",
            "peu": "",
            "llest": false
          },
          "dades": [
            [
              "Nom",
              "Aristòtil"
            ],
            [
              "Ens hi envia…",
              "Andrea Neri <span class=\"cita\">«És un llibre d’Aristòtil. Busqueu-lo a la pintura de Rafael.»</span>"
            ],
            [
              "Volem comprovar…",
              "Quin llibre porta Aristòtil a la pintura i si és el mateix que llegim a F4"
            ]
          ],
          "text": [
            "Va ser deixeble de Plató, a l’antiga Grècia. Va escriure sobre moltes coses, com els animals, la política i la manera de viure bé. Tampoc no va ser mai al Vaticà. Parla a través de la pintura i dels textos."
          ],
          "interrogatori": [
            {
              "pregunta": "Què vols dir amb el teu gest?",
              "resposta": [
                "M’interessa el que passa aquí, entre les persones. Per aprendre cal observar el món. Mireu la mà que tinc estesa i compareu-la amb la del meu company."
              ]
            },
            {
              "pregunta": "Portes el text que llegim a F4?",
              "resposta": [
                "Vaig escriure molts llibres. Que dos siguin meus no vol dir que tinguin el mateix títol. Llegiu què hi ha escrit a la tapa."
              ]
            },
            {
              "pregunta": "De què tracta l’Ètica?",
              "resposta": [
                "De com hem d’actuar per viure bé. Parla de la justícia, de l’amistat i de la mesura. Si algú diu que la portava, li podeu preguntar de què tracta."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/atenes-andrea\">Obre F1 i llegeix el títol →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/metafisica\">Obre F4 i compara els títols →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/andrea-neri\">Torna a la declaració d’Andrea →</a>"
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
      "objectiu": "Relacionar els quatre torns, la veu i els papers per saber qui era al gabinet.",
      "documents": [
        {
          "id": "p1",
          "codi": "P1",
          "nom": "Catàleg dels quatre volums",
          "tipus": "document",
          "paper": "inventari",
          "imatges": [
            {
              "src": "imatges/p1.webp",
              "fitxer": "p1.webp",
              "proporcio": "3:2",
              "alt": "Catàleg de quatre llibres",
              "peu": "P1 · Catàleg dels quatre volums",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><div class=\"graella caixa\"><table><tr><th scope=\"col\">Volum</th><th scope=\"col\">Autor o tema</th></tr><tr><td>Ètica</td><td>Aristòtil</td></tr><tr><td>Timeu</td><td>Plató</td></tr><tr><td>Llibre de poemes</td><td>Poesia</td></tr><tr><td>Llibre de dret</td><td>Lleis</td></tr></table></div><p>Cada títol entra una sola vegada. Verifiqueu a la pintura quins dos apareixen al centre.</p></details>"
        },
        {
          "id": "p2",
          "codi": "P2",
          "nom": "Ordre dels visitants",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "imatges/p2.webp",
              "fitxer": "p2.webp",
              "proporcio": "3:2",
              "alt": "Declaració del porter",
              "peu": "P2 · Ordre dels visitants",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>El porter recorda que Paolo va entrar primer.</p><p>Giulia va entrar immediatament abans d’Andrea.</p><p>Marcella va fer l’últim torn.</p><p>Cada persona va portar un sol volum.</p></details>"
        },
        {
          "id": "p3",
          "codi": "P3",
          "nom": "Registre de llibres",
          "tipus": "document",
          "paper": "registre",
          "imatges": [
            {
              "src": "imatges/p3.webp",
              "fitxer": "p3.webp",
              "proporcio": "3:2",
              "alt": "Registre de llibres amb una taca",
              "peu": "P3 · Registre de llibres",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>El volum de dret va ser el primer. El de poesia, l’últim.</p><p>L’Ètica va entrar abans que el Timeu.</p><p>Al marge dels dos títols del mig, el professor havia dibuixat les mans dels filòsofs de Rafael. Una taca ha esborrat els dibuixos. Reconstruïu-los amb F1.</p></details>"
        },
        {
          "id": "p4",
          "codi": "P4",
          "nom": "La veu de l’altra banda",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "imatges/p4.webp",
              "fitxer": "p4.webp",
              "proporcio": "3:2",
              "alt": "Declaració de l’ajudant",
              "peu": "P4 · La veu de l’altra banda",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>L’ajudant del corredor declara «Vaig sentir el professor dir “No signaràs amb el teu nom el que no has traduït”. Tot seguit va cridar. Jo mateix havia vist entrar el visitant d’aquell torn amb el llibre que a la pintura duu l’home que assenyala amunt. Encara no n’havia sortit».</p><p>El crit coincideix amb l’agressió.</p></details>"
        },
        {
          "id": "p5",
          "codi": "P5",
          "nom": "El plec verd",
          "tipus": "document",
          "paper": "carta",
          "imatges": [
            {
              "src": "imatges/p5.webp",
              "fitxer": "p5.webp",
              "proporcio": "3:2",
              "alt": "Plec lligat amb fil verd",
              "peu": "P5 · El plec verd",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Dins hi ha una traducció amb correccions de Giulia, datada sis mesos abans de la candidatura.</p><p>Al final d’un paràgraf hi ha una línia repetida per error.</p><p>La còpia presentada per Andrea repeteix exactament la mateixa línia i incorpora les correccions.</p></details>"
        },
        {
          "id": "p6",
          "codi": "P6",
          "nom": "La carta sense enviar",
          "tipus": "document",
          "paper": "esborrany",
          "imatges": [
            {
              "src": "imatges/p6.webp",
              "fitxer": "p6.webp",
              "proporcio": "3:2",
              "alt": "Carta amb la tinta esborrada",
              "peu": "P6 · La carta sense enviar",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>«Pagaré el doble per l’original amb fil verd. Si desapareix, ningú no podrà discutir qui mereix la plaça.»</p><p>La signatura és una inicial, A. La tinta està mig esborrada. És una pista, no una identificació segura.</p></details>"
        },
        {
          "id": "p7",
          "codi": "P7",
          "nom": "El full de Marcella",
          "tipus": "document",
          "paper": "quadern",
          "imatges": [
            {
              "src": "imatges/p7.webp",
              "fitxer": "p7.webp",
              "proporcio": "3:2",
              "alt": "Llista de materials",
              "peu": "P7 · El full de Marcella",
              "llest": false
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>El paper conserva una llista de pells, fils i cola. La mida no coincideix amb la del manuscrit mutilat.</p><p>El full amb el nom de la traductora no ha aparegut.</p></details>"
        }
      ],
      "fitxa": [
        "Tres investigacions",
        [
          [
            "Els quatre torns",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p1\">P1</a>, <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a> i <a class=\"enllac-intern\" href=\"#proves/p3\">P3</a>. Mira les dues figures centrals de <a class=\"enllac-intern\" href=\"#arxiu/atenes-paolo\">F1</a>. Quin llibre portava cada visitant?",
            [
              [
                "Filòsof",
                "Posició",
                "Gest",
                "Llibre pintat",
                "Volum del registre"
              ],
              [
                "El de l’esquerra",
                "…",
                "…",
                "…",
                "…"
              ],
              [
                "El de la dreta",
                "…",
                "…",
                "…",
                "…"
              ]
            ],
            "1r torn → …, amb …",
            "2n torn → …, amb …",
            "3r torn → …, amb …",
            "4t torn → …, amb …"
          ],
          [
            "La veu",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p4\">P4</a>. Quin torn va ser?",
            "L’home que assenyala amunt porta … Per tant, a dins hi havia …"
          ],
          [
            "Els papers",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p5\">P5</a>, <a class=\"enllac-intern\" href=\"#proves/p6\">P6</a> i <a class=\"enllac-intern\" href=\"#proves/p7\">P7</a>. Rellegeix l’esborrany de les <a class=\"enllac-intern\" href=\"#escena/elements\">anotacions de l’inspector</a>. De qui era la traducció?",
            "La traducció era de … Ho demostra …",
            "El missatge del professor era per a …",
            "La lletra A de P6 no basta perquè …"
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
      "objectiu": "Comprovar les versions amb les pintures de Rafael i un text d’Aristòtil.",
      "documents": [
        {
          "id": "atenes-andrea",
          "nom": "Andrea Neri · F1 L’escola d’Atenes",
          "autor": "Rafael",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f1-atenes.webp",
              "fitxer": "f1-atenes.webp",
              "proporcio": "20:13",
              "alt": "L’escola d’Atenes, de Rafael",
              "peu": "L’escola d’Atenes · Vista general",
              "llest": false
            },
            {
              "src": "imatges/f1-atenes-centre.webp",
              "fitxer": "f1-atenes-centre.webp",
              "proporcio": "1:1",
              "alt": "Les dues figures centrals de L’escola d’Atenes",
              "peu": "L’escola d’Atenes · Les dues figures centrals",
              "llest": false
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Andrea?</h2><p>«L’Ètica, em sembla.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/aristotil\">Aristòtil →</a></p><h2>Què hi pots mirar?</h2><p>Amplia les dues figures centrals. Llegeix els títols dels llibres. Qui porta l’Ètica? Com té la mà?</p><p>La pintura diu quin gest va amb l’Ètica. Per saber si Andrea la portava, mira <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a> i <a class=\"enllac-intern\" href=\"#proves/p3\">P3</a>.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.museivaticani.va/content/museivaticani/it/collezioni/musei/stanze-di-raffaello/stanza-della-segnatura/scuola-di-atene.html\" target=\"_blank\" rel=\"noopener noreferrer\">Museus Vaticans | L’escola d’Atenes ↗</a><details><summary>Necessites ajuda?</summary><p>La fitxa és en italià. <b>Etica</b> vol dir Ètica i <b>Timeo</b> vol dir Timeu. <b>Dito</b> vol dir dit.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/andrea-neri\">Torna a la declaració d’Andrea →</a></p></div>"
        },
        {
          "id": "metafisica",
          "nom": "Andrea Neri · F4 Aristòtil. Metafísica, I, 1",
          "tipus": "document",
          "paper": "antic",
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Andrea?</h2><p>«És un llibre d’Aristòtil. Busqueu-lo a la pintura de Rafael.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/aristotil\">Aristòtil →</a></p><h2>Què hi pots mirar?</h2><p><em lang=\"en\">«ALL men by nature desire to know.»</em><br>«Tots els éssers humans desitgen saber per naturalesa.»</p><p>Llegeix les frases següents. Quin sentit del cos diu Aristòtil que ens ajuda més a conèixer?</p><p>És aquest el llibre que veus pintat? Justifica-ho amb la imatge de <a class=\"enllac-intern\" href=\"#arxiu/atenes-andrea\">F1</a>.</p><p>És un text antic traduït a l’anglès modern per W. D. Ross.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://classics.mit.edu/Aristotle/metaphysics.1.i.html\" target=\"_blank\" rel=\"noopener noreferrer\">Aristòtil | Metafísica, I, 1 (en anglès) ↗</a><details><summary>Necessites ajuda?</summary><p><b>Senses</b> vol dir sentits i <b>sight</b> vol dir vista. La Metafísica i l’Ètica són dos llibres diferents.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/andrea-neri\">Torna a la declaració d’Andrea →</a></p></div>"
        },
        {
          "id": "atenes-giulia",
          "nom": "Giulia Conti · F1 L’escola d’Atenes",
          "autor": "Rafael",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f1-atenes.webp",
              "fitxer": "f1-atenes.webp",
              "proporcio": "20:13",
              "alt": "L’escola d’Atenes, de Rafael",
              "peu": "L’escola d’Atenes · Vista general",
              "llest": false
            },
            {
              "src": "imatges/f1-atenes-centre.webp",
              "fitxer": "f1-atenes-centre.webp",
              "proporcio": "1:1",
              "alt": "Les dues figures centrals de L’escola d’Atenes",
              "peu": "L’escola d’Atenes · Les dues figures centrals",
              "llest": false
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Giulia?</h2><p>«Deia que el meu llibre era el de la mà estesa.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/rafael\">Rafael Sanzio →</a></p><h2>Què hi pots mirar?</h2><p>Busca quina de les dues figures té el palmell estès cap endavant. Llegeix el títol del seu llibre.</p><p>Torna a llegir l’esborrany de les <a class=\"enllac-intern\" href=\"#escena/elements\">anotacions de l’inspector</a>. A qui s’adreçava?</p><p>El fresc ajuda a llegir el missatge. No demostra qui va fer la traducció. Per a això, mira <a class=\"enllac-intern\" href=\"#proves/p5\">P5</a>.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.museivaticani.va/content/museivaticani/it/collezioni/musei/stanze-di-raffaello/stanza-della-segnatura/scuola-di-atene.html\" target=\"_blank\" rel=\"noopener noreferrer\">Museus Vaticans | L’escola d’Atenes ↗</a><details><summary>Necessites ajuda?</summary><p>El <b>palmell</b> és la part de dins de la mà. Busca’l a la figura més jove i a la de la barba blanca.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/giulia-conti\">Torna a la declaració de Giulia →</a></p></div>"
        },
        {
          "id": "atenes-paolo",
          "nom": "Paolo Rosi · F1 L’escola d’Atenes",
          "autor": "Rafael",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f1-atenes.webp",
              "fitxer": "f1-atenes.webp",
              "proporcio": "20:13",
              "alt": "L’escola d’Atenes, de Rafael",
              "peu": "L’escola d’Atenes · Vista general",
              "llest": false
            },
            {
              "src": "imatges/f1-atenes-centre.webp",
              "fitxer": "f1-atenes-centre.webp",
              "proporcio": "1:1",
              "alt": "Les dues figures centrals de L’escola d’Atenes",
              "peu": "L’escola d’Atenes · Les dues figures centrals",
              "llest": false
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Paolo?</h2><p>«Una era la de Plató, amb el dit amunt.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/plato\">Plató →</a></p><h2>Què hi pots mirar?</h2><p>Busca la figura que assenyala amunt. Llegeix el títol del llibre. En quin lloc del registre de <a class=\"enllac-intern\" href=\"#proves/p3\">P3</a> surt?</p><p>Busca un tercer pensador que es reconegui per una acció o per un objecte. Per exemple, algú que dibuixa o algú estirat a l’escala.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.museivaticani.va/content/museivaticani/it/collezioni/musei/stanze-di-raffaello/stanza-della-segnatura/scuola-di-atene.html\" target=\"_blank\" rel=\"noopener noreferrer\">Museus Vaticans | L’escola d’Atenes ↗</a><details><summary>Necessites ajuda?</summary><p>A la fitxa busca <b>Euclide</b> (Euclides), <b>Diogene</b> (Diògenes) i <b>Pitagora</b> (Pitàgores).</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/paolo-rosi\">Torna a la declaració de Paolo →</a></p></div>"
        },
        {
          "id": "sala",
          "nom": "Marcella Vico · F2 i F3 Dues parets de la mateixa sala",
          "autor": "Rafael",
          "tipus": "obra",
          "paper": "antic",
          "imatges": [
            {
              "src": "imatges/f2-disputa.webp",
              "fitxer": "f2-disputa.webp",
              "proporcio": "20:13",
              "alt": "Disputa del Sagrament, de Rafael",
              "peu": "Disputa del Sagrament · Vista general",
              "llest": false
            },
            {
              "src": "imatges/f2-disputa-centre.webp",
              "fitxer": "f2-disputa-centre.webp",
              "proporcio": "1:1",
              "alt": "Centre de la Disputa del Sagrament",
              "peu": "Disputa del Sagrament · Detall del centre",
              "llest": false
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Marcella?</h2><p>«Els meus versos no surten al mig de la pintura.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/rafael\">Rafael Sanzio →</a></p><h2>Què hi pots mirar?</h2><p>La Disputa del Sagrament és a la paret del davant de L’escola d’Atenes. Què hi ha al centre? Qui és a dalt i qui és a baix?</p><p>Compara el centre de les dues pintures. En una hi ha dos llibres. I a l’altra?</p><p>Busca per a què servia la sala i entre quins anys es va pintar.</p><p>Aquestes fonts només aporten context. Per saber què portava Marcella, mira <a class=\"enllac-intern\" href=\"#proves/p1\">P1</a> i <a class=\"enllac-intern\" href=\"#proves/p3\">P3</a>.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.museivaticani.va/content/museivaticani/it/collezioni/musei/stanze-di-raffaello/stanza-della-segnatura/disputa-del-ss--sacramento.html\" target=\"_blank\" rel=\"noopener noreferrer\">Museus Vaticans | Disputa del Sagrament ↗</a><a class=\"font-externa\" href=\"https://www.museivaticani.va/content/museivaticani/it/collezioni/musei/stanze-di-raffaello/stanza-della-segnatura/stanza-della-segnatura.html\" target=\"_blank\" rel=\"noopener noreferrer\">Museus Vaticans | L’Estança de la Signatura ↗</a><details><summary>Necessites ajuda?</summary><p><b>Altare</b> vol dir altar i <b>biblioteca</b> vol dir biblioteca. El <b>Santíssim Sagrament</b> és el pa consagrat de la missa. Aquí «disputa» vol dir conversa o debat.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/marcella-vico\">Torna a la declaració de Marcella →</a></p></div>"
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
                "Andrea",
                "…",
                "…",
                "…"
              ],
              [
                "Giulia",
                "…",
                "…",
                "…"
              ],
              [
                "Paolo",
                "…",
                "…",
                "…"
              ],
              [
                "Marcella",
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
            "<strong>Situeu la ciutat.</strong> Mostreu Roma en un mapa. Qui hi manava el 1512? Com feia servir les pintures del palau?",
            "<strong>Ensenyeu el lloc.</strong> Mostreu l’Estança de la Signatura. Per a què servia? Què inventa el joc?",
            "<strong>Presenteu tres figures reals.</strong> Rafael, Plató i Aristòtil. Digueu qui era del segle XVI i qui de l’antiga Grècia. Què els relaciona?",
            "<strong>Obra A · L’escola d’Atenes.</strong> Parla un membre de la parella. Relaciona cada mà amb un llibre. Situa els dos volums al registre.",
            "<strong>Obra B · Disputa del Sagrament.</strong> Parla l’altre membre. Marca el centre de la pintura. Per què conviuen la filosofia i la religió en aquesta sala?",
            "<strong>Font escrita · Metafísica.</strong> Llegiu la frase. És el llibre que porta Aristòtil a la pintura? Justifiqueu-ho amb la imatge.",
            "<strong>Comproveu una coartada.</strong> Què diu un sospitós? Contrasteu-ho amb la pintura i el registre. Què podeu confirmar i què és una deducció?",
            "<strong>Defenseu l’acusació.</strong> Mostreu els quatre torns amb el llibre de cadascú. Qui era a dins quan el professor va cridar? Relacioneu mòbil, oportunitat i dues proves numerades. Descarteu una alternativa. Digueu en una frase quina prova us ha fet canviar o mantenir la primera hipòtesi.",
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
        "Obriu el guió del judici i feu un sol Canva de 10 diapositives per parella. Incloeu les tres figures reals, les dues obres amb detalls marcats i la frase de la Metafísica. Cadascú explica una obra. Assageu 4 minuts i lliureu el Canva a Classroom."
      ]
    }
  ],
  "credits": [
    "Portades del joc recreades amb IA. Les proves P1–P7 són fictícies."
  ]
}

// Activa les imatges que ja s'han desat
CAS.carpetes.forEach(c => c.documents.forEach(d => [...(d.imatges || []), ...(d.retrat ? [d.retrat] : [])].forEach(m => { if (IMATGES_LLESTES.includes(m.fitxer)) m.llest = true })))
