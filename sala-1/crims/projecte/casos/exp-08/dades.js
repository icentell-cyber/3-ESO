/* EXPEDIENT 08 — EL FILÒSOF ASSASSINAT
   Arxiu gràfic incorporat.
   ATENCIÓ: aquest fitxer és públic. */
const IMATGES_LLESTES = ["victima.webp","escena.webp","sospitos-a.webp","sospitos-b.webp","sospitos-c.webp","sospitos-d.webp","testimoni-1.webp","testimoni-2.webp","testimoni-3.webp","p1.webp","p2.webp","p3.webp","p4.webp","p5.webp","p6.webp","p7.webp","f1-atenes.webp","f1-atenes-centre.webp","f2-disputa.webp","f2-disputa-centre.webp"]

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
          "text": "<div class=\"acta\"><p>Roma · 10 de desembre de 1512</p><h2>Què ha passat?</h2><p>Leone havia anunciat davant de tothom que, abans que acabés la lectura, tornaria a una persona el nom que li havien robat. Va fer portar quatre llibres al gabinet i va rebre quatre visitants, un per torn. Quan es va obrir la porta al final de l’últim torn, el van trobar mort amb un tall al pit.</p><h2>Què hi havia?</h2><p>Els quatre volums eren damunt la taula. Al manuscrit de la traducció li faltava un sol full, el que duia el nom de la persona que l’havia fet.</p><h2>Com funcionaven les visites?</h2><p>El professor seia darrere d’una mampara, de manera que els visitants el sentien però no el veien. Cadascú entrava sol, deixava un volum i sortia abans que entrés el següent. El porter recorda les persones, però no es va fixar en els llibres. El professor anotava els llibres, però no escrivia qui els duia.</p><h2>Què donem per segur?</h2><p>Els quatre torns van ser consecutius i no hi havia cap altra entrada. Qui era a dins en el moment del cop és l’autor o l’autora del crim.</p><span>Investigació oberta</span></div>"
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
            "llest": true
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
            "Els deixebles l’anomenaven el Filòsof perquè podia recitar pàgines senceres en grec i, en canvi, oblidar on havia deixat les sabates. Feia anys que examinava els manuscrits que arribaven a la biblioteca i decidia quins eren autèntics.",
            "Aquell matí li van ensenyar una traducció inèdita. El seu autor havia d’aconseguir, gràcies a aquell text, una plaça de bibliotecari. A la tercera pàgina, Leone va demanar una cadira perquè en reconeixia fins i tot els errors."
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
              "llest": true
            }
          ],
          "text": [
            "Un corredor uneix la biblioteca amb el gabinet de lectura. A l’interior hi ha una mampara, una cadira i una taula on els visitants dipositaven els volums. Des del corredor es poden sentir les veus, encara que no sempre s’entenguin les paraules.",
            "El gabinet, el corredor i els quatre llibres són una ficció. L’Estança de la Signatura i les pintures de Rafael són reals i es conserven als Museus Vaticans."
          ]
        },
        {
          "id": "elements",
          "nom": "Anotacions de l’inspector",
          "tipus": "document",
          "paper": "inspector",
          "portada": "elements",
          "text": "<p class=\"dia\">Roma, 10 de desembre de 1512</p><p>Leone reconeixia els errors de la traducció. Per tant, l’havia llegida abans, en una altra versió.</p><p>A la butxaca li he trobat un esborrany. «Per a qui porta el llibre de la mà estesa, no el del dit que mira al cel. Guarda l’original i no el lliuris a qui el vol comprar.» No hi ha cap nom.</p><p>Tres dels quatre visitants treballen amb eines que tallen. No n’hi ha prou per acusar ningú.</p><p class=\"marge\"><s>El full del nom ha caigut.</s><br>Rectifico. L’han arrencat. Al cosit en queda un tros.</p>"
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
                "1 · Cadira",
                "…",
                "…",
                "…"
              ],
              [
                "2 · Manuscrit",
                "…",
                "…",
                "…"
              ],
              [
                "3 · Llibres",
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
      "avis": "Una coartada situa una persona en un altre lloc a l’hora del crim. En aquest cas tothom reconeix que va entrar al gabinet. El que cal establir és quan hi va entrar cadascú.",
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
            "llest": true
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
              "<span class=\"coartada\">Diu que va entrar i sortir sense cap incident. No recorda en quin torn</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Qui va fer la traducció?",
              "resposta": [
                "Hi vaig treballar un any sencer. És cert que vaig pagar algú perquè em revisés el grec, com fa tothom, però no pensava compartir la plaça per quatre correccions."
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
                "Per tallar les plomes. Si això és sospitós, haureu de detenir tots els escrivents de Roma."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "L’Ètica és un llibre d’Aristòtil. Busqueu quin gest li va donar Rafael a la pintura i compareu-lo amb les notes del professor."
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
            "llest": true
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
              "Leone li devia diners i havia tardat massa a defensar-la"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Diu que va sortir abans que passés res. Ningú no ho confirma</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Per què el professor et devia diners?",
              "resposta": [
                "Em va prometre que cobraria quan es conegués l’autoria. Mentrestant, un altre es presentava amb el meu treball i ell ho sabia."
              ]
            },
            {
              "pregunta": "Què et va donar?",
              "resposta": [
                "Un plec lligat amb fil verd. Em va demanar que no l’obrís fins a la reunió. Vaig estar a punt de llençar-l’hi a la cara."
              ]
            },
            {
              "pregunta": "Per què vas callar?",
              "resposta": [
                "Qui em donaria feina si denunciava un client? Una traductora que parla massa es queda sense encàrrecs."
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
            "llest": true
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
              "Leone volia denunciar-lo per vendre un manuscrit fals"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Diu que, quan va sortir, Leone encara parlava</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Qui volia comprar el text?",
              "resposta": [
                "Un client que paga bé perquè ningú no pregunti d’on surten els llibres. No us en diré el nom."
              ]
            },
            {
              "pregunta": "Vas sentir el professor?",
              "resposta": [
                "Sí. Quan vaig sortir encara es queixava que li havia cobrat dues vegades el mateix volum."
              ]
            },
            {
              "pregunta": "Què amagaves?",
              "resposta": [
                "Li havia venut una còpia recent fent-la passar per un manuscrit antic. Si ho hagués fet públic, hauria hagut de tancar la botiga."
              ]
            },
            {
              "pregunta": "Com podem comprovar el que dius?",
              "resposta": [
                "El professor no apuntava títols, hi feia dibuixos. El del dit que assenyala amunt no era el meu. Si voleu saber de qui és aquell gest, pregunteu a Plató."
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
            "llest": true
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
              "El seu germà aspirava a la mateixa plaça"
            ],
            [
              "Coartada",
              "<span class=\"coartada\">Diu que va deixar el llibre i que va marxar sense parlar amb ningú</span>"
            ]
          ],
          "interrogatori": [
            {
              "pregunta": "Què portaves?",
              "resposta": [
                "Un volum de versos que jo mateixa havia enquadernat. El meu germà també volia la plaça, però això no em converteix en assassina."
              ]
            },
            {
              "pregunta": "Vas veure el professor?",
              "resposta": [
                "No, la mampara el tapava. Vaig saludar i no em va contestar. Vaig pensar que s’havia adormit, com tantes altres vegades."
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
                "Els meus versos no surten al mig de la pintura dels filòsofs. Rafael va posar la poesia en una altra paret de la mateixa sala."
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
            "llest": true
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
              "Com es reconeixen les figures i per què una mateixa sala reuneix temes tan diferents"
            ]
          ],
          "text": [
            "És pintor i arquitecte, i treballa per al papa Juli II. Va pintar l’Estança de la Signatura entre el 1508 i el 1511. Coneix el significat de cada figura, però no va ser al gabinet ni sap qui va fer la traducció."
          ],
          "interrogatori": [
            {
              "pregunta": "Com pots reunir persones que no van coincidir en vida?",
              "resposta": [
                "Una pintura no és una crònica. Hi reuneixo pensadors de segles diferents perquè comparteixen una mateixa recerca. És una al·legoria, una manera de representar una idea amb persones."
              ]
            },
            {
              "pregunta": "Com trobem els dos protagonistes?",
              "resposta": [
                "Deixeu que els arcs us portin la mirada fins al punt de fuga. Hi ha dos homes que caminen junts i que no pensen igual. El desacord és a les mans."
              ]
            },
            {
              "pregunta": "Per què hi ha filosofia i religió a la mateixa sala?",
              "resposta": [
                "La sala guardava els llibres del papa. Cada paret representa una part del saber. La filosofia i la teologia es miren de cara, i entre l’una i l’altra hi ha la poesia i la justícia. Cadascuna té els seus atributs."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/atenes-giulia\">Consulta F1 →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/sala\">Consulta F2 i F3 →</a>",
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
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Plató"
            ],
            [
              "Ens hi envia…",
              "Paolo Rosi <span class=\"cita\">«Si voleu saber de qui és aquell gest, pregunteu a Plató.»</span>"
            ],
            [
              "Volem comprovar…",
              "Quina relació hi ha entre el seu pensament i la manera com el va pintar Rafael"
            ]
          ],
          "text": [
            "Va ser un filòsof atenès del segle IV abans de Crist i va fundar l’Acadèmia. No va conèixer Rafael ni va trepitjar mai el Vaticà. Aquí parla a través de la pintura i dels seus llibres."
          ],
          "interrogatori": [
            {
              "pregunta": "Què és real, per a tu?",
              "resposta": [
                "El que veieu canvia i s’acaba. El que no canvia són les idees, com la justícia o la bellesa. Una cadira es trenca, però la idea de cadira continua existint."
              ]
            },
            {
              "pregunta": "Com ho va explicar Rafael sense paraules?",
              "resposta": [
                "Amb un gest i amb un llibre. El pintor va escriure el títol a la tapa. Relacioneu totes dues coses i després rellegiu les notes del professor."
              ]
            },
            {
              "pregunta": "Això diu qui duia el teu llibre?",
              "resposta": [
                "No. La pintura relaciona un gest amb un títol. Per arribar a una persona us calen, com a mínim, dos documents més."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/atenes-paolo\">Consulta F1 →</a>",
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
            "llest": true
          },
          "dades": [
            [
              "Nom",
              "Aristòtil"
            ],
            [
              "Ens hi envia…",
              "Andrea Neri <span class=\"cita\">«Busqueu quin gest li va donar Rafael a la pintura»</span>"
            ],
            [
              "Volem comprovar…",
              "En què discrepa de Plató i quin dels seus llibres va triar el pintor"
            ]
          ],
          "text": [
            "Va ser deixeble de Plató durant vint anys i després va discrepar del seu mestre. Va escriure sobre els animals, la política, la poesia i la manera de viure bé. Parla a través de la pintura i dels textos."
          ],
          "interrogatori": [
            {
              "pregunta": "En què no estàs d’acord amb el teu mestre?",
              "resposta": [
                "Ell busca la veritat lluny de les coses. Jo crec que cal començar per observar-les. Per això els nostres braços no apunten al mateix lloc."
              ]
            },
            {
              "pregunta": "Portes el text que llegim a F4?",
              "resposta": [
                "Vaig escriure molts llibres. Que dos siguin del mateix autor no vol dir que siguin el mateix llibre. Comproveu-ho a la tapa."
              ]
            },
            {
              "pregunta": "De què tracta l’Ètica?",
              "resposta": [
                "De com hem d’actuar per viure bé. La virtut acostuma a ser un punt mitjà entre dos excessos. El valent no és ni covard ni temerari."
              ]
            }
          ],
          "recerca": [
            "<a class=\"enllac-intern\" href=\"#arxiu/atenes-andrea\">Consulta F1 →</a>",
            "<a class=\"enllac-intern\" href=\"#arxiu/metafisica\">Consulta F4 →</a>",
            "<a class=\"enllac-intern\" href=\"#sospitosos/andrea-neri\">Torna a la declaració d’Andrea →</a>"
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
      "objectiu": "Reconstruir els quatre torns a partir de documents que, per separat, no identifiquen ningú.",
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
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><div class=\"graella caixa\"><table><tr><th scope=\"col\">Títol a la coberta</th><th scope=\"col\">Autor</th><th scope=\"col\">Matèria</th></tr><tr><td>Etica</td><td>Aristòtil</td><td>Filosofia</td></tr><tr><td>Leggi</td><td>Diversos</td><td>Dret</td></tr><tr><td>Rime</td><td>Diversos</td><td>Poesia</td></tr><tr><td>Timeo</td><td>Plató</td><td>Filosofia</td></tr></table></div><p>El catàleg segueix l’ordre alfabètic, no pas l’ordre d’entrada. Els títols són en italià, tal com apareixen a les cobertes.</p></details>"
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
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>El porter no recorda l’ordre complet, però està segur de quatre coses.</p><p>«Paolo va entrar abans que Giulia.»</p><p>«Andrea va entrar abans que Marcella.»</p><p>«Entre la visita de Giulia i la de Marcella només hi va haver una altra persona.»</p><p>«Quan va arribar el torn de Marcella, ja n’havien sortit almenys dos.»</p></details>"
        },
        {
          "id": "p3",
          "codi": "P3",
          "nom": "Les notes del professor",
          "tipus": "document",
          "paper": "registre",
          "imatges": [
            {
              "src": "imatges/p3.webp",
              "fitxer": "p3.webp",
              "proporcio": "3:2",
              "alt": "Full amb quatre dibuixos petits",
              "peu": "P3 · Les notes del professor",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Leone dibuixava un símbol per cada volum que rebia, seguint l’ordre d’entrada.</p><div class=\"graella caixa\"><table><tr><th scope=\"col\">Torn</th><th scope=\"col\">Dibuix</th></tr><tr><td>Primer</td><td>Una balança</td></tr><tr><td>Segon</td><td>Una mà estesa cap endavant</td></tr><tr><td>Tercer</td><td>Un dit que assenyala amunt</td></tr><tr><td>Quart</td><td>Una lira</td></tr></table></div><p>Al peu del full hi diu «Tots quatre són a la sala de Rafael».</p></details>"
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
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Declaració de l’ajudant del corredor.</p><p>«Vaig sentir el professor dir “No signaràs amb el teu nom el que no has traduït”. Tot seguit va cridar. Vaig pensar que s’enfadava, com sempre, i no hi vaig entrar.»</p><p>«Una estona abans m’havia creuat amb el visitant d’aquell torn. Anava encaputxat i no en vaig veure la cara. A la coberta del llibre que duia hi vaig llegir <b>TIMEO</b>.»</p><p>El crit coincideix amb l’agressió.</p></details>"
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
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>El plec conté una traducció amb correccions al marge, datada sis mesos abans que es convoqués la plaça. La lletra és la de Giulia.</p><p>Al final d’un paràgraf hi ha una línia copiada dues vegades per error.</p><p>L’exemplar que es va presentar a la biblioteca repeteix la mateixa línia i incorpora, ja passades a net, totes les correccions del marge.</p></details>"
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
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>«Pagaré el doble per l’original amb fil verd. Si desapareix, ningú no podrà discutir qui mereix la plaça.»</p><p>La carta va aparèixer entre les pàgines d’un llibre de la botiga de Paolo. La signatura és una sola inicial mig esborrada, que sembla una A.</p></details>"
        },
        {
          "id": "p7",
          "codi": "P7",
          "nom": "La bossa de Marcella",
          "tipus": "document",
          "paper": "quadern",
          "imatges": [
            {
              "src": "imatges/p7.webp",
              "fitxer": "p7.webp",
              "proporcio": "3:2",
              "alt": "Full plegat i ganivet d’enquadernar",
              "peu": "P7 · La bossa de Marcella",
              "llest": true
            }
          ],
          "text": "<details class=\"transcripcio-prova\" open><summary>Text de la prova</summary><p>Els guàrdies hi van trobar un full plegat i un ganivet de tallar pell amb taques fosques. Marcella assegura que són de cola i de tint. No s’ha pogut comprovar.</p><p>El full és una llista de pells, fils i cola. És més petit que els fulls del manuscrit.</p><p>El full amb el nom de la persona que va traduir el text no ha aparegut.</p></details>"
        }
      ],
      "fitxa": [
        "La investigació",
        [
          [
            "Els quatre torns",
            "Consulta <a class=\"enllac-intern\" href=\"#proves/p1\">P1</a>, <a class=\"enllac-intern\" href=\"#proves/p2\">P2</a>, <a class=\"enllac-intern\" href=\"#proves/p3\">P3</a> i les pintures del <a class=\"enllac-intern\" href=\"#arxiu\">pas 5</a>. Construeix una taula que relacioni torn, persona, dibuix i llibre. Explica en quin ordre has fet les deduccions i per què no hi ha cap altra combinació possible.",
            "La meva taula i el meu raonament → …"
          ],
          [
            "El moment del crit",
            "Relaciona <a class=\"enllac-intern\" href=\"#proves/p4\">P4</a> amb la teva taula. Qui era al gabinet? Quantes proves et calen per passar del títol del llibre al nom d’una persona?",
            "El meu raonament → …"
          ],
          [
            "Els papers i les falses aparences",
            "Examina <a class=\"enllac-intern\" href=\"#proves/p5\">P5</a>, <a class=\"enllac-intern\" href=\"#proves/p6\">P6</a>, <a class=\"enllac-intern\" href=\"#proves/p7\">P7</a> i l’esborrany de les <a class=\"enllac-intern\" href=\"#escena/elements\">anotacions de l’inspector</a>. Hi ha indicis contra més d’una persona. Quins són sòlids i quins no?",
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
            ],
            "De qui era la traducció i a qui anava adreçat l’esborrany? …"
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
      "objectiu": "Contrastar les versions amb les pintures de Rafael i un text d’Aristòtil.",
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
              "llest": true
            },
            {
              "src": "imatges/f1-atenes-centre.webp",
              "fitxer": "f1-atenes-centre.webp",
              "proporcio": "1:1",
              "alt": "Les dues figures centrals de L’escola d’Atenes",
              "peu": "L’escola d’Atenes · Les dues figures centrals",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Andrea?</h2><p>«L’Ètica, em sembla.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/aristotil\">Aristòtil →</a></p><h2>Què hi pots mirar?</h2><p>Analitza la parella central. Com relaciona el pintor el gest, el llibre i el pensament de cada filòsof?</p><p>Quins elements de l’arquitectura dirigeixen la mirada cap a ells?</p><p>La versió d’Andrea és compatible amb les notes del professor?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.museivaticani.va/content/museivaticani/it/collezioni/musei/stanze-di-raffaello/stanza-della-segnatura/scuola-di-atene.html\" target=\"_blank\" rel=\"noopener noreferrer\">Museus Vaticans | L’escola d’Atenes ↗</a><details><summary>Necessites ajuda?</summary><p>La fitxa del museu és en italià. <b>Dito</b> vol dir dit i <b>palmo</b> vol dir palmell.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/andrea-neri\">Torna a la declaració d’Andrea →</a></p></div>"
        },
        {
          "id": "metafisica",
          "nom": "Andrea Neri · F4 Aristòtil. Metafísica, I, 1",
          "tipus": "document",
          "paper": "antic",
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Andrea?</h2><p>«L’Ètica és un llibre d’Aristòtil.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/aristotil\">Aristòtil →</a></p><h2>Què hi pots mirar?</h2><p><em lang=\"en\">«ALL men by nature desire to know.»</em><br>«Tots els éssers humans desitgen saber per naturalesa.»</p><p>Llegeix el començament del text. Quin sentit posa Aristòtil per davant dels altres i per què?</p><p>Relaciona aquesta idea amb el gest que li va donar Rafael. És aquest el llibre que porta a la pintura?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://classics.mit.edu/Aristotle/metaphysics.1.i.html\" target=\"_blank\" rel=\"noopener noreferrer\">Aristòtil | Metafísica, I, 1 (en anglès) ↗</a><details><summary>Necessites ajuda?</summary><p>És un text antic traduït a l’anglès modern per W. D. Ross. <b>Senses</b> vol dir sentits i <b>sight</b> vol dir vista.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/andrea-neri\">Torna a la declaració d’Andrea →</a></p></div>"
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
              "llest": true
            },
            {
              "src": "imatges/f1-atenes-centre.webp",
              "fitxer": "f1-atenes-centre.webp",
              "proporcio": "1:1",
              "alt": "Les dues figures centrals de L’escola d’Atenes",
              "peu": "L’escola d’Atenes · Les dues figures centrals",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Giulia?</h2><p>«Deia que el meu llibre era el de la mà estesa.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/rafael\">Rafael Sanzio →</a></p><h2>Què hi pots mirar?</h2><p>Identifica la figura a què es refereix Giulia. Quin títol llegeixes a la tapa?</p><p>Torna a l’esborrany de les <a class=\"enllac-intern\" href=\"#escena/elements\">anotacions de l’inspector</a>. Què hi diu Leone sense escriure cap nom?</p><p>Què pot demostrar una pintura sobre l’autoria d’una traducció?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.museivaticani.va/content/museivaticani/it/collezioni/musei/stanze-di-raffaello/stanza-della-segnatura/scuola-di-atene.html\" target=\"_blank\" rel=\"noopener noreferrer\">Museus Vaticans | L’escola d’Atenes ↗</a><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/giulia-conti\">Torna a la declaració de Giulia →</a></p></div>"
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
              "llest": true
            },
            {
              "src": "imatges/f1-atenes-centre.webp",
              "fitxer": "f1-atenes-centre.webp",
              "proporcio": "1:1",
              "alt": "Les dues figures centrals de L’escola d’Atenes",
              "peu": "L’escola d’Atenes · Les dues figures centrals",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Paolo?</h2><p>«El del dit que assenyala amunt no era el meu.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/plato\">Plató →</a></p><h2>Què hi pots mirar?</h2><p>Comprova si la frase de Paolo és compatible amb els documents del pas 4.</p><p>Tria un altre pensador de la pintura que es reconegui per una acció o per un objecte. Quina idea representa?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.museivaticani.va/content/museivaticani/it/collezioni/musei/stanze-di-raffaello/stanza-della-segnatura/scuola-di-atene.html\" target=\"_blank\" rel=\"noopener noreferrer\">Museus Vaticans | L’escola d’Atenes ↗</a><details><summary>Necessites ajuda?</summary><p>A la fitxa, <b>Euclide</b> és Euclides, <b>Diogene</b> és Diògenes i <b>Pitagora</b> és Pitàgores.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/paolo-rosi\">Torna a la declaració de Paolo →</a></p></div>"
        },
        {
          "id": "sala",
          "nom": "Marcella Vico · F2 i F3 Les altres parets de la sala",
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
              "llest": true
            },
            {
              "src": "imatges/f2-disputa-centre.webp",
              "fitxer": "f2-disputa-centre.webp",
              "proporcio": "1:1",
              "alt": "Centre de la Disputa del Sagrament",
              "peu": "Disputa del Sagrament · Detall del centre",
              "llest": true
            }
          ],
          "text": "<div class=\"acta entrada-arxiu\"><h2>Què va dir Marcella?</h2><p>«Els meus versos no surten al mig de la pintura dels filòsofs.»</p><h2>A qui ho hem preguntat?</h2><p><a class=\"enllac-intern\" href=\"#testimonis/rafael\">Rafael Sanzio →</a></p><h2>Què hi pots mirar?</h2><p>Investiga quines quatre parts del saber representa la sala i en quina paret és cadascuna. Quins objectes les identifiquen?</p><p>Compara la composició de la Disputa del Sagrament amb la de L’escola d’Atenes. Què ocupa el centre de cadascuna?</p><p>Per què un papa voldria veure juntes la raó i la fe a la seva biblioteca?</p><h2>Fonts per consultar</h2><a class=\"font-externa\" href=\"https://www.museivaticani.va/content/museivaticani/it/collezioni/musei/stanze-di-raffaello/stanza-della-segnatura/disputa-del-ss--sacramento.html\" target=\"_blank\" rel=\"noopener noreferrer\">Museus Vaticans | Disputa del Sagrament ↗</a><a class=\"font-externa\" href=\"https://www.museivaticani.va/content/museivaticani/it/collezioni/musei/stanze-di-raffaello/stanza-della-segnatura/stanza-della-segnatura.html\" target=\"_blank\" rel=\"noopener noreferrer\">Museus Vaticans | L’Estança de la Signatura ↗</a><details><summary>Necessites ajuda?</summary><p>La <b>Disputa</b> és un debat, no una baralla. El Santíssim Sagrament és el pa consagrat de la missa.</p></details><p class=\"tornar\"><a class=\"enllac-intern\" href=\"#sospitosos/marcella-vico\">Torna a la declaració de Marcella →</a></p></div>"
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
          ],
          [
            "Interpreto la sala",
            "Relaciona l’Estança de la Signatura amb una idea del Renaixement que hagis treballat a classe. Fes servir dues pintures i una frase d’Aristòtil.",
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
            "<strong>Situeu la ciutat.</strong> Mostreu Roma en un mapa. Expliqueu com Juli II feia servir l’art per reforçar el seu poder.",
            "<strong>Ensenyeu el lloc.</strong> Mostreu l’Estança de la Signatura. Expliqueu-ne la funció i el programa. Distingiu el que és real del que inventa el joc.",
            "<strong>Presenteu tres figures reals.</strong> Rafael, Plató i Aristòtil. Expliqueu què separa els dos filòsofs i per què interessaven al segle XVI.",
            "<strong>Obra A · L’escola d’Atenes.</strong> Parla un membre de la parella. Relaciona els gestos i els llibres amb el pensament de cada filòsof. Comenta la perspectiva.",
            "<strong>Obra B · Disputa del Sagrament.</strong> Parla l’altre membre. Compara’n la composició i el sentit amb l’obra A.",
            "<strong>Font escrita · Metafísica.</strong> Comenteu la frase d’Aristòtil i relacioneu-la amb la pintura. Què no demostra?",
            "<strong>Comproveu una coartada.</strong> Contrasteu una declaració amb una pintura i un document. Separeu el que confirmeu del que deduïu.",
            "<strong>Defenseu l’acusació.</strong> Mostreu com heu reconstruït els quatre torns. Expliqueu els indicis que apuntaven a una altra persona i per què no són concloents. Relacioneu mòbil, oportunitat i dues proves numerades. Descarteu una alternativa. Digueu en una frase quina prova us ha fet canviar o mantenir la primera hipòtesi.",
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
        "Obriu el guió del judici i feu un sol Canva de 10 diapositives per parella. Incloeu les tres figures reals, les dues obres amb detalls marcats i la frase de la Metafísica. Cadascú explica una obra. Assageu 4 minuts i lliureu el Canva a Classroom."
      ]
    }
  ],
  "credits": [
    "Portades, escenes i retrats recreats amb IA. Els marcadors són moderns. Les proves P1–P7 són fictícies.",
    "<a href=\"https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg\">L’escola d’Atenes, de Rafael</a> · commons.wikimedia.org · Reproducció o detall.",
    "<a href=\"https://commons.wikimedia.org/wiki/File:Disputa_del_Sacramento_%28Rafael%29.jpg\">Disputa del Sagrament, de Rafael</a> · commons.wikimedia.org · Reproducció o detall."
  ]
}

// Activa les imatges que ja s'han desat
CAS.carpetes.forEach(c => c.documents.forEach(d => [...(d.imatges || []), ...(d.retrat ? [d.retrat] : [])].forEach(m => { if (IMATGES_LLESTES.includes(m.fitxer)) m.llest = true })))

