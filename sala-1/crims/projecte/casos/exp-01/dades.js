/* Expedient públic per a l’alumnat · Mort sota la cúpula */
const CAS = {
  "num": "01",
  "titol": "Mort sota la cúpula",
  "ciutat": "Florència",
  "estat": "Cas obert",
  "foto": {
    "src": "../../imatges/exp-01.jpg",
    "alt": "La cúpula de Santa Maria del Fiore, a Florència, en blanc i negre",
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
      "Responsable de la revisió de factures dels proveïdors"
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
          "text": "<div class=\"acta\"><p>Florència · 17 d’octubre de 1438</p><h2>Inspecció del magatzem</h2><p>El vigilant ha obert el magatzem dels comptes, al costat de les obres de Santa Maria del Fiore. Ha trobat Matteo Bellandi mort darrere la taula. Tenia un cop al cap. A tocar de la mà hi havia un tros de rebut. La bossa amb les monedes era al seu lloc. El llibre de pagaments havia desaparegut.</p><h2>Declaració del vigilant</h2><p>La nit abans, quan va tancar la porta, el vigilant va donar per fet que tothom havia marxat. Ara recorda una cosa que no li quadra. L’última persona que va sortir duia un paquet embolicat amb roba. Quan havia entrat, portava les mans buides.</p><h2>Fets comprovats</h2><p>El cop al cap va ser intencionat i va causar la mort a l’acte. El vigilant havia inspeccionat el local buit abans que hi entrés Matteo. No hi havia ningú amagat. El pany i la reixa de la finestra estan intactes.</p><span>Investigació oberta</span></div>"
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
              "Responsable de la revisió de factures dels proveïdors"
            ],
            [
              "Ciutat",
              "Florència"
            ]
          ],
          "text": [
            "Matteo Bellandi, 46 anys, casat amb Beatrice. Revisava factures dels proveïdors dels tallers. Comprovava si el material facturat coincidia amb el que arribava a l’obra. Feia dies que preguntava qui havia autoritzat un pagament de 84 florins.",
            "A casa el tenien per un home estalviador. Però cada mes una part del seu sou acabava en una altra adreça. Al taller tothom sabia que acabava de fer acomiadar un aprenent. I a la família no tothom li perdonava com havia administrat l’herència."
          ]
        },
        {
          "id": "reconstruccio",
          "nom": "Reconstrucció de l’escena",
          "tipus": "document",
          "paper": "mecanografiat",
          "imatges": [
            {
              "src": "imatges/escena-crim.jpg",
              "fitxer": "escena-crim.jpg",
              "proporcio": "3:2",
              "alt": "Escena del crim: el magatzem dels comptes",
              "peu": "Reconstrucció fictícia · Florència, 1438",
              "llest": true
            }
          ],
          "text": [
            "Dibuixeu la plaça entre la catedral i el baptisteri. Localitzeu el campanar. Després, en un requadre separat, dibuixeu el magatzem fictici. Té una única porta vigilada, una finestra alta amb reixa, una taula que tapa la vista del terra i un armari de comptes. La reixa i el pany apareixen intactes."
          ]
        },
        {
          "id": "elements",
          "nom": "Elements que cal investigar",
          "tipus": "llista",
          "paper": "mecanografiat",
          "elements": [
            "Què hi ha a tocar de la víctima? Què falta al magatzem?",
            "Quines vies d’entrada i de sortida té el local?",
            "Què va veure el vigilant i què va donar per fet?",
            "Què sembla que buscava qui va entrar al magatzem?",
            "Quina diferència hi ha entre voler els diners de Matteo i voler allò que Matteo sabia?"
          ]
        }
      ]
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
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Què vau trobar a casa?",
              "resposta": [
                "Un rebut de lloguer a nom d’una altra dona. Quinze anys de matrimoni i resulta que pago les cortines d’una casa on no he entrat mai."
              ]
            },
            {
              "pregunta": "On éreu ahir a la tarda?",
              "resposta": [
                "A Santa Maria Novella. Vaig seure davant d’una paret que sembla obrir-se com una capella. A baix hi ha un esquelet. No estava sola. M’hi esperava la dona del rebut."
              ]
            },
            {
              "pregunta": "Què havíeu dit al vigilant?",
              "resposta": [
                "Que no la coneixia. No volia que tot Florència sabés què passava a casa."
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
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què discutíeu?",
              "resposta": [
                "Em devia la meva part de l’herència. Un creditor amenaça de quedar-se la botiga."
              ]
            },
            {
              "pregunta": "On vau anar després?",
              "resposta": [
                "Al baptisteri. Vaig ensenyar a un comprador unes portes de bronze amb escenes de la vida de Crist. Feia anys que estaven acabades."
              ]
            },
            {
              "pregunta": "Per què dúieu la clau del vostre germà?",
              "resposta": [
                "L’havia agafada d’amagat. És la de l’armari de casa. Buscava el testament."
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
              "Contractista"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Què revisava Matteo?",
              "resposta": [
                "Una factura meva. Sempre trobava pegues. Jo no li dec ni un florí."
              ]
            },
            {
              "pregunta": "On éreu ahir?",
              "resposta": [
                "A dalt de la cúpula. Vaig inspeccionar els blocs de marbre blanc de la llanterna. Ja estaven tots col·locats. No vaig passar pel magatzem."
              ]
            },
            {
              "pregunta": "I el paquet?",
              "resposta": [
                "Venc pedra. Si algú em va veure sortir amb un paquet, em confon amb un altre."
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
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Què va passar amb Matteo?",
              "resposta": [
                "Em va acusar de robar bronze. Em van fer fora. Vaig jurar que se’n penediria."
              ]
            },
            {
              "pregunta": "On éreu?",
              "resposta": [
                "En un altre taller. Preparaven unes portes noves amb històries de l’Antic Testament. Encara hi faltava molta feina."
              ]
            },
            {
              "pregunta": "Per què us amagàveu?",
              "resposta": [
                "Hi treballava sense permís del mestre anterior. Necessitava cobrar."
              ]
            }
          ]
        }
      ],
      "avis": "Després de la primera resposta, formuleu una hipòtesi abans de continuar l’interrogatori."
    },
    {
      "id": "testimonis",
      "num": "03",
      "titol": "Els testimonis històrics",
      "objecte": "retrats",
      "avis": "Els retrats i les entrevistes són recreacions amb finalitat educativa.",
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
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Què hauria de mirar en arribar a la plaça?",
              "resposta": [
                "Mira amunt. Després dibuixa què creus que trobaries si tallessis la coberta per la meitat."
              ]
            },
            {
              "pregunta": "Quan es pot cobrar una obra?",
              "resposta": [
                "Quan em portes un dibuix, sé què vols fer. Quan em portes una pedra, sé què tens. Encara em falta veure on l’has posada."
              ]
            },
            {
              "pregunta": "Ens podem refiar d’una vista actual?",
              "resposta": [
                "Tu i jo podem mirar el mateix edifici i veure coses diferents. Quants anys ens separen?"
              ]
            }
          ],
          "recerca": [
            "Localitzeu una secció de la cúpula. Marqueu-hi les dues capes i la llanterna. Busqueu tres dates diferents per a la cúpula, l’aprovació de la llanterna i l’inici de la seva construcció."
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
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Dos testimonis parlen de portes diferents. Qui menteix?",
              "resposta": [
                "Abans de discutir, pregunteu-los què hi van veure representat."
              ]
            },
            {
              "pregunta": "Com es distingeixen les obres?",
              "resposta": [
                "Compteu els compartiments grans. Mireu si tenen la mateixa forma i si expliquen les mateixes històries."
              ]
            },
            {
              "pregunta": "Podem visitar el taller?",
              "resposta": [
                "Una peça al taller i una porta instal·lada a la plaça tenen històries diferents."
              ]
            }
          ],
          "recerca": [
            "Compareu els dos conjunts del baptisteri. Feu constar el tema, la forma dels plafons i l’estat de cada encàrrec el 1438."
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
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què escriviu sobre artistes?",
              "resposta": [
                "M’interessa si els homes del nostre temps són capaços de rivalitzar amb els antics."
              ]
            },
            {
              "pregunta": "Com reconeixerem una il·lusió de profunditat?",
              "resposta": [
                "Seguiu amb la mirada les línies d’una volta pintada. Cap a on us porten?"
              ]
            },
            {
              "pregunta": "El vostre elogi permet datar una factura?",
              "resposta": [
                "Llegiu què vaig escriure i decidiu què hi podeu demostrar."
              ]
            }
          ],
          "recerca": [
            "Relacioneu el fragment de l’arxiu amb una idea de l’humanisme. Quina diferència hi ha entre elogiar una obra i certificar què s’ha acabat?"
          ]
        }
      ]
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
          "text": "<details class=\"transcripcio-prova\"><summary>Transcripció de la carta</summary><p>«Matteo, el petit pregunta per què no pot dir-te pare quan et troba al mercat. Ahir va venir la teva esposa. Demà ens veurem a l’església. No pots continuar pagant dues cases amb promeses.» Signa Lucia. La carta porta data de 15 d’octubre.</p></details>"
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
          "text": "<details class=\"transcripcio-prova\"><summary>Transcripció i autoria</summary><p>«Si em portes dotze florins abans que tanquin, ningú no veurà el rebut del dia 12. Si no vens, demà el llegiran davant de tothom.» La lletra coincideix amb la de Matteo. No hi consta el destinatari.</p></details>"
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
          "text": "<details class=\"transcripcio-prova\"><summary>Llegiu les anotacions</summary><p>10 d’octubre | Transport de pedra fins a la plaça | 8 florins | marca de l’estrella.</p><p>12 d’octubre | Col·locació definitiva de tots els blocs de marbre de la llanterna de la cúpula | 84 florins cobrats | marca del compàs amb dues ratlles.</p><p>14 d’octubre | Reparació d’un carro | 3 florins | marca de la roda.</p></details>"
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
          "text": "<details class=\"transcripcio-prova\"><summary>Descripció de les marques</summary><p>Un albarà de Lorenzo porta una estrella. El rebut de la reparació del carro porta una roda. En un contracte anterior signat per Giuliano Ferri hi ha un compàs amb dues ratlles. Un altre taller fa servir un compàs amb una sola ratlla.</p></details>"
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
          "text": "<details class=\"transcripcio-prova\"><summary>Transcripció i lloc de la troballa</summary><p>Fragment A, al costat de Matteo. «He rebut vuitanta-quatre florins per la col·locació…»</p><p>Fragment B, dins la bossa de Ferri. «…definitiva dels blocs de la llanterna. G. Ferri.»</p><p>Els marges i una taca de tinta encaixen. Al dors, Matteo va escriure «Comproveu-ho a l’obra».</p></details>"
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
          "text": "<details class=\"transcripcio-prova\"><summary>Transcripció del registre</summary><p>16 d’octubre</p><p>17.30 · Matteo entra sol.</p><p>17.40 em demana llum.</p><p>17.45 entra el titular del compàs de dues ratlles. Li reconec la cara i comprovo el segell.</p><p>18.05 surt amb un paquet.</p><p>18.10 tanco. No ha passat ningú més. Conservo l’única clau fins a l’obertura de l’endemà.</p></details>"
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
          "text": "<details class=\"transcripcio-prova\"><summary>Llegiu l’inventari</summary><p>A casa de Ferri, embolicat en roba, apareix el llibre absent del magatzem. La coberta té les inicials de Matteo. Hi falta el full corresponent al 12 d’octubre.</p></details>"
        }
      ]
    },
    {
      "id": "arxiu",
      "num": "05",
      "titol": "L’arxiu històric",
      "objecte": "llibre",
      "documents": [
        {
          "id": "della-pittura",
          "nom": "El pròleg de «Della pittura»",
          "autor": "Leon Battista Alberti",
          "tipus": "document",
          "paper": "antic",
          "text": [
            "Leon Battista Alberti, Della pittura, pròleg dedicat a Filippo Brunelleschi. Transcripció italiana.",
            "<em lang=\"it\">«… struttura sì grande, erta sopra e’ cieli, ampla da coprire con sua ombra tutti e’ popoli toscani …»</em>",
            "Traducció de treball. «… una construcció tan gran, alçada per damunt dels cels, prou ampla per cobrir amb la seva ombra tots els pobles toscans …»",
            "Què vol transmetre Alberti amb aquesta exageració? Qui és «Pippo»? Busqueu en el pròleg amb quins artistes del passat compara els seus contemporanis.",
            "<a class=\"font-externa\" href=\"https://it.wikisource.org/wiki/Della_pittura_(Alberti)/Prologo\" target=\"_blank\" rel=\"noopener noreferrer\">Llegiu el pròleg a Wikisource ↗</a>"
          ]
        },
        {
          "id": "cupula",
          "nom": "La cúpula de Santa Maria del Fiore i la seva llanterna",
          "tipus": "obra",
          "paper": "antic",
          "text": [
            "Dibuixeu una línia del temps. Distingiu l’aprovació d’un projecte de l’inici dels treballs i de l’acabament de l’obra. Col·loqueu-hi la factura P3. Fixeu-vos en el verb que descriu la feina cobrada.",
            "<a class=\"font-externa\" href=\"https://duomo.firenze.it/en/40/dome\" target=\"_blank\" rel=\"noopener noreferrer\">Opera di Santa Maria del Fiore | La cúpula ↗</a>",
            "<a class=\"font-externa\" href=\"https://duomo.firenze.it/en/opera-magazine/post/4459/topping-the-dome-from-the-lantern-to-the-verrocchio-s-ball-part-1\" target=\"_blank\" rel=\"noopener noreferrer\">Opera di Santa Maria del Fiore | De la llanterna a l’esfera de Verrocchio ↗</a>"
          ]
        },
        {
          "id": "portes",
          "nom": "Les portes del baptisteri de Florència",
          "autor": "Lorenzo Ghiberti",
          "tipus": "obra",
          "paper": "antic",
          "text": [
            "Identifiqueu quina de les dues obres descriu cada sospitós. Poden ser compatibles les dues declaracions? Una descripció correcta demostra que la persona hi era aquella tarda?",
            "<a class=\"font-externa\" href=\"https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-del-paradiso/8623/lorenzo-ghiberti-porta-nord-del-battistero-1403-1424\" target=\"_blank\" rel=\"noopener noreferrer\">Museo dell’Opera del Duomo | Porta Nord ↗</a>",
            "<a class=\"font-externa\" href=\"https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-del-paradiso/8622/lorenzo-ghiberti-porta-del-paradiso-del-battistero-1425-1452\" target=\"_blank\" rel=\"noopener noreferrer\">Museo dell’Opera del Duomo | Porta del Paradiso ↗</a>"
          ]
        },
        {
          "id": "trinitat",
          "nom": "La Trinitat",
          "autor": "Masaccio",
          "tipus": "obra",
          "paper": "antic",
          "text": [
            "Observeu la volta i la part inferior de la pintura. Traceu dues línies de fuga damunt d’una còpia digital i expliqueu quina impressió produeixen. Quin detall de la declaració podeu verificar?",
            "<a class=\"font-externa\" href=\"https://www.smn.it/it/opere/la-trinita-del-masaccio/\" target=\"_blank\" rel=\"noopener noreferrer\">Santa Maria Novella | La Trinitat de Masaccio ↗</a>"
          ]
        }
      ]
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
            "<strong>Analitzeu l’obra A.</strong> Obra A · Cúpula de Santa Maria del Fiore amb la llanterna. Separeu projecte i construcció. Què es podia veure el 1438? Marqueu la llanterna i contrasteu la cronologia amb la factura.",
            "<strong>Analitzeu l’obra B.</strong> Obra B · Porta Nord del baptisteri. Compareu-ne els plafons amb els de la Porta del Paradís. Quina porta descriu cada declaració? Assenyaleu la forma dels plafons.",
            "<strong>Llegiu una font real.</strong> F1 · Pròleg de Della pittura. Què elogia Alberti? Què no certifica? Llegiu-ne un fragment i expliqueu-lo.",
            "<strong>Poseu a prova una coartada.</strong> Contrasteu una coartada amb les obres. Què heu comprovat? Què queda obert?",
            "<strong>Defenseu l’acusació.</strong> Quan va morir Matteo? Qui hi va entrar després? Identifiqueu la persona acusada, el mòbil i dues proves numerades. Descarteu una alternativa.",
            "<strong>Acrediteu les fonts.</strong> Indiqueu autor o institució, títol i enllaç de cada imatge i text. Separeu les fonts reals de les proves inventades. Deixeu-ho en pantalla."
          ],
          "nota": "Canva de 4 minuts. Dediqueu 3 minuts als punts 1–7 i 1 minut als punts 8–9. Cadascú explica una obra amb títol, autoria, data, lloc, tècnica i un detall marcat. Investigueu les quatre coartades a la llibreta. Lliureu el Canva per Classroom."
        }
      ]
    }
  ],
  "credits": [
    "Cúpula de la portada: fotografia del segle XIX, Rijksmuseum. CC0.",
    "Retrats i escena del crim recreats amb IA. Les proves P1–P7 són documents ficticis del joc."
  ]
}
