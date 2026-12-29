/* EXPEDIENT 01 — MORT SOTA LA CÚPULA
   Imatges pendents: deseu el fitxer a exp-01/imatges/ amb el nom previst i afegiu-ne el nom a IMATGES_LLESTES.
   Mentre no hi és, la web en reserva l'espai buit i no el carrega.
   ATENCIÓ: aquest fitxer és públic. */
const IMATGES_LLESTES = []

const CAS = {
  "num": "01",
  "titol": "Mort sota la cúpula",
  "ciutat": "Florència",
  "estat": "Cas obert",
  "foto": {
    "src": "../../imatges/indici-01.webp",
    "alt": "Expedient 01. Fotografia de la catedral, un compàs i un rebut.",
    "nota": "Santa Maria del Fiore",
    "llest": true
  },
  "fitxa": [
    [
      "Ciutat",
      "Florència"
    ],
    [
      "Data del descobriment",
      "17 d’octubre de 1438"
    ],
    [
      "Víctima",
      "Matteo Bellandi"
    ],
    [
      "Edat",
      "46 anys"
    ],
    [
      "Professió",
      "Revisava les factures de les obres"
    ],
    [
      "Lloc del crim",
      "Magatzem dels comptes de les obres de Santa Maria del Fiore"
    ]
  ],
  "carpetes": [
    {
      "id": "escena",
      "num": "01",
      "titol": "L’escena del crim",
      "objecte": "carpeta",
      "documents": [
        {
          "id": "informe",
          "nom": "Informe policial",
          "tipus": "document",
          "paper": "mecanografiat",
          "text": "<div class=\"acta\"><p>Florència · 17 d’octubre de 1438</p><h2>Què ha passat?</h2><p>Aquest matí el vigilant ha obert el magatzem de la catedral. Ha trobat Matteo mort darrere la taula. Algú li havia donat un cop al cap. Ha mort a l’instant.</p><h2>Què hi havia?</h2><p>A prop de la mà hi havia un tros de rebut. Els diners encara eren a terra. Faltava el llibre on apuntaven els pagaments.</p><h2>Què diu el vigilant?</h2><p>«Ahir vaig mirar el magatzem abans que entrés Matteo. Era buit. L’última persona que en va sortir duia un paquet embolicat amb roba. Quan havia entrat, no duia res. Vaig pensar que ja no hi quedava ningú.»</p><span>Investigació oberta</span></div>",
          "portada": "instruccions"
        },
        {
          "id": "victima",
          "nom": "Fitxa de la víctima",
          "tipus": "fitxa",
          "titol": "Matteo Bellandi",
          "retrat": {
            "src": "imatges/victima-matteo-bellandi.jpg",
            "fitxer": "victima-matteo-bellandi.jpg",
            "proporcio": "4:5",
            "alt": "Retrat de Matteo Bellandi",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Matteo Bellandi"
            ],
            [
              "Edat",
              "46 anys"
            ],
            [
              "Professió",
              "Revisava les factures de les obres"
            ],
            [
              "Ciutat",
              "Florència"
            ]
          ],
          "text": [
            "Matteo comprovava que les obres rebessin el material que pagaven. Volia saber qui havia autoritzat un pagament de 84 florins. Els florins eren monedes.",
            "Estava casat amb Beatrice. Enviava diners a una altra casa. També havia fet fora un aprenent i havia discutit amb la família per una herència."
          ]
        },
        {
          "id": "reconstruccio",
          "nom": "Reconstrucció de l’escena",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "../../imatges/escena.webp",
              "proporcio": "3:2",
              "llest": true,
              "alt": "Magatzem amb tres marcadors. 1 al costat de la mà, 2 a terra a la dreta i 3 al prestatge.",
              "peu": "Recreació del joc. Els números grocs són per observar la foto."
            }
          ],
          "text": [
            "El magatzem té una sola porta. El vigilant controla qui hi passa. La finestra és alta i té reixa. Ni el pany ni la reixa estan trencats."
          ]
        },
        {
          "id": "elements",
          "nom": "Anotacions de l’inspector",
          "tipus": "document",
          "paper": "inspector",
          "portada": "elements",
          "text": "<p class=\"dia\">Florència, 17 d’octubre de 1438</p><p>Al costat de la mà de Matteo he trobat <u>un tros de rebut</u>. Em falta l’altra part.</p><p>Els diners encara eren a terra. En canvi, el llibre dels pagaments no era al seu lloc.</p><p>He tornat a parlar amb el vigilant. L’última persona que va sortir duia un paquet embolicat amb roba. Quan havia entrat, anava amb les mans buides.</p><p class=\"marge\"><s>El magatzem va quedar buit.</s><br>Rectifico. El vigilant ho va donar per fet. No m’ha dit que ho comprovés.</p>"
        }
      ],
      "fitxa": [
        "Estudi de l’escena del crim",
        [
          [
            "Identifico el cas",
            "Llegeix l’informe i la fitxa de la víctima. Si falta alguna dada, escriu «pendent de confirmar».",
            "Ciutat i data de la troballa → …",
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
                "1 · Mà",
                "…",
                "…"
              ],
              [
                "2 · Terra",
                "…",
                "…"
              ],
              [
                "3 · Prestatge",
                "…",
                "…"
              ]
            ]
          ],
          [
            "Formulo la meva primera hipòtesi",
            "Llegeix les «Anotacions de l’inspector» sense copiar-les. Tria una pista i completa les dues frases. Encara no cal acusar ningú. Guarda la teva explicació per al judici.",
            "Crec que …",
            "Ho penso perquè …"
          ]
        ]
      ],
      "objectiu": "Entendre què ha passat."
    },
    {
      "id": "sospitosos",
      "num": "02",
      "titol": "Els sospitosos",
      "objecte": "fitxes",
      "documents": [
        {
          "id": "beatrice-neri",
          "nom": "Beatrice Neri",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitosa-beatrice-neri.jpg",
            "fitxer": "sospitosa-beatrice-neri.jpg",
            "proporcio": "4:5",
            "alt": "Retrat de Beatrice Neri",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Beatrice Neri"
            ],
            [
              "Edat",
              "41 anys"
            ],
            [
              "Relació amb la víctima",
              "Esposa"
            ],
            [
              "Possible mòbil",
              "La doble vida de Matteo"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">A l’església de Santa Maria Novella, amb la dona del rebut</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Què vas trobar a casa?",
              "resposta": [
                "Un rebut de lloguer a nom d’una altra dona. Fa quinze anys que estic casada amb Matteo. Em va fer molta ràbia."
              ]
            },
            {
              "pregunta": "On eres la tarda del 16 d’octubre?",
              "resposta": [
                "A l’església de Santa Maria Novella. Vaig quedar amb la dona del rebut. Vam seure davant d’una pintura. Semblava una capella de veritat i a baix hi havia un esquelet."
              ]
            },
            {
              "pregunta": "Què vas dir al vigilant sobre aquella dona?",
              "resposta": [
                "Li vaig dir que no la coneixia. Em feia vergonya que la gent ho sabés."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Mireu la pintura que teníem al davant. Fa temps vaig sentir l’explicació d’un home que es deia Alberti. Deia per què una paret plana pot semblar una capella."
              ]
            }
          ]
        },
        {
          "id": "lorenzo-bellandi",
          "nom": "Lorenzo Bellandi",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-lorenzo-bellandi.jpg",
            "fitxer": "sospitos-lorenzo-bellandi.jpg",
            "proporcio": "4:5",
            "alt": "Retrat de Lorenzo Bellandi",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Lorenzo Bellandi"
            ],
            [
              "Edat",
              "39 anys"
            ],
            [
              "Relació amb la víctima",
              "Germà i mercader de marbre"
            ],
            [
              "Possible mòbil",
              "Els diners de l’herència"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Al baptisteri, amb un client. No diu a quina hora</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què vas discutir amb el teu germà?",
              "resposta": [
                "Matteo em devia diners de l’herència. Si no pago els meus deutes, perdré la botiga."
              ]
            },
            {
              "pregunta": "On vas anar després?",
              "resposta": [
                "Al baptisteri amb un client. Li vaig ensenyar unes portes de bronze amb escenes de la vida de Jesús. Feia anys que estaven acabades."
              ]
            },
            {
              "pregunta": "Què obria la clau que vas agafar a Matteo?",
              "resposta": [
                "L’armari de casa seva. Hi buscava el testament, el paper que diu qui rep l’herència."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Pregunteu al mestre Ghiberti quines portes ja podíem ensenyar als clients."
              ]
            }
          ]
        },
        {
          "id": "giuliano-ferri",
          "nom": "Giuliano Ferri",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-giuliano-ferri.jpg",
            "fitxer": "sospitos-giuliano-ferri.jpg",
            "proporcio": "4:5",
            "alt": "Retrat de Giuliano Ferri",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Giuliano Ferri"
            ],
            [
              "Edat",
              "42 anys"
            ],
            [
              "Relació amb la víctima",
              "Feia obres i enviava factures a Matteo"
            ],
            [
              "Possible mòbil",
              "La revisió d’una factura seva"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">A dalt de la cúpula. Diu que no va entrar al magatzem</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Quina factura revisava Matteo?",
              "resposta": [
                "Una de meva. Sempre em posava problemes. No li dec diners."
              ]
            },
            {
              "pregunta": "On eres la tarda del 16 d’octubre?",
              "resposta": [
                "A dalt de la cúpula. Vaig revisar els blocs de marbre blanc de la llanterna. Ja estaven tots col·locats. No vaig entrar al magatzem."
              ]
            },
            {
              "pregunta": "Vas sortir del magatzem amb un paquet?",
              "resposta": [
                "No. Si algú diu que em va veure, em confon amb una altra persona."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "El mestre Brunelleschi sap en quin punt eren les obres. Pregunteu-li per la llanterna."
              ]
            }
          ]
        },
        {
          "id": "tommaso-ricci",
          "nom": "Tommaso Ricci",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/sospitos-tommaso-ricci.jpg",
            "fitxer": "sospitos-tommaso-ricci.jpg",
            "proporcio": "4:5",
            "alt": "Retrat de Tommaso Ricci",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Tommaso Ricci"
            ],
            [
              "Edat",
              "24 anys"
            ],
            [
              "Relació amb la víctima",
              "Aprenent acomiadat"
            ],
            [
              "Possible mòbil",
              "La pèrdua de la feina"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">En un altre taller, on feien unes portes noves</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què estaves enfadat amb Matteo?",
              "resposta": [
                "Va dir que jo havia robat bronze. Vaig perdre la feina. Li vaig dir que se’n penediria."
              ]
            },
            {
              "pregunta": "On eres la tarda del 16 d’octubre?",
              "resposta": [
                "En un altre taller. Hi feien unes portes noves amb històries de l’Antic Testament. Encara no estaven acabades."
              ]
            },
            {
              "pregunta": "Per què ho amagaves?",
              "resposta": [
                "No tenia permís del meu antic mestre per treballar allà. Necessitava diners."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "Pregunteu al mestre Ghiberti. El taller preparava unes altres portes. Encara hi treballàvem."
              ]
            }
          ]
        }
      ],
      "avis": "Una coartada és el que explica una persona per demostrar que era en un altre lloc a l’hora del crim. Per exemple, «Aquella tarda era al mercat amb la meva cosina». Sempre s’ha de comprovar.",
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
                "Beatrice",
                "…",
                "…",
                "…"
              ],
              [
                "Lorenzo",
                "…",
                "…",
                "…"
              ],
              [
                "Giuliano",
                "…",
                "…",
                "…"
              ],
              [
                "Tommaso",
                "…",
                "…",
                "…"
              ]
            ]
          ]
        ]
      ],
      "objectiu": "Descobrir quin motiu tenia cadascú i on diu que era."
    },
    {
      "id": "testimonis",
      "num": "03",
      "titol": "Els testimonis històrics",
      "objecte": "retrats",
      "avis": "Aquesta persona va existir. L’entrevista és una recreació amb finalitat educativa. No va veure el crim.",
      "documents": [
        {
          "id": "brunelleschi",
          "nom": "Filippo Brunelleschi",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-brunelleschi.jpg",
            "fitxer": "testimoni-brunelleschi.jpg",
            "proporcio": "4:5",
            "alt": "Retrat de Filippo Brunelleschi",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Filippo Brunelleschi"
            ],
            [
              "Ens hi envia…",
              "Giuliano Ferri <span class=\"cita\">«El mestre Brunelleschi sap en quin punt eren les obres.»</span>"
            ],
            [
              "Volem comprovar…",
              "Si els blocs de la llanterna podien estar col·locats el 1438"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Com vas construir la cúpula?",
              "resposta": [
                "La vaig fer amb dues capes, una dins de l’altra. No vaig posar una gran estructura de fusta a sota per aguantar-la. Molta gent creia que cauria."
              ]
            },
            {
              "pregunta": "Què és la llanterna?",
              "resposta": [
                "És la torre petita de marbre blanc que corona la cúpula. El seu pes ajuda a aguantar l’estructura. No és el mateix parlar de la cúpula que parlar de la llanterna."
              ]
            },
            {
              "pregunta": "Si un projecte està aprovat, l’obra ja està feta?",
              "resposta": [
                "No. Primer es presenta un model i els responsables l’aproven. Després cal portar el marbre, pujar-lo i col·locar-lo. Compareu l’any de l’aprovació amb l’any de la primera pedra."
              ]
            }
          ],
          "text": [
            "És l’arquitecte que va dirigir la construcció de la cúpula de Florència. Coneix de primera mà els plans i les obres. No pot dir qui va pujar a la cúpula la tarda del crim."
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/cupula\">Obre F2 i busca els dos anys de la llanterna →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/giuliano-ferri\">Torna a la declaració de Giuliano →</a>"
          ]
        },
        {
          "id": "ghiberti",
          "nom": "Lorenzo Ghiberti",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-ghiberti.jpg",
            "fitxer": "testimoni-ghiberti.jpg",
            "proporcio": "4:5",
            "alt": "Retrat de Lorenzo Ghiberti",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Lorenzo Ghiberti"
            ],
            [
              "Ens hi envia…",
              "Lorenzo Bellandi <span class=\"cita\">«Pregunteu al mestre Ghiberti quines portes ja podíem ensenyar als clients.»</span><br>Tommaso Ricci <span class=\"cita\">«El taller preparava unes altres portes. Encara hi treballàvem.»</span>"
            ],
            [
              "Volem comprovar…",
              "Quines portes descriu cadascú i si estaven acabades el 1438"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Quantes portes has fet per al baptisteri?",
              "resposta": [
                "Dues, amb l’ajuda del meu taller. L’any 1438 una ja és al seu lloc, a la vista de tothom. L’altra encara és al taller i hi falta feina."
              ]
            },
            {
              "pregunta": "Com les podem distingir?",
              "resposta": [
                "Mireu els requadres de bronze. En una porta n’hi ha vint-i-vuit i tenen forma de flor de quatre pètals. A l’altra n’hi ha deu, grans i quadrats. Les figures surten del fons i això s’anomena relleu."
              ]
            },
            {
              "pregunta": "Pots dir-nos qui va veure les portes la tarda del 16?",
              "resposta": [
                "No. Per la plaça passa molta gent i al taller tampoc no apunto qui entra. Us puc explicar quines escenes hi ha a cada porta. Que algú les descrigui bé no vol dir que hi fos aquella tarda."
              ]
            }
          ],
          "text": [
            "És escultor i orfebre. Un orfebre treballa els metalls preciosos. Dirigeix un taller que fa portes de bronze per al baptisteri. El baptisteri és l’edifici on es bategen els cristians, davant de la catedral."
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/portes\">Obre F3 i comprova les portes de Lorenzo →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/portes-taller\">Obre F3 i comprova les portes de Tommaso →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/lorenzo-bellandi\">Torna a la declaració de Lorenzo →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/tommaso-ricci\">Torna a la declaració de Tommaso →</a>"
          ]
        },
        {
          "id": "alberti",
          "nom": "Leon Battista Alberti",
          "tipus": "fitxa",
          "retrat": {
            "src": "imatges/testimoni-alberti.jpg",
            "fitxer": "testimoni-alberti.jpg",
            "proporcio": "4:5",
            "alt": "Retrat de Leon Battista Alberti",
            "peu": "",
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Leon Battista Alberti"
            ],
            [
              "Ens hi envia…",
              "Beatrice Neri <span class=\"cita\">«Fa temps vaig sentir l’explicació d’un home que es deia Alberti. Deia per què una paret plana pot semblar una capella.»</span>"
            ],
            [
              "Volem comprovar…",
              "Si la pintura que descriu Beatrice existeix i com és"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Com pot semblar fonda una paret plana?",
              "resposta": [
                "Amb la perspectiva. És una manera de dibuixar que fa veure profunditat on no n’hi ha. Les línies que s’allunyen s’acosten fins que es troben en un punt."
              ]
            },
            {
              "pregunta": "On ho podem veure a la pintura de Beatrice?",
              "resposta": [
                "Mireu el sostre pintat, que té forma de volta. Seguiu les línies amb el dit. Després baixeu la mirada fins a la part de sota i compareu-la amb el que ha dit Beatrice."
              ]
            },
            {
              "pregunta": "La vas pintar tu?",
              "resposta": [
                "No. La va pintar Masaccio, un pintor que admiro. L’anomeno al començament del meu llibre, al costat de Brunelleschi i Ghiberti. Jo explico com es crea aquest efecte, però no sé qui va seure davant del fresc el dia 16."
              ]
            }
          ],
          "text": [
            "És escriptor i humanista. Els humanistes estudiaven els textos de Grècia i Roma. Va escriure «Della pittura», un llibre sobre com es pinta. No consta que fos a Florència el dia del crim. Les respostes parteixen de les idees del seu llibre."
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/trinitat\">Obre F4 i busca els detalls que diu Beatrice →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/beatrice-neri\">Torna a la declaració de Beatrice →</a>"
          ]
        }
      ],
      "fitxa": [
        "Els personatges reals del Renaixement",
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
      ],
      "objectiu": "Saber qui ens pot ajudar a comprovar les declaracions."
    },
    {
      "id": "proves",
      "num": "04",
      "titol": "Les proves",
      "objecte": "sobre",
      "documents": [
        {
          "id": "p1",
          "codi": "P1",
          "nom": "Una carta plegada dins el llibre de família",
          "tipus": "document",
          "paper": "carta",
          "imatges": [
            {
              "src": "imatges/p1-carta.jpg?v=3",
              "fitxer": "p1-carta.jpg",
              "proporcio": "3:2",
              "alt": "Carta plegada",
              "peu": "P1 · Carta plegada",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\"><summary>Si et costa llegir la imatge, obre el text</summary><p>«Matteo, el petit pregunta per què no pot dir-te pare quan et troba al mercat. Ahir va venir la teva esposa. Demà ens veurem a l’església. No pots continuar pagant dues cases amb promeses.» Signa Lucia. La carta porta data de 15 d’octubre.</p></details>"
        },
        {
          "id": "p2",
          "codi": "P2",
          "nom": "Un esborrany sense enviar",
          "tipus": "document",
          "paper": "esborrany",
          "imatges": [
            {
              "src": "imatges/p2-esborrany.jpg?v=3",
              "fitxer": "p2-esborrany.jpg",
              "proporcio": "3:2",
              "alt": "Esborrany sense enviar",
              "peu": "P2 · Esborrany sense enviar",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\"><summary>Si et costa llegir la imatge, obre el text</summary><p>«Si em portes dotze florins abans que tanquin, ningú no veurà el rebut del dia 12. Si no vens, demà el llegiran davant de tothom.» La lletra coincideix amb la de Matteo. No hi consta el destinatari.</p></details>"
        },
        {
          "id": "p3",
          "codi": "P3",
          "nom": "Còpia del registre de pagaments",
          "tipus": "document",
          "paper": "registre",
          "imatges": [
            {
              "src": "imatges/p3-registre-pagaments.jpg?v=3",
              "fitxer": "p3-registre-pagaments.jpg",
              "proporcio": "3:2",
              "alt": "Còpia del registre de pagaments",
              "peu": "P3 · Còpia del registre de pagaments",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\"><summary>Si et costa llegir la imatge, obre el text</summary><p>10 d’octubre | Transport de pedra fins a la plaça | 8 florins | marca de l’estrella.</p><p>12 d’octubre | Col·locació definitiva de tots els blocs de marbre de la llanterna de la cúpula | 84 florins cobrats | marca del compàs amb dues ratlles.</p><p>14 d’octubre | Reparació d’un carro | 3 florins | marca de la roda.</p></details>"
        },
        {
          "id": "p4",
          "codi": "P4",
          "nom": "Mostrari de marques dels tallers",
          "tipus": "document",
          "paper": "mostrari",
          "imatges": [
            {
              "src": "imatges/p4-mostrari-marques.jpg",
              "fitxer": "p4-mostrari-marques.jpg",
              "proporcio": "3:2",
              "alt": "Mostrari de marques dels tallers",
              "peu": "P4 · Mostrari de marques dels tallers",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\"><summary>Si et costa llegir la imatge, obre el text</summary><p>Un albarà de Lorenzo porta una estrella. El rebut de la reparació del carro porta una roda. En un contracte anterior signat per Giuliano Ferri hi ha un compàs amb dues ratlles. Un altre taller fa servir un compàs amb una sola ratlla.</p></details>"
        },
        {
          "id": "p5",
          "codi": "P5",
          "nom": "El full estripat",
          "tipus": "document",
          "paper": "estripat",
          "imatges": [
            {
              "src": "imatges/p5-full-estripat.jpg?v=3",
              "fitxer": "p5-full-estripat.jpg",
              "proporcio": "3:2",
              "alt": "Full estripat",
              "peu": "P5 · Full estripat",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\"><summary>Si et costa llegir la imatge, obre el text</summary><p>Fragment A, al costat de Matteo. «He rebut vuitanta-quatre florins per la col·locació…»</p><p>Fragment B, dins la bossa de Ferri. «…definitiva dels blocs de la llanterna. G. Ferri.»</p><p>Els marges i una taca de tinta encaixen. Al dors, Matteo va escriure «Comproveu-ho a l’obra».</p></details>"
        },
        {
          "id": "p6",
          "codi": "P6",
          "nom": "Registre del vigilant",
          "tipus": "document",
          "paper": "quadern",
          "imatges": [
            {
              "src": "imatges/p6-registre-vigilant.jpg?v=3",
              "fitxer": "p6-registre-vigilant.jpg",
              "proporcio": "3:2",
              "alt": "Registre del vigilant",
              "peu": "P6 · Registre del vigilant",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\"><summary>Si et costa llegir la imatge, obre el text</summary><p>16 d’octubre</p><p>17.30 · Matteo entra sol.</p><p>17.40 em demana llum.</p><p>17.45 entra el titular del compàs de dues ratlles. Li reconec la cara i comprovo el segell.</p><p>18.05 surt amb un paquet.</p><p>18.10 tanco. No ha passat ningú més. Conservo l’única clau fins a l’obertura de l’endemà.</p></details><p class=\"mateixa-peca\">Aquest registre surt al pas 1 i al pas 4. És la mateixa peça.</p>"
        },
        {
          "id": "p7",
          "codi": "P7",
          "nom": "Inventari de l’escorcoll",
          "tipus": "document",
          "paper": "inventari",
          "imatges": [
            {
              "src": "imatges/p7-inventari.jpg",
              "fitxer": "p7-inventari.jpg",
              "proporcio": "3:2",
              "alt": "Inventari de l’escorcoll",
              "peu": "P7 · Inventari de l’escorcoll",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\"><summary>Si et costa llegir la imatge, obre el text</summary><p>A casa de Ferri, embolicat en roba, apareix el llibre absent del magatzem. La coberta té les inicials de Matteo. Hi falta el full corresponent al 12 d’octubre.</p></details>"
        }
      ],
      "fitxa": [
        "Tres investigacions",
        [
          [
            "El secret de Matteo",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p1\">P1</a>. A qui podia fer mal aquest secret?",
            "Matteo amagava que …",
            "Això podia fer mal a … perquè …"
          ],
          [
            "Qui cobrava i per què",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a>, <a class=\"enllac-intern\" href=\"#proves/p3\">P3</a>, <a class=\"enllac-intern\" href=\"#proves/p4\">P4</a> i <a class=\"enllac-intern\" href=\"#proves/p5\">P5</a>. Compara les marques i els dos trossos del rebut. Qui va cobrar els 84 florins i per quina feina?",
            "Va cobrar … per …",
            "Ho sé perquè la prova P… i la prova P… coincideixen en …"
          ],
          [
            "Qui va entrar i què es va endur",
            "Obre <a class=\"enllac-intern\" href=\"#proves/p4\">P4</a>, <a class=\"enllac-intern\" href=\"#proves/p6\">P6</a> i <a class=\"enllac-intern\" href=\"#proves/p7\">P7</a>. Compara el registre del vigilant amb l’inventari. Què va passar entre l’entrada de Matteo i el tancament?",
            "Quan podia haver mort? → Entre les … i les …",
            "Qui hi va entrar després? → …",
            "Què es va endur? → …"
          ],
          [
            "La meva conclusió",
            "Torna a la taula del pas 2. Afegeix-hi només el que ha canviat. Aquí escriu una sola frase.",
            "Les proves P…, P… i P… juntes indiquen que …"
          ]
        ]
      ],
      "objectiu": "Relacionar les proves per reconstruir què va passar al magatzem."
    },
    {
      "id": "arxiu",
      "num": "05",
      "titol": "L’arxiu històric",
      "objecte": "llibre",
      "documents": [
        {
          "id": "trinitat",
          "nom": "Beatrice Neri · F4 La Trinitat",
          "autor": "Masaccio",
          "tipus": "obra",
          "paper": "antic",
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Beatrice?</h2><p>«Vam seure davant d’una pintura. Semblava una capella de veritat i a baix hi havia un esquelet.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/alberti\">Leon Battista Alberti →</a></p><h2>Què hi pots mirar?</h2><p>És un fresc. Vol dir que es va pintar sobre el guix humit de la paret. Amplia la imatge. Segueix amb el dit les línies del sostre. Després mira la part de baix.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.smn.it/it/opere/la-trinita-del-masaccio/\" target=\"_blank\" rel=\"noopener noreferrer\">Santa Maria Novella | La Trinitat de Masaccio ↗</a><details><summary>Necessites ajuda?</summary><p>La fitxa del museu és en italià. Busca <b>scheletro</b> (esquelet), <b>prospettiva</b> (perspectiva) i <b>affresco</b> (fresc).</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/beatrice-neri\">Torna a la declaració de Beatrice →</a></p></div>",
          "imatges": [
            {
              "src": "../../imatges/trinitat.jpg",
              "proporcio": "1:2",
              "alt": "Masaccio · La Trinitat, Santa Maria Novella",
              "peu": "Masaccio · La Trinitat, Santa Maria Novella",
              "llest": true
            },
            {
              "src": "imatges/f4-trinitat-volta.webp",
              "fitxer": "f4-trinitat-volta.webp",
              "proporcio": "4:3",
              "alt": "Detall de la part alta de La Trinitat de Masaccio",
              "peu": "La Trinitat · Detall de la part alta",
              "llest": false
            },
            {
              "src": "imatges/f4-trinitat-base.webp",
              "fitxer": "f4-trinitat-base.webp",
              "proporcio": "3:1",
              "alt": "Detall de la part baixa de La Trinitat de Masaccio",
              "peu": "La Trinitat · Detall de la part baixa",
              "llest": false
            }
          ]
        },
        {
          "id": "portes",
          "nom": "Lorenzo Bellandi · F3 Les portes del baptisteri",
          "autor": "Lorenzo Ghiberti",
          "tipus": "obra",
          "paper": "antic",
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Lorenzo?</h2><p>«Li vaig ensenyar unes portes de bronze amb escenes de la vida de Jesús. Feia anys que estaven acabades.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/ghiberti\">Lorenzo Ghiberti →</a></p><h2>Què hi pots mirar?</h2><p>Compara les dues portes. Compta els requadres i mira’n la forma. Busca quines històries expliquen. Després comprova quina estava acabada el 1438.</p><p>El nom «Porta Nord» és d’avui. El 1438 aquella porta era a l’entrada que mira a la catedral. La van canviar de lloc el 1452, quan van posar-hi la nova.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-del-paradiso/8623/lorenzo-ghiberti-porta-nord-del-battistero-1403-1424\" target=\"_blank\" rel=\"noopener noreferrer\">Museo dell’Opera del Duomo | Porta Nord ↗</a><a class=\"font-externa\" href=\"https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-del-paradiso/8622/lorenzo-ghiberti-porta-del-paradiso-del-battistero-1425-1452\" target=\"_blank\" rel=\"noopener noreferrer\">Museo dell’Opera del Duomo | Porta del Paradiso ↗</a><details><summary>Necessites ajuda?</summary><p><b>Christ</b> vol dir Crist i <b>Old Testament</b> vol dir Antic Testament. Els anys són al títol de cada fitxa. El primer és l’inici i el segon és el final. L’any del crim és el 1438.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/lorenzo-bellandi\">Torna a la declaració de Lorenzo →</a></p></div>",
          "imatges": [
            {
              "src": "../../imatges/nord.jpg",
              "proporcio": "3:4",
              "alt": "Porta Nord · Detall dels requadres",
              "peu": "Porta Nord · Detall dels requadres",
              "llest": true
            },
            {
              "src": "../../imatges/paradis.jpg",
              "proporcio": "2:3",
              "alt": "Porta del Paradís · Vista de conjunt",
              "peu": "Porta del Paradís · Vista de conjunt",
              "llest": true
            },
            {
              "src": "imatges/f3-porta-nord-conjunt.webp",
              "fitxer": "f3-porta-nord-conjunt.webp",
              "proporcio": "31:51",
              "alt": "Porta Nord del baptisteri de Florència, vista de conjunt",
              "peu": "Porta Nord · Vista de conjunt",
              "llest": false
            },
            {
              "src": "imatges/f3-paradis-detall.webp",
              "fitxer": "f3-paradis-detall.webp",
              "proporcio": "1:1",
              "alt": "Detall d’un requadre de la Porta del Paradís",
              "peu": "Porta del Paradís · Detall d’un requadre",
              "llest": false
            }
          ]
        },
        {
          "id": "cupula",
          "nom": "Giuliano Ferri · F2 La cúpula i la llanterna",
          "tipus": "obra",
          "paper": "antic",
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Giuliano?</h2><p>«Vaig revisar els blocs de marbre blanc de la llanterna. Ja estaven tots col·locats.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/brunelleschi\">Filippo Brunelleschi →</a></p><h2>Què hi pots mirar?</h2><p>Localitza la llanterna a les dues fotografies. És la torre blanca del cim. Les fotos són d’avui. Busca a la segona font <b>project was approved</b> (van aprovar el projecte) i <b>first stone</b> (primera pedra). Compara aquests anys amb <a class=\"enllac-intern\" href=\"#proves/p3\">P3</a> i <a class=\"enllac-intern\" href=\"#proves/p5\">P5</a>.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://duomo.firenze.it/en/40/dome\" target=\"_blank\" rel=\"noopener noreferrer\">Opera di Santa Maria del Fiore | La cúpula ↗</a><a class=\"font-externa\" href=\"https://duomo.firenze.it/en/opera-magazine/post/4459/topping-the-dome-from-the-lantern-to-the-verrocchio-s-ball-part-1\" target=\"_blank\" rel=\"noopener noreferrer\">Opera di Santa Maria del Fiore | De la llanterna a l’esfera de Verrocchio ↗</a><details><summary>Necessites ajuda?</summary><p>El 1436 es va acabar la cúpula i es va aprovar el projecte de la llanterna. La primera pedra de la llanterna es va posar el 1446. Situa ara el 1438 entre aquestes dates.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/giuliano-ferri\">Torna a la declaració de Giuliano →</a></p></div>",
          "imatges": [
            {
              "src": "../../imatges/cupula.jpg",
              "proporcio": "3:4",
              "alt": "La cúpula vista des del campanar",
              "peu": "La cúpula vista des del campanar",
              "llest": true
            },
            {
              "src": "../../imatges/llanterna.jpg",
              "proporcio": "4:3",
              "alt": "La llanterna de marbre blanc",
              "peu": "La llanterna de marbre blanc",
              "llest": true
            }
          ]
        },
        {
          "id": "della-pittura",
          "nom": "Giuliano Ferri · F1 El pròleg de «Della pittura»",
          "autor": "Leon Battista Alberti",
          "tipus": "document",
          "paper": "antic",
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Giuliano?</h2><p>«Ja estaven tots col·locats.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/alberti\">Leon Battista Alberti →</a></p><h2>Què hi pots mirar?</h2><p>Alberti dedica el pròleg a Brunelleschi i li diu «Pippo». Fixa’t en què admira i en què no diu.</p><p>En català. «… una construcció tan gran, alçada per damunt dels cels, prou ampla per cobrir amb la seva ombra tots els pobles toscans …»</p><p><em lang=\"it\">«… struttura sì grande, erta sopra e’ cieli, ampla da coprire con sua ombra tutti e’ popoli toscani …»</em></p><p>Al mateix pròleg elogia Donato, Nencio, Luca i Masaccio. Nencio és Lorenzo Ghiberti. Aquesta font ens dona context sobre els artistes de l’època.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://it.wikisource.org/wiki/Della_pittura_(Alberti)/Prologo\" target=\"_blank\" rel=\"noopener noreferrer\">Llegiu el pròleg a Wikisource ↗</a><details><summary>Necessites ajuda?</summary><p>Alberti exagera per mostrar admiració. Pregunta’t si això és un elogi o un rebut.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/giuliano-ferri\">Torna a la declaració de Giuliano →</a></p></div>",
          "imatges": [
            {
              "src": "../../imatges/alberti.jpg",
              "proporcio": "9:16",
              "alt": "Alberti · Inici del primer llibre en una edició de 1547. El fragment del pròleg és a sota.",
              "peu": "Alberti · Inici del primer llibre en una edició de 1547. El fragment del pròleg és a sota.",
              "llest": true
            }
          ]
        },
        {
          "id": "portes-taller",
          "nom": "Tommaso Ricci · F3 Les portes del baptisteri",
          "autor": "Lorenzo Ghiberti",
          "tipus": "obra",
          "paper": "antic",
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Tommaso?</h2><p>«Hi feien unes portes noves amb històries de l’Antic Testament. Encara no estaven acabades.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/ghiberti\">Lorenzo Ghiberti →</a></p><h2>Què hi pots mirar?</h2><p>Compara les dues portes. Compta els requadres i mira’n la forma. Busca quines històries expliquen. Després comprova quina estava acabada el 1438.</p><p>El nom «Porta Nord» és d’avui. El 1438 aquella porta era a l’entrada que mira a la catedral. La van canviar de lloc el 1452, quan van posar-hi la nova.</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-del-paradiso/8623/lorenzo-ghiberti-porta-nord-del-battistero-1403-1424\" target=\"_blank\" rel=\"noopener noreferrer\">Museo dell’Opera del Duomo | Porta Nord ↗</a><a class=\"font-externa\" href=\"https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-del-paradiso/8622/lorenzo-ghiberti-porta-del-paradiso-del-battistero-1425-1452\" target=\"_blank\" rel=\"noopener noreferrer\">Museo dell’Opera del Duomo | Porta del Paradiso ↗</a><details><summary>Necessites ajuda?</summary><p><b>Christ</b> vol dir Crist i <b>Old Testament</b> vol dir Antic Testament. Els anys són al títol de cada fitxa. El primer és l’inici i el segon és el final. L’any del crim és el 1438.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/tommaso-ricci\">Torna a la declaració de Tommaso →</a></p></div>",
          "imatges": [
            {
              "src": "../../imatges/nord.jpg",
              "proporcio": "3:4",
              "alt": "Porta Nord · Detall dels requadres",
              "peu": "Porta Nord · Detall dels requadres",
              "llest": true
            },
            {
              "src": "../../imatges/paradis.jpg",
              "proporcio": "2:3",
              "alt": "Porta del Paradís · Vista de conjunt",
              "peu": "Porta del Paradís · Vista de conjunt",
              "llest": true
            },
            {
              "src": "imatges/f3-porta-nord-conjunt.webp",
              "fitxer": "f3-porta-nord-conjunt.webp",
              "proporcio": "31:51",
              "alt": "Porta Nord del baptisteri de Florència, vista de conjunt",
              "peu": "Porta Nord · Vista de conjunt",
              "llest": false
            },
            {
              "src": "imatges/f3-paradis-detall.webp",
              "fitxer": "f3-paradis-detall.webp",
              "proporcio": "1:1",
              "alt": "Detall d’un requadre de la Porta del Paradís",
              "peu": "Porta del Paradís · Detall d’un requadre",
              "llest": false
            }
          ]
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
                "Beatrice",
                "…",
                "…",
                "…"
              ],
              [
                "Lorenzo",
                "…",
                "…",
                "…"
              ],
              [
                "Giuliano",
                "…",
                "…",
                "…"
              ],
              [
                "Tommaso",
                "…",
                "…",
                "…"
              ]
            ]
          ]
        ]
      ],
      "objectiu": "Comprovar les quatre versions amb les obres i les fonts de Florència."
    },
    {
      "id": "acusacio",
      "num": "06",
      "titol": "Prepareu l’acusació",
      "objecte": "tribunal",
      "documents": [
        {
          "id": "preguntes",
          "nom": "Guió del judici i preguntes",
          "tipus": "llista",
          "paper": "mecanografiat",
          "numerada": true,
          "elements": [
            "<strong>Identifiqueu el cas.</strong> Número, títol, noms de la parella, ciutat i any. Resumiu el crim en una frase.",
            "<strong>Situeu la ciutat.</strong> Situeu Florència el 1438. Expliqueu qui finançava les obres i quin prestigi donaven a la ciutat.",
            "<strong>Ensenyeu el lloc.</strong> Mostreu Santa Maria del Fiore i distingiu-la del magatzem fictici.",
            "<strong>Presenteu tres persones reals.</strong> Expliqueu qui eren Brunelleschi, Ghiberti i Alberti i què aporta cadascun a la investigació.",
            "<strong>Obra A · Cúpula amb la llanterna.</strong> Parla un membre de la parella. Marca la llanterna amb una fletxa. Separa projecte i construcció en una línia del temps. Què es podia veure el 1438? Compara-ho amb P3.",
            "<strong>Obra B · Porta Nord.</strong> Parla l’altre membre. Marca un requadre. Compara’l amb un de la Porta del Paradís. Quina porta descriu cada declaració? Compareu també la cúpula i la porta.",
            "<strong>Font escrita · Alberti.</strong> Llegeix una frase de F1 en català. Què admira? Què no ens diu?",
            "<strong>Comproveu una coartada.</strong> Què diu un sospitós? Ensenyeu quina obra us ha ajudat a comprovar-ho.",
            "<strong>Defenseu l’acusació.</strong> Quan va morir Matteo? Qui hi va entrar després? Identifiqueu la persona acusada, el mòbil i dues proves numerades. Descarteu una alternativa. Digueu en una frase quina prova us ha fet canviar o mantenir la primera hipòtesi.",
            "<strong>Acrediteu les fonts.</strong> Indiqueu autor o institució, títol i enllaç de cada imatge i text. Separeu les fonts reals de les proves inventades. Deixeu-ho en pantalla."
          ],
          "nota": "Canva de 4 minuts. Dediqueu 3 minuts als punts 1–7 i 1 minut als punts 8–9. Cadascú explica una obra amb títol, autoria, data, lloc, tècnica i un detall marcat. Investigueu les quatre coartades a la llibreta. Lliureu el Canva per Classroom."
        }
      ],
      "fitxa": [
        "Preparació del judici",
        [
          [
            "Escric la meva acusació",
            "Primer treballa individualment. Revisa les taules i les proves abans de parlar amb la parella.",
            "Acuso …",
            "Crec que ho va fer perquè …",
            "Va tenir l’oportunitat de fer-ho quan …",
            "La prova P… demostra …",
            "La prova P… també indica …",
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
        "Obriu el guió del judici i feu un sol Canva de 10 diapositives per parella. Incloeu les tres persones reals, les dues obres amb detalls marcats i una frase d’Alberti. Cadascú explica una obra. Assageu 4 minuts i lliureu el Canva a Classroom."
      ],
      "objectiu": "Defensar l’acusació amb proves i explicar el Renaixement."
    }
  ],
  "credits": [
    "Portades, escena i retrats del joc recreats amb IA. Els marcadors són moderns. Les proves P1–P7 són fictícies.",
    "F1 · <a href=\"https://dlib.biblhertz.it/perspectiva/doc09.I.html\">Bibliotheca Hertziana · Alberti, La pittura (1547)</a>.",
    "F4 · <a href=\"https://my.meural.netgear.com/artists/376/masaccio\">Masaccio · La Trinitat, reproducció via Meural</a>.",
    "<a href=\"https://commons.wikimedia.org/wiki/File%3ASanta_Maria_del_Fiore_%28Florence%29_-_Dome.jpg\">F2 · Cúpula · Yair Haklai</a> · Wikimedia Commons · <a href=\"https://creativecommons.org/licenses/by-sa/3.0/\">CC BY-SA 3.0</a> · Mida reduïda.",
    "<a href=\"https://commons.wikimedia.org/wiki/File%3ATip_of_Brunelleschi%E2%80%99s_dome.jpg\">F2 · Llanterna · Maksim Sokolov (maxergon.com)</a> · Wikimedia Commons · <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a> · Mida reduïda.",
    "<a href=\"https://commons.wikimedia.org/wiki/File%3APorta_nord_del_battistero.JPG\">F3 · Porta Nord · Sailko</a> · Wikimedia Commons · <a href=\"https://creativecommons.org/licenses/by/2.5/\">CC BY 2.5</a> · Mida reduïda.",
    "<a href=\"https://commons.wikimedia.org/wiki/File%3ALorenzo_ghiberti%2C_porta_del_paradiso%2C_1425-52%2C_00.JPG\">F3 · Porta del Paradís · Sailko</a> · Wikimedia Commons · <a href=\"https://creativecommons.org/licenses/by/3.0/\">CC BY 3.0</a> · Mida reduïda."
  ]
}

// El registre del vigilant (P6) és el mateix objecte al pas 1 i al pas 4
CAS.carpetes[0].documents.push(CAS.carpetes[3].documents.find(d => d.id === 'p6'))
// Activa les imatges pendents que ja s'han desat
CAS.carpetes.forEach(c => c.documents.forEach(d => (d.imatges || []).forEach(m => { if (IMATGES_LLESTES.includes(m.fitxer)) m.llest = true })))
