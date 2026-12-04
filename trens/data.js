// Catalunya sobre rails: the trains of the drawing (sprites: boxes in it, x y w h; a second box is another livery)
// and the ones to come, with data checked against the sources listed in each. Fields that could not be checked are
// null and named in "unverified".
window.TRENS = {
 "sheet": {
  "src": "../galeria/img/dibuixos/catalunyasobrerails.webp",
  "w": 1800,
  "h": 1211
 },
 "trains": [
  {
   "key": "s100",
   "label": "S100",
   "name": "Renfe sèrie 100",
   "nick": null,
   "status": "present",
   "operators": [
    "Renfe"
   ],
   "services": [
    "AVE"
   ],
   "lines": [
    "Barcelona–Lió",
    "Madrid–Barcelona–Marsella"
   ],
   "type": "alta-velocitat",
   "makers": [
    "Alstom (GEC-Alsthom)",
    "CAF"
   ],
   "built": "1991–1995",
   "since": 1992,
   "until": null,
   "fleet": 24,
   "fleetNote": "24 trens en total: 18 construïts com a S100 i 6 de l'antiga sèrie 101 reconvertits (2009–2011); segons la Viquipèdia en circulen 22 (2 baixes).",
   "speed": 300,
   "length": 200.15,
   "cars": 10,
   "formation": "2 caps tractors + 8 remolcs articulats (derivat del TGV Atlantique)",
   "doors": null,
   "deck": 1,
   "seats": 329,
   "capacity": null,
   "gauge": "1.435 mm",
   "power": 8800,
   "voltage": "25 kV CA / 3 kV CC (unitats adaptades a França també 1,5 kV CC)",
   "note": "El primer AVE d'Espanya (1992), derivat del TGV francès. Avui Renfe l'usa als trens internacionals que surten de Barcelona cap a Lió i Marsella (des del juliol del 2023), amb unitats adaptades per circular per França.",
   "sources": [
    "https://es.wikipedia.org/wiki/Serie_100_de_Renfe",
    "https://ca.wikipedia.org/wiki/S%C3%A8rie_100_de_Renfe",
    "https://en.wikipedia.org/wiki/Renfe_Class_100",
    "https://www.seat61.com/trains-and-routes/ave-s100.htm",
    "https://www.railwaygazette.com/passenger/renfe-pivots-to-french-regional-passenger-markets-amid-avril-authorisation-delays/70735.article"
   ],
   "unverified": [
    "seats",
    "doors"
   ],
   "sprites": [
    [
     171,
     153,
     77,
     113
    ]
   ]
  },
  {
   "key": "s102",
   "label": "S102",
   "name": "Renfe sèrie 102 (Talgo 350)",
   "nick": "Pato",
   "status": "present",
   "operators": [
    "Renfe"
   ],
   "services": [
    "AVE"
   ],
   "lines": [],
   "type": "alta-velocitat",
   "makers": [
    "Talgo",
    "Bombardier"
   ],
   "built": "2003–2006",
   "since": 2005,
   "until": null,
   "fleet": 16,
   "fleetNote": "16 trens construïts; la comanda es va ampliar amb 30 més, que són la sèrie 112.",
   "speed": 330,
   "length": 200,
   "cars": 14,
   "formation": "2 caps tractors Bombardier + 12 cotxes Talgo 350 (M-12R-M)",
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": null,
   "gauge": "1.435 mm",
   "power": 8000,
   "voltage": "25 kV CA",
   "note": "L'«ànec» pel morro aerodinàmic dels caps tractors; va entrar en servei el 26 de febrer de 2005 a la línia Madrid–Saragossa–Lleida i és homologat a 330 km/h, tot i que circula a 300. No s'ha pogut confirmar quins serveis fa avui a Catalunya.",
   "sources": [
    "https://es.wikipedia.org/wiki/Serie_102_de_Renfe",
    "https://ca.wikipedia.org/wiki/S%C3%A8rie_102_de_Renfe",
    "https://en.wikipedia.org/wiki/Talgo_350",
    "https://www.seat61.com/trains-and-routes/ave.htm"
   ],
   "unverified": [
    "lines",
    "seats",
    "doors",
    "built"
   ],
   "sprites": [
    [
     324,
     153,
     77,
     113
    ]
   ]
  },
  {
   "key": "s112",
   "label": "S112",
   "name": "Renfe sèrie 112 (Talgo 350)",
   "nick": "Pato",
   "status": "present",
   "operators": [
    "Renfe"
   ],
   "services": [
    "AVE",
    "Avlo"
   ],
   "lines": [],
   "type": "alta-velocitat",
   "makers": [
    "Talgo",
    "Bombardier"
   ],
   "built": "2008–2010",
   "since": 2010,
   "until": null,
   "fleet": 30,
   "fleetNote": "30 trens construïts; 5 adaptats a Avlo (438 places, classe única, lliurea lila).",
   "speed": 330,
   "length": 200.244,
   "cars": 14,
   "formation": "2 caps tractors Bombardier + 12 cotxes Talgo 350 (M-12R-M)",
   "doors": null,
   "deck": 1,
   "seats": 365,
   "capacity": null,
   "gauge": "1.435 mm",
   "power": 8000,
   "voltage": "25 kV CA",
   "note": "Germà de l'S102 amb més places (365 en AVE blanc, 438 en Avlo lila). Les unitats liles van inaugurar l'Avlo de baix cost el 23 de juny de 2021 a la línia Madrid–Barcelona–Figueres, fins que l'S106 les va substituir el maig del 2024.",
   "sources": [
    "https://es.wikipedia.org/wiki/Serie_112_de_Renfe",
    "https://ca.wikipedia.org/wiki/S%C3%A8rie_112_de_Renfe",
    "https://es.wikipedia.org/wiki/Avlo",
    "https://en.wikipedia.org/wiki/Avlo",
    "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/Documents/290915%20Nuevos%20trenes%20de%20alta%20velocidad.pdf",
    "https://forbes.es/economia/464826/renfe-estrena-un-nuevo-avlo-con-un-17-mas-de-plazas-entre-cataluna-y-madrid-2/"
   ],
   "unverified": [
    "lines",
    "doors"
   ],
   "sprites": [
    [
     476,
     153,
     79,
     113
    ]
   ]
  },
  {
   "key": "s103",
   "label": "S103",
   "name": "Renfe sèrie 103 (Siemens Velaro E)",
   "nick": null,
   "status": "present",
   "operators": [
    "Renfe"
   ],
   "services": [
    "AVE"
   ],
   "lines": [
    "Madrid–Barcelona",
    "Madrid–Barcelona–Girona–Figueres",
    "Barcelona–Sevilla",
    "Barcelona–Màlaga"
   ],
   "type": "alta-velocitat",
   "makers": [
    "Siemens"
   ],
   "built": null,
   "since": 2007,
   "until": null,
   "fleet": 26,
   "fleetNote": "26 trens encarregats en dues comandes (16 + 10), tots lliurats.",
   "speed": 350,
   "length": 200.32,
   "cars": 8,
   "formation": "8 cotxes en dues meitats de 4, tracció distribuïda (4 cotxes motors + 4 remolcs)",
   "doors": null,
   "deck": 1,
   "seats": 404,
   "capacity": null,
   "gauge": "1.435 mm",
   "power": 8800,
   "voltage": "25 kV CA",
   "note": "És el tren principal de l'AVE Madrid–Barcelona des del febrer del 2008 i el que fa els AVE Barcelona–Andalusia; homologat a 350 km/h (rècord de 403,7 km/h), circula a 300. Des del setembre del 2025 també cobreix els serveis que feia l'Avlo entre Madrid i Barcelona.",
   "sources": [
    "https://es.wikipedia.org/wiki/Serie_103_de_Renfe",
    "https://en.wikipedia.org/wiki/Renfe_Class_103",
    "https://www.seat61.com/trains-and-routes/ave.htm",
    "https://www.xataka.com/movilidad/pleno-verano-renfe-ha-tomado-decision-radical-retirar-talgo-discordia-linea-madrid-barcelona"
   ],
   "unverified": [
    "built",
    "doors"
   ],
   "sprites": [
    [
     630,
     153,
     77,
     113
    ]
   ]
  },
  {
   "key": "s106",
   "label": "S106",
   "name": "Renfe sèrie 106 (Talgo Avril)",
   "nick": "Avril",
   "status": "present",
   "operators": [
    "Renfe"
   ],
   "services": [
    "AVE",
    "Avlo"
   ],
   "lines": [],
   "type": "alta-velocitat",
   "makers": [
    "Talgo"
   ],
   "built": "2016–2024",
   "since": 2024,
   "until": null,
   "fleet": 30,
   "fleetNote": "30 trens: 20 per a AVE (blancs) i 10 per a Avlo (liles); 15 d'ample fix i 15 d'ample variable. L'acord Renfe–Talgo del juliol del 2026 preveu passar-los tots a ample variable.",
   "speed": 330,
   "length": 201.8,
   "cars": 14,
   "formation": "2 caps tractors + 12 cotxes curts de 13 m",
   "doors": null,
   "deck": 1,
   "seats": 507,
   "capacity": null,
   "gauge": "1.435 mm (15 unitats) / variable 1.435/1.668 mm (15 unitats)",
   "power": 8800,
   "voltage": "25 kV CA / 3 kV CC / 1,5 kV CC",
   "note": "El tren de caixa més ampla d'Europa (3,2 m): 507 places en versió AVE (lliurea blanca) i 581 en versió Avlo (lliurea lila). Va fer l'Avlo Madrid–Barcelona–Figueres del 21 de maig de 2024 fins al 8 de setembre de 2025, quan Renfe el va retirar del corredor per esquerdes als bogis i va suprimir l'Avlo a Catalunya.",
   "sources": [
    "https://es.wikipedia.org/wiki/Serie_106_de_Renfe",
    "https://en.wikipedia.org/wiki/Talgo_AVRIL",
    "https://forbes.es/economia/464826/renfe-estrena-un-nuevo-avlo-con-un-17-mas-de-plazas-entre-cataluna-y-madrid-2/",
    "https://www.cronista.com/espana/actualidad-es/confirmado-por-renfe-se-despiden-los-trenes-avlo-de-la-linea-madrid-barcelona-y-mantiene-el-servicio-solo-con-ave",
    "https://www.diariomotor.com/energia-sostenibilidad/renfe-retira-mitad-talgo-avril-de-ancho-fijo/",
    "https://www.railwaygazette.com/passenger/renfe-pivots-to-french-regional-passenger-markets-amid-avril-authorisation-delays/70735.article"
   ],
   "unverified": [
    "doors",
    "lines"
   ],
   "sprites": [
    [
     783,
     153,
     77,
     113
    ],
    [
     939,
     153,
     80,
     113
    ]
   ]
  },
  {
   "key": "s108",
   "label": "S108",
   "name": "Ouigo sèrie 108 (Alstom Euroduplex / TGV 2N2)",
   "nick": null,
   "status": "present",
   "operators": [
    "Ouigo España"
   ],
   "services": [
    "Ouigo"
   ],
   "lines": [
    "Madrid–Saragossa–Camp de Tarragona–Barcelona"
   ],
   "type": "alta-velocitat",
   "makers": [
    "Alstom"
   ],
   "built": null,
   "since": 2021,
   "until": null,
   "fleet": 16,
   "fleetNote": "Ouigo declara 16 trens de 509 places; els primers 14 els va adaptar Alstom a partir de TGV Euroduplex francesos (2020–2021).",
   "speed": 320,
   "length": 200.19,
   "cars": 10,
   "formation": "2 caps tractors + 8 remolcs de dos pisos",
   "doors": null,
   "deck": 2,
   "seats": 509,
   "capacity": null,
   "gauge": "1.435 mm",
   "power": 9280,
   "voltage": "25 kV CA / 1,5 kV CC",
   "note": "El tren de dos pisos de baix cost d'Ouigo (filial de la SNCF), que Ouigo designa com a sèrie 108; és un TGV Euroduplex adaptat a la xarxa espanyola amb ERTMS. Va estrenar la liberalització de l'alta velocitat el 10 de maig de 2021 a la línia Madrid–Barcelona, on fa uns 5 trens diaris per sentit.",
   "sources": [
    "https://es.wikipedia.org/wiki/Ouigo_Espa%C3%B1a",
    "https://en.wikipedia.org/wiki/TGV_2N2",
    "https://www.alstom.com/es/press-releases-news/2021/5/puesta-en-servicio-de-trenes-euroduplex-adaptados-la-red-espanola-por",
    "https://www.ouigo.com/es/acerca-de-ouigo",
    "https://www.vozpopuli.com/economia/transporte/ouigo-amplia-capital-para-comprar-nuevos-trenes-a-las-puertas-de-la-apertura-de-mas-rutas.html"
   ],
   "unverified": [
    "built",
    "doors",
    "voltage",
    "fleet"
   ],
   "sprites": [
    [
     1088,
     153,
     87,
     113
    ]
   ]
  },
  {
   "key": "s109",
   "label": "S109",
   "name": "Iryo sèrie 109 (Frecciarossa 1000 / ETR 1000)",
   "nick": "Frecciarossa",
   "status": "present",
   "operators": [
    "Iryo"
   ],
   "services": [
    "Iryo"
   ],
   "lines": [
    "Madrid–Saragossa–Camp de Tarragona–Barcelona",
    "Barcelona–Madrid–Sevilla",
    "Barcelona–Màlaga"
   ],
   "type": "alta-velocitat",
   "makers": [
    "Hitachi Rail",
    "Bombardier (avui Alstom)"
   ],
   "built": null,
   "since": 2022,
   "until": null,
   "fleet": 20,
   "fleetNote": "20 trens en servei des del 2022 (el contracte del 2020 en preveia 23); Iryo esperava rebre'n més de Trenitalia entre juny i setembre del 2026, sense confirmació.",
   "speed": 360,
   "length": 202,
   "cars": 8,
   "formation": "8 cotxes amb tracció distribuïda (4 motors + 4 remolcs, 16 motors)",
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": null,
   "gauge": "1.435 mm",
   "power": 9800,
   "voltage": "25 kV CA / 3 kV CC / 1,5 kV CC",
   "note": "El tren vermell d'Iryo (participada per Trenitalia), el mateix model que el Frecciarossa italià; dissenyat per a 360 km/h comercials, a Espanya circula com a màxim a 300. Fa el Madrid–Barcelona des del novembre del 2022 i trens directes de Barcelona a Andalusia.",
   "sources": [
    "https://en.wikipedia.org/wiki/Frecciarossa_1000",
    "https://es.wikipedia.org/wiki/Iryo",
    "https://ledicoferroviaire.mediarail.be/iryo-en/",
    "https://www.merca2.es/2025/12/21/iryo-millones-inversion-2026-2336694/"
   ],
   "unverified": [
    "seats",
    "built",
    "doors"
   ],
   "sprites": [
    [
     1246,
     153,
     78,
     113
    ]
   ]
  },
  {
   "key": "s120-121",
   "label": "S120|121",
   "name": "Renfe sèries 120 i 121 (CAF ample variable)",
   "nick": null,
   "status": "present",
   "operators": [
    "Renfe"
   ],
   "services": [
    "Alvia",
    "Avant",
    "Intercity"
   ],
   "lines": [
    "Alvia Barcelona–Bilbao (S120)",
    "Alvia Barcelona–Sant Sebastià (S120)",
    "Avant Barcelona–Camp de Tarragona–Lleida (S121)",
    "Intercity Barcelona–Pamplona (S121)",
    "Intercity Barcelona–València (S121)"
   ],
   "type": "llarga-distancia",
   "makers": [
    "CAF",
    "Alstom"
   ],
   "built": "2004–2010",
   "since": 2006,
   "until": null,
   "fleet": 56,
   "fleetNote": "Construïts: 27 S120 (12 de la subsèrie 120.0 i 15 de la 120.05) i 29 S121.",
   "speed": 250,
   "length": 106.96,
   "cars": 4,
   "formation": "4 cotxes, tots motors (Mc-M-M-Mc)",
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": null,
   "gauge": "variable 1.435/1.668 mm",
   "power": 4000,
   "voltage": "25 kV CA / 3 kV CC",
   "note": "Trens d'ample variable que canvien d'ample sense aturar-se i passen de la línia d'alta velocitat a la via convencional (250 km/h en AV, 220 en ample ibèric). L'S120 és d'Alvia, amb dues classes i cafeteria (237 places), i l'S121 és la versió regional de classe única i sense cafeteria (282 places), que fa l'Avant Barcelona–Lleida des del 2019. Renfe preveu portar 14 S121 de segona mà des de Galícia a l'R16 (Barcelona–Tortosa).",
   "sources": [
    "https://es.wikipedia.org/wiki/Serie_120_de_Renfe",
    "https://es.wikipedia.org/wiki/Serie_121_de_Renfe",
    "https://en.wikipedia.org/wiki/Alvia",
    "https://www.diaridetarragona.com/tarragona/Quejas-por-los-nuevos-trenes-Avant-que-vibran-tres-veces-mas-20191120-0015.html",
    "https://vialibre-ffe.com/vldigital/Anuario2025/files/basic-html/page162.html",
    "https://www.apdnoticies.com/en/tarragona/renfe-s-fleet-renewal-barely-adds-5-trains-to-tarragona-after-removing-old-material_12329_102.html"
   ],
   "unverified": [
    "since",
    "doors",
    "lines"
   ],
   "sprites": [
    [
     1399,
     153,
     78,
     113
    ]
   ]
  },
  {
   "key": "s130",
   "label": "S130",
   "name": "Renfe sèrie 130 (Talgo 250)",
   "nick": "Patito",
   "status": "present",
   "operators": [
    "Renfe"
   ],
   "services": [
    "Alvia",
    "Euromed"
   ],
   "lines": [
    "Euromed (Figueres–)Barcelona–València–Alacant",
    "Alvia Barcelona–Vigo / A Corunya",
    "Alvia Barcelona–Salamanca",
    "Barcelona–Gijón"
   ],
   "type": "llarga-distancia",
   "makers": [
    "Talgo",
    "Bombardier"
   ],
   "built": null,
   "since": 2007,
   "until": null,
   "fleet": 30,
   "fleetNote": "45 trens construïts; els 15 que es van convertir en bimodals (unitats 11–25) són ara la sèrie 730, de manera que en queden 30 com a S130.",
   "speed": 250,
   "length": 180,
   "cars": 13,
   "formation": "2 caps tractors Talgo-Bombardier + 11 cotxes Talgo de la sèrie 7 (M-11R-M)",
   "doors": null,
   "deck": 1,
   "seats": 299,
   "capacity": null,
   "gauge": "variable 1.435/1.668 mm",
   "power": 4800,
   "voltage": "25 kV CA / 3 kV CC",
   "note": "L'«aneguet», d'ample variable: 250 km/h per alta velocitat i 220 per via ibèrica (4.800 kW a 25 kV, 4.000 a 3 kV). Des del gener del 2020 fa els Euromed del corredor mediterrani des de Barcelona i també els Alvia de Barcelona cap a Galícia.",
   "sources": [
    "https://es.wikipedia.org/wiki/Serie_130_de_Renfe",
    "https://en.wikipedia.org/wiki/Euromed_(train)",
    "https://en.wikipedia.org/wiki/Alvia"
   ],
   "unverified": [
    "built",
    "doors",
    "lines"
   ],
   "sprites": [
    [
     1552,
     153,
     77,
     113
    ]
   ]
  },
  {
   "key": "velaro-novo",
   "label": "Velaro Novo",
   "name": "Siemens Velaro Novo per a Renfe",
   "nick": null,
   "status": "future",
   "operators": [
    "Renfe"
   ],
   "services": [
    "AVE"
   ],
   "lines": [],
   "type": "alta-velocitat",
   "makers": [
    "Siemens Mobility"
   ],
   "built": null,
   "since": null,
   "until": null,
   "fleet": 30,
   "fleetNote": "30 trens en ferm i opció a 10 més, adjudicats l'octubre del 2026 per 1.218 M€; les 5 primeres unitats en 40 mesos i totes en 62 mesos (cap al 2030–2031).",
   "speed": 350,
   "length": null,
   "cars": 7,
   "formation": "7 cotxes d'un sol pis",
   "doors": null,
   "deck": 1,
   "seats": 520,
   "capacity": null,
   "gauge": null,
   "power": null,
   "voltage": null,
   "note": "El nou AVE de Renfe, evolució del Velaro (S103): 520 places (404 Turista i 116 Preferent) i 350 km/h de disseny. Renfe encara no ha dit a quins corredors anirà, de manera que no està confirmat que circuli per Catalunya.",
   "sources": [
    "https://www.que.es/2026/10/31/trenes-ave-velaro-novo-renfe/",
    "https://www.hosteltur.com/179522_siemens-fabricara-30-nuevos-trenes-de-alta-velocidad-para-renovar-la-flota-de-renfe.html"
   ],
   "unverified": [
    "length",
    "power",
    "voltage",
    "gauge",
    "lines",
    "doors"
   ],
   "sprites": []
  },
  {
   "key": "470",
   "label": "470",
   "name": "Renfe sèrie 470",
   "nick": null,
   "status": "present",
   "operators": [
    "Renfe"
   ],
   "services": [
    "Rodalies de Catalunya (Regionals)"
   ],
   "lines": [],
   "type": "regional",
   "makers": [
    "CAF",
    "MACOSA",
    "MTM",
    "WESA",
    "GEE"
   ],
   "built": "1974–1985 (com a sèrie 440; reformades a partir de 1993)",
   "since": 1993,
   "until": null,
   "fleet": 14,
   "fleetNote": "14 unitats als serveis regionals de Catalunya segons la taula de flota de Rodalies (gener 2025); APD (maig 2026) en compta 16 a retirar. A tot Espanya en quedaven unes 50 el 2024.",
   "speed": 140,
   "length": 80.164,
   "cars": 3,
   "formation": "M-R-Rc",
   "doors": 2,
   "deck": 1,
   "seats": 234,
   "capacity": 600,
   "gauge": "1.668 mm",
   "power": 1160,
   "voltage": "3 kV CC",
   "note": "Són antigues 440 dels anys setanta reformades, el tren més vell de la flota regional catalana. Està previst retirar-les quan arribin els nous CAF sèrie 480 (a partir del 2027).",
   "sources": [
    "https://es.wikipedia.org/wiki/Serie_440_de_Renfe",
    "https://ca.wikipedia.org/wiki/Rodalies_de_Catalunya",
    "https://www.apdnoticies.com/en/tarragona/renfe-s-fleet-renewal-barely-adds-5-trains-to-tarragona-after-removing-old-material_12329_102.html",
    "https://www.railvolution.net/news/financing-of-renfe-s-new-emus-for-rodalies-and-media-distancia-services-in-catalunya",
    "https://govern.cat/govern/docs/2015/11/12/07/21/de916766-e29c-4ddc-8e0e-cd085382604c.pdf"
   ],
   "unverified": [
    "lines",
    "since"
   ],
   "sprites": [
    [
     251,
     342,
     78,
     113
    ]
   ]
  },
  {
   "key": "448",
   "label": "448",
   "name": "Renfe sèrie 448",
   "nick": null,
   "status": "present",
   "operators": [
    "Renfe"
   ],
   "services": [
    "Rodalies de Catalunya (Regionals)"
   ],
   "lines": [
    "R13",
    "R14",
    "R15",
    "R16",
    "R17",
    "RT1",
    "RT2"
   ],
   "type": "regional",
   "makers": [
    "CAF",
    "MACOSA",
    "Ateinsa",
    "MTM"
   ],
   "built": "1987–1989",
   "since": 1987,
   "until": null,
   "fleet": 18,
   "fleetNote": "18 unitats als serveis regionals de Catalunya (taula de flota de Rodalies, gener 2025); APD (maig 2026) en compta 17 pendents de retirada. Se'n van construir 31 en total (inicialment 444.500, renumerades 448 el 1992).",
   "speed": 160,
   "length": 78.53,
   "cars": 3,
   "formation": "M-R-Rc",
   "doors": null,
   "deck": 1,
   "seats": 238,
   "capacity": 520,
   "gauge": "1.668 mm",
   "power": 1160,
   "voltage": "3 kV CC",
   "note": "Unitats regionals ràpides (160 km/h) que han portat diverses lliurees: l'antiga de Regionals/Catalunya Exprés i la taronja actual de Rodalies de Catalunya. També se'n preveu la retirada amb l'arribada dels CAF 480.",
   "sources": [
    "https://es.wikipedia.org/wiki/Serie_448_de_Renfe",
    "https://es.wikipedia.org/wiki/Rodalies_de_Catalu%C3%B1a",
    "https://ca.wikipedia.org/wiki/Rodalies_de_Catalunya",
    "https://www.apdnoticies.com/en/tarragona/renfe-s-fleet-renewal-barely-adds-5-trains-to-tarragona-after-removing-old-material_12329_102.html"
   ],
   "unverified": [
    "doors",
    "lines (llista de Viquipèdia ES, sense data)",
    "since"
   ],
   "sprites": [
    [
     403,
     342,
     80,
     113
    ],
    [
     557,
     342,
     78,
     113
    ]
   ]
  },
  {
   "key": "450",
   "label": "450",
   "name": "Renfe sèrie 450",
   "nick": null,
   "status": "present",
   "operators": [
    "Renfe"
   ],
   "services": [
    "Rodalies de Catalunya"
   ],
   "lines": [
    "R2",
    "R2 Sud"
   ],
   "type": "rodalies",
   "makers": [
    "GEC-Alsthom",
    "CAF"
   ],
   "built": "1988–1995",
   "since": 1990,
   "until": null,
   "fleet": 6,
   "fleetNote": "6 unitats a Rodalies de Catalunya (gener 2025), més 12 de la germana curta 451 (3 cotxes). En total es van fer 24 unitats 450 per a Madrid i Barcelona.",
   "speed": 140,
   "length": 159.4,
   "cars": 6,
   "formation": "M-4R-M",
   "doors": null,
   "deck": 2,
   "seats": 1008,
   "capacity": null,
   "gauge": "1.668 mm",
   "power": 2960,
   "voltage": "3 kV CC",
   "note": "El tren de dos pisos de Rodalies, de 6 cotxes, que circula per l'R2 i l'R2 Sud. Està previst substituir-lo pels nous trens de gran capacitat.",
   "sources": [
    "https://es.wikipedia.org/wiki/Serie_450_de_Renfe",
    "https://es.wikipedia.org/wiki/Rodalies_de_Catalu%C3%B1a",
    "https://ca.wikipedia.org/wiki/Rodalies_de_Catalunya"
   ],
   "unverified": [
    "doors",
    "capacity (1.844 segons Viquipèdia ES, 1.564 segons Viquipèdia CA)",
    "since (1990 és l'inici a Madrid; data d'arribada a Barcelona no verificada)"
   ],
   "sprites": [
    [
     710,
     342,
     78,
     113
    ]
   ]
  },
  {
   "key": "447",
   "label": "447",
   "name": "Renfe sèrie 447",
   "nick": null,
   "status": "present",
   "operators": [
    "Renfe"
   ],
   "services": [
    "Rodalies de Catalunya",
    "Regionals"
   ],
   "lines": [
    "R1",
    "R3",
    "R4",
    "R7",
    "R11",
    "R12",
    "R16",
    "R17"
   ],
   "type": "rodalies",
   "makers": [
    "CAF",
    "Alstom",
    "Siemens",
    "ABB",
    "Adtranz"
   ],
   "built": "1992–2001",
   "since": 1993,
   "until": null,
   "fleet": 129,
   "fleetNote": "A Catalunya (gener 2025): 111 unitats a rodalies + 18 adaptades a regionals (447 MD). Se'n van construir 183 a tot Espanya.",
   "speed": 120,
   "length": 75.993,
   "cars": 3,
   "formation": "M-R-M",
   "doors": 3,
   "deck": 1,
   "seats": 234,
   "capacity": null,
   "gauge": "1.668 mm",
   "power": 2400,
   "voltage": "3 kV CC",
   "note": "És la sèrie més nombrosa de Rodalies de Catalunya i circula per gairebé totes les línies excepte l'R2 i l'R8. Algunes unitats s'han reformat per a serveis regionals.",
   "sources": [
    "https://es.wikipedia.org/wiki/Serie_447_de_Renfe",
    "https://en.wikipedia.org/wiki/Renfe_Class_447",
    "https://es.wikipedia.org/wiki/Rodalies_de_Catalu%C3%B1a",
    "https://ca.wikipedia.org/wiki/Rodalies_de_Catalunya"
   ],
   "unverified": [
    "capacity (702 segons Viquipèdia EN, 555 segons Viquipèdia CA)",
    "lines (deduïdes de Viquipèdia ES: totes menys R2, R2 Nord, R2 Sud i R8; RG1, RT1, RT2, RL3 i RL4 no verificades)"
   ],
   "sprites": [
    [
     859,
     342,
     86,
     113
    ]
   ]
  },
  {
   "key": "465",
   "label": "465",
   "name": "Renfe sèrie 465 (Civia)",
   "nick": "Civia",
   "status": "present",
   "operators": [
    "Renfe"
   ],
   "services": [
    "Rodalies de Catalunya"
   ],
   "lines": [
    "R1",
    "R2",
    "R2 Nord",
    "R2 Sud",
    "R3",
    "R4",
    "R7",
    "R8"
   ],
   "type": "rodalies",
   "makers": [
    "CAF",
    "Alstom",
    "Siemens"
   ],
   "built": "2003–2010",
   "since": 2006,
   "until": null,
   "fleet": 58,
   "fleetNote": "58 unitats 465 a Rodalies de Catalunya (gener 2025), més 8 de la 463 i 1 de la 464. La família Civia (462–465) suma 248 unitats a Espanya.",
   "speed": 120,
   "length": 98.05,
   "cars": 5,
   "formation": "A1-A5-A3-A4-A2",
   "doors": 2,
   "deck": 1,
   "seats": 277,
   "capacity": 997,
   "gauge": "1.668 mm",
   "power": 2200,
   "voltage": "3 kV CC",
   "note": "El Civia és el tren de rodalies més modern en servei, de pis baix i amb pas lliure entre cotxes. Es pot acoblar en doble composició (per exemple a l'R2 Sud).",
   "sources": [
    "https://es.wikipedia.org/wiki/Serie_465_de_Renfe",
    "https://en.wikipedia.org/wiki/Civia",
    "https://es.wikipedia.org/wiki/Rodalies_de_Catalu%C3%B1a",
    "https://ca.wikipedia.org/wiki/Rodalies_de_Catalunya"
   ],
   "unverified": [
    "since (2006 és l'any que dona la taula de Viquipèdia CA; els primers Civia van entrar a Madrid el 2003)",
    "lines (configuració del 2016)"
   ],
   "sprites": [
    [
     1012,
     342,
     86,
     113
    ]
   ]
  },
  {
   "key": "452",
   "label": "452",
   "name": "Renfe sèrie 452 (Alstom Coradia Stream de gran capacitat)",
   "nick": "Tren de gran capacitat",
   "status": "future",
   "operators": [
    "Rodalies de Catalunya (Renfe + Generalitat)"
   ],
   "services": [
    "Rodalies de Catalunya"
   ],
   "lines": [],
   "type": "rodalies",
   "makers": [
    "Alstom"
   ],
   "built": "2021–",
   "since": null,
   "until": null,
   "fleet": 72,
   "fleetNote": "72 trens per a Rodalies de Catalunya d'un total de 201 encarregats per Renfe (152 el 2021 + 49 el 2022). Dades de finals de 2026.",
   "speed": 140,
   "length": 100,
   "cars": 6,
   "formation": "6 cotxes: 4 de pis baix + 2 de dos pisos",
   "doors": 2,
   "deck": 2,
   "seats": 250,
   "capacity": 927,
   "gauge": "1.668 mm",
   "power": null,
   "voltage": "3 kV CC",
   "note": "Fabricat a Santa Perpètua de Mogoda; es va anunciar com a X'Trapolis però es comercialitza com a Coradia Stream. Va obtenir l'autorització de l'AESF i el registre europeu (ERATV) el novembre de 2026 i el Govern preveu que entri en servei el primer trimestre o la primavera de 2027.",
   "sources": [
    "https://es.wikipedia.org/wiki/Serie_452_de_Renfe",
    "https://www.alstom.com/es/press-releases-news/2023/6/presentada-la-futura-imagen-de-los-201-trenes-coradia-stream-gran-capacidad-para-renfe",
    "https://www.diarimes.com/ca/actualitat/261125/els-nous-trens-rodalies-reben-l-autoritzacio-seguretat-i-superen-l-homologacio-europea_244483.html",
    "https://www.railvolution.net/news/financing-of-renfe-s-new-emus-for-rodalies-and-media-distancia-services-in-catalunya",
    "https://www.geotren.es/blog/los-nuevos-trenes-de-cercanias-y-de-media-distancia-de-renfe/",
    "https://en.ara.cat/society/new-delay-in-the-arrival-of-the-new-rodalies-trains_1_5866561.html"
   ],
   "unverified": [
    "power",
    "lines",
    "since"
   ],
   "sprites": [
    [
     1169,
     342,
     79,
     113
    ]
   ]
  },
  {
   "key": "252",
   "label": "252",
   "name": "Renfe sèrie 252",
   "nick": null,
   "status": "present",
   "operators": [
    "Renfe"
   ],
   "services": [],
   "lines": [
    "Barcelona–València (alguns trens remolcats)"
   ],
   "type": "locomotora",
   "makers": [
    "Siemens",
    "Krauss-Maffei",
    "CAF",
    "Macosa (Meinfesa)"
   ],
   "built": null,
   "since": 1992,
   "until": null,
   "fleet": 75,
   "fleetNote": "75 locomotores construïdes: 60 d'ample ibèric i 15 d'ample internacional. Quantes en circulen avui no és clar (la Viquipèdia ES diu 24, la CA diu 72).",
   "speed": 220,
   "length": 20.38,
   "cars": null,
   "formation": "locomotora elèctrica Bo'Bo'",
   "doors": null,
   "deck": null,
   "seats": null,
   "capacity": null,
   "gauge": "1.668 mm (60) / 1.435 mm (15)",
   "power": 5600,
   "voltage": "3 kV CC / 25 kV CA (4 unitats també 1,5 kV CC)",
   "note": "Locomotora de la família EuroSprinter de Siemens, de 200 km/h comercials (220 homologats), que remolcava els Talgo; el 2010 se'n van adaptar 4 per portar mercaderies en ample internacional del port de Barcelona a Perpinyà. El seu ús ha anat a menys i se'n preveu la retirada.",
   "sources": [
    "https://es.wikipedia.org/wiki/Serie_252_de_Renfe",
    "https://ca.wikipedia.org/wiki/S%C3%A8rie_252_de_Renfe",
    "https://en.wikipedia.org/wiki/Renfe_Class_252"
   ],
   "unverified": [
    "built",
    "services",
    "lines",
    "fleet"
   ],
   "sprites": [
    [
     1318,
     342,
     86,
     113
    ]
   ]
  },
  {
   "key": "449",
   "label": "449",
   "name": "Renfe sèrie 449",
   "nick": null,
   "status": "present",
   "operators": [
    "Renfe"
   ],
   "services": [
    "Rodalies de Catalunya (Regionals)",
    "Mitjana Distància"
   ],
   "lines": [
    "R11"
   ],
   "type": "regional",
   "makers": [
    "CAF"
   ],
   "built": "2008–2011",
   "since": 2009,
   "until": null,
   "fleet": 19,
   "fleetNote": "19 unitats als serveis regionals de Catalunya (gener 2025); se'n van construir 57 per a tot Espanya.",
   "speed": 160,
   "length": 98.06,
   "cars": 5,
   "formation": "5 cotxes amb bogis compartits",
   "doors": 1,
   "deck": 1,
   "seats": 263,
   "capacity": 551,
   "gauge": "1.668 mm",
   "power": 2400,
   "voltage": "3 kV CC",
   "note": "Tren regional de CAF amb bogis compartits entre cotxes, que a Catalunya fa l'R11 (Barcelona–Girona–Portbou). Només té una porta per costat a cada cotxe, cosa que alenteix l'accés.",
   "sources": [
    "https://es.wikipedia.org/wiki/Serie_449_de_Renfe",
    "https://ca.wikipedia.org/wiki/S%C3%A8rie_449_de_Renfe",
    "https://es.wikipedia.org/wiki/Rodalies_de_Catalu%C3%B1a",
    "https://ca.wikipedia.org/wiki/Rodalies_de_Catalunya",
    "https://www.apdnoticies.com/en/tarragona/renfe-s-fleet-renewal-barely-adds-5-trains-to-tarragona-after-removing-old-material_12329_102.html"
   ],
   "unverified": [],
   "sprites": [
    [
     1471,
     342,
     86,
     113
    ]
   ]
  },
  {
   "key": "480",
   "label": "480",
   "name": "Renfe sèrie 480 (CAF Civity)",
   "nick": null,
   "status": "future",
   "operators": [
    "Rodalies de Catalunya (Renfe + Generalitat)"
   ],
   "services": [
    "Regionals",
    "Mitjana Distància"
   ],
   "lines": [],
   "type": "regional",
   "makers": [
    "CAF"
   ],
   "built": "2022–",
   "since": null,
   "until": null,
   "fleet": 24,
   "fleetNote": "24 unitats de 5 cotxes previstes per a Catalunya segons el Pla de Rodalies i la premsa catalana (2026); altres fonts parlen de 32 (BEI/Railvolution) o 29 (Railin, estimació). Renfe n'ha comprat 70 en total.",
   "speed": 200,
   "length": 100,
   "cars": 5,
   "formation": "5 cotxes (versió llarga); també hi ha una versió de 3 cotxes",
   "doors": null,
   "deck": 1,
   "seats": 256,
   "capacity": null,
   "gauge": "1.668 mm",
   "power": null,
   "voltage": "3 kV CC / 25 kV CA, amb bateries",
   "note": "Nou tren regional fabricat a Beasain, amb bateries per a trams sense catenària; ha fet proves a Velim (República Txeca). Ha d'entrar en servei a partir del 2027 i substituir les 470 i 448.",
   "sources": [
    "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/transportes-movilidad-sostenible/Paginas/2026/170626-nuevos-trenes-renfe.aspx",
    "https://www.geotren.es/blog/los-nuevos-trenes-de-cercanias-y-de-media-distancia-de-renfe/",
    "https://www.apdnoticies.com/en/tarragona/renfe-s-fleet-renewal-barely-adds-5-trains-to-tarragona-after-removing-old-material_12329_102.html",
    "https://www.railvolution.net/news/financing-of-renfe-s-new-emus-for-rodalies-and-media-distancia-services-in-catalunya",
    "https://www.railin.net/en/rolling-stock/renfe-secures-eib-financing-to-modernise-the-rodalies-fleet"
   ],
   "unverified": [
    "fleet (24 vs 29 vs 32)",
    "seats (256 segons Trenvista; el Govern diu fins a 264 places)",
    "capacity",
    "doors",
    "power",
    "lines",
    "gauge (hi ha unitats d'ample ibèric i d'ample estàndard; no confirmat quines van a Catalunya)"
   ],
   "sprites": []
  },
  {
   "key": "fgc-112",
   "label": "112",
   "name": "FGC sèrie 112",
   "nick": null,
   "status": "present",
   "operators": [
    "FGC"
   ],
   "services": [
    "Barcelona–Vallès"
   ],
   "lines": [
    "S1",
    "S2",
    "L6"
   ],
   "type": "rodalies",
   "makers": [
    "CAF",
    "ABB",
    "GEC-Alsthom"
   ],
   "built": "1995–2003",
   "since": 1995,
   "until": null,
   "fleet": 22,
   "fleetNote": "22 unitats de 4 cotxes (112.01–16 del 1995–96 i 112.17–22 del 2003); totes en servei segons la presentació d'FGC 2025",
   "speed": 90,
   "length": 79.52,
   "cars": 4,
   "formation": "4 cotxes M-M-R-M (3 motors i 1 remolc)",
   "doors": null,
   "deck": 1,
   "seats": 232,
   "capacity": 500,
   "gauge": "1.435 mm",
   "power": null,
   "voltage": "1,5 kV CC",
   "note": "Els trens que van fer possible el Metro del Vallès; no poden circular per la L7 (Gràcia–Av. Tibidabo) pel gàlib del túnel. Des del 2021 Alstom les renova (interior i exterior, +15 anys de vida): per això es dibuixa amb la lliurea original i amb la de les unitats renovades.",
   "sources": [
    "http://www.trenscat.com/metrovalles/unitats112_ct.html",
    "https://www.railwaygazette.com/modes/fgc-to-refurbish-class-112-emu-fleet/46098.article",
    "https://www.alstom.com/press-releases-news/2025/10/uic-award-services-project-developed-alstom-spain",
    "https://fgc.cat/wp-content/uploads/2025/04/Presentacio_FGC_cat.pdf",
    "https://es.wikipedia.org/wiki/L%C3%ADnea_Barcelona-Vall%C3%A9s"
   ],
   "unverified": [
    "doors",
    "power",
    "lliurea nova (color exacte)"
   ],
   "sprites": [
    [
     256,
     535,
     68,
     109
    ],
    [
     409,
     535,
     68,
     109
    ]
   ]
  },
  {
   "key": "fgc-113-114",
   "label": "113|114",
   "name": "FGC sèries 113 i 114",
   "nick": null,
   "status": "present",
   "operators": [
    "FGC"
   ],
   "services": [
    "Barcelona–Vallès"
   ],
   "lines": [
    "S1",
    "S2",
    "L6",
    "L7"
   ],
   "type": "rodalies",
   "makers": [
    "Alstom",
    "CAF"
   ],
   "built": "2013–2014",
   "since": 2014,
   "until": null,
   "fleet": 24,
   "fleetNote": "19 unitats 113 (4 cotxes) + 5 unitats 114 (3 cotxes), d'una comanda de 24 trens adjudicada el 2009 per 155 M€; primer servei comercial el 27-1-2014",
   "speed": 90,
   "length": 80.48,
   "cars": 4,
   "formation": "113: 4 cotxes Mc-M-R-Mc (80,5 m); 114: versió curta de 3 cotxes per a la L7",
   "doors": 3,
   "deck": 1,
   "seats": 188,
   "capacity": 528,
   "gauge": "1.435 mm",
   "power": 2700,
   "voltage": "1,5 kV CC",
   "note": "Van substituir les velles 111 de principis dels 80. La 114 és la variant de 3 cotxes pensada per a les andanes curtes de la L7 (ramal de l'Av. Tibidabo); xifres de longitud, places i potència corresponen a la 113.",
   "sources": [
    "https://www.railwaygazette.com/traction-and-rolling-stock/smart-train-enters-service-at-fgc/39127.article",
    "https://railwaygazette.com/news/barcelona-suburban-train-order/34510.article",
    "http://www.trenscat.com/metrovalles/unitats113_ct.html",
    "https://fgc.cat/wp-content/uploads/2025/04/Presentacio_FGC_cat.pdf"
   ],
   "unverified": [
    "length (114)",
    "doors (114)",
    "lines (repartiment exacte per línia avui)"
   ],
   "sprites": [
    [
     558,
     535,
     77,
     109
    ]
   ]
  },
  {
   "key": "fgc-115",
   "label": "115",
   "name": "FGC sèrie 115",
   "nick": null,
   "status": "present",
   "operators": [
    "FGC"
   ],
   "services": [
    "Barcelona–Vallès"
   ],
   "lines": [
    "S1",
    "S2"
   ],
   "type": "rodalies",
   "makers": [
    "Stadler"
   ],
   "built": "2021–2022",
   "since": 2022,
   "until": null,
   "fleet": 15,
   "fleetNote": "15 unitats de 4 cotxes (99,5 M€); primer servei amb viatgers el 7-3-2022, l'última (115.15) el gener del 2023; amb elles la línia arriba a 61 trens",
   "speed": 90,
   "length": 80.78,
   "cars": 4,
   "formation": "4 cotxes Mc-R-R-Mc, en dues meitats simètriques",
   "doors": 3,
   "deck": 1,
   "seats": 196,
   "capacity": 578,
   "gauge": "1.435 mm",
   "power": 2190,
   "voltage": "1,5 kV CC",
   "note": "Construïts per Stadler a Albuixech (València); van permetre el nou servei del Vallès amb més freqüència. Tenen 3 parells de portes dobles per costat i cotxe.",
   "sources": [
    "https://www.railvolution.net/news/fgc-presents-class-115-emu",
    "https://www.railwaygazette.com/traction-and-rolling-stock/fgc-presents-stadler-class-115-emu/59171.article",
    "http://www.trenscat.com/metrovalles/unitats115_ct.html",
    "https://www.fgc.cat/en/new-service-barcelona-valles/",
    "https://fgc.cat/wp-content/uploads/2025/04/Presentacio_FGC_cat.pdf"
   ],
   "unverified": [
    "power (Railvolution diu 2.190 kW; Trenscat 2,5 MW)"
   ],
   "sprites": [
    [
     711,
     535,
     77,
     109
    ]
   ]
  },
  {
   "key": "fgc-213",
   "label": "213",
   "name": "FGC sèrie 213",
   "nick": null,
   "status": "present",
   "operators": [
    "FGC"
   ],
   "services": [
    "Llobregat–Anoia"
   ],
   "lines": [
    "L8",
    "S3",
    "S4",
    "S8",
    "S9",
    "R5",
    "R50",
    "R6",
    "R60"
   ],
   "type": "rodalies",
   "makers": [
    "CAF",
    "Alstom",
    "Bombardier"
   ],
   "built": "1998–2009",
   "since": 1999,
   "until": null,
   "fleet": 41,
   "fleetNote": "42 unitats de 3 cotxes en tres lots (20 el 1999, 13 el 2005–06, 9 el 2008–09); la 213.42 es va desballestar el 2025 després de l'accident de Sant Boi (2022), en queden 41",
   "speed": 90,
   "length": 51.98,
   "cars": 3,
   "formation": "3 cotxes Mc-R-Mc; 2 portes per costat als cotxes extrems i 3 al central (de pis baix)",
   "doors": null,
   "deck": 1,
   "seats": 128,
   "capacity": 323,
   "gauge": "1.000 mm",
   "power": 1440,
   "voltage": "1,5 kV CC",
   "note": "Germana de via mètrica de la 112, és l'únic tren de viatgers de la línia Llobregat–Anoia. Entre 2015 i 2020 es van renovar i el frontal va passar de taronja a negre.",
   "sources": [
    "http://www.trenscat.com/metrobaix/trens213_ct.html",
    "https://en.wikipedia.org/wiki/FGC_213_Series",
    "https://en.wikipedia.org/wiki/Llobregat%E2%80%93Anoia_Line",
    "https://fgc.cat/wp-content/uploads/2025/04/Presentacio_FGC_cat.pdf"
   ],
   "unverified": [],
   "sprites": [
    [
     868,
     535,
     68,
     109
    ]
   ]
  },
  {
   "key": "fgc-331",
   "label": "331",
   "name": "FGC sèrie 331 (Stadler GTW 2/6)",
   "nick": null,
   "status": "present",
   "operators": [
    "FGC"
   ],
   "services": [
    "Lleida–la Pobla de Segur"
   ],
   "lines": [
    "RL1",
    "RL2"
   ],
   "type": "regional",
   "makers": [
    "Stadler"
   ],
   "built": null,
   "since": 2016,
   "until": null,
   "fleet": 3,
   "fleetNote": "2 unitats encarregades el 2014 (9,4 M€) en servei des de la primavera del 2016, i una tercera encarregada el 2019 i en servei el 2022",
   "speed": 120,
   "length": 40.9,
   "cars": 3,
   "formation": "2 cotxes de viatgers de 18 m amb cabina + mòdul motor central de 4,5 m",
   "doors": null,
   "deck": 1,
   "seats": 104,
   "capacity": 201,
   "gauge": "1.668 mm",
   "power": 600,
   "voltage": null,
   "note": "Automotor dièsel-elèctric articulat de pis baix, el primer d'ample ibèric fet per Stadler per a Espanya; circula per l'única línia d'FGC d'ample ibèric, sense electrificar. La potència indicada és la de tracció (2 × 300 kW).",
   "sources": [
    "https://www.vialibre-ffe.com/pdf/TRENES%20331%20DE%20FGC-604.pdf",
    "https://www.railwaygazette.com/traction-and-rolling-stock/gtws-delivered-for-la-pobla-de-segur-route/41956.article",
    "https://www.railvolution.net/news/stadler-dmus-for-fgc-delivered",
    "https://govern.cat/govern/docs/2018/01/11/09/43/2b1e436d-2ecf-4123-a764-ae424d04b784.pdf",
    "https://fgc.cat/wp-content/uploads/2025/04/Presentacio_FGC_cat.pdf"
   ],
   "unverified": [
    "built",
    "doors"
   ],
   "sprites": [
    [
     1012,
     540,
     86,
     104
    ]
   ]
  },
  {
   "key": "fgc-311",
   "label": "311",
   "name": "FGC sèrie 311 (Alstom Coradia Stream)",
   "nick": "R-Aeroport",
   "status": "future",
   "operators": [
    "FGC"
   ],
   "services": [
    "Barcelona–Aeroport (R-Aeroport)"
   ],
   "lines": [],
   "type": "rodalies",
   "makers": [
    "Alstom"
   ],
   "built": null,
   "since": null,
   "until": null,
   "fleet": 10,
   "fleetNote": "10 trens de 5 cotxes encarregats el 2022 (177 M€ amb 15 anys de manteniment); el primer es va presentar el 24-10-2025; servei previst entre finals del 2026 i el primer semestre del 2027",
   "speed": 120,
   "length": null,
   "cars": 5,
   "formation": "5 cotxes d'un sol pis, 10 portes per costat",
   "doors": 2,
   "deck": 1,
   "seats": 202,
   "capacity": 656,
   "gauge": null,
   "power": null,
   "voltage": null,
   "note": "Trens verd i blanc fabricats a Santa Perpètua de Mogoda per a la nova línia ràpida Sant Andreu/la Sagrera–Passeig de Gràcia–Sants–Aeroport T2 i T1, cada 15 minuts. FGC els certifica a la xarxa d'Adif com a classe 311 (431.0).",
   "sources": [
    "https://www.alstom.com/press-releases-news/2022/9/alstom-provide-10-coradia-stream-regional-trains-and-15-years",
    "https://www.railvolution.net/news/alstom-and-fgc-revealed-the-first-coradia-stream-for-the-new-express-link-to-barcelona-el-prat-airport",
    "https://www.alstom.com/es/press-releases-news/2025/10/alstom-y-fgc-presentan-el-primero-de-los-10-trenes-para-la-conexion-rapida-con-el-aeropuerto-de-barcelona",
    "https://es.ara.cat/sociedad/movilidad/seran-nuevos-trenes-fgc-iran-aeropuerto_1_5193064.html",
    "https://www.trenvista.net/?p=95602"
   ],
   "unverified": [
    "length",
    "gauge",
    "voltage",
    "power",
    "since",
    "designació 311 (només una font: Trenvista)"
   ],
   "sprites": [
    [
     1169,
     531,
     79,
     113
    ]
   ]
  },
  {
   "key": "fgc-312",
   "label": "312",
   "name": "FGC sèrie 312 (Stadler FLIRT)",
   "nick": null,
   "status": "future",
   "operators": [
    "FGC"
   ],
   "services": [
    "Rodalies de Lleida (Lleida–Cervera–Manresa/Terrassa)"
   ],
   "lines": [],
   "type": "rodalies",
   "makers": [
    "Stadler"
   ],
   "built": "2025–2026",
   "since": null,
   "until": null,
   "fleet": 4,
   "fleetNote": "4 unitats de 3 cotxes encarregades el 2023 (65,2 M€ amb 15 anys de manteniment); la 312.01 va arribar a Lleida el 18-9-2025 i la resta entre nov. 2025 i abr. 2026; a l'agost del 2026 la RL3/RL4 encara la feia Renfe",
   "speed": 140,
   "length": 67.6,
   "cars": 3,
   "formation": "3 cotxes, 6 portes per costat",
   "doors": 2,
   "deck": 1,
   "seats": 165,
   "capacity": 439,
   "gauge": "1.668 mm",
   "power": 2400,
   "voltage": "3 kV CC",
   "note": "Primers trens elèctrics d'FGC d'ample ibèric, per prendre a Renfe l'antiga R12 (RL3 Lleida–Cervera i RL4 cap a Manresa/Terrassa). Fets a Albuixech (València); a la xarxa d'Adif s'homologuen com a sèrie 431.2.",
   "sources": [
    "https://www.railvolution.net/news/fgc-reveals-details-of-new-emus",
    "https://www.railvolution.net/news/fgc-presents-first-terrassa-to-lleida-service-flirt-emu",
    "https://www.trenvista.net/?p=95602",
    "https://www.ultimahora.es/noticias/comunidades/2025/09/20/2474333/paneque-destaca-modernizacion-nuevos-trenes-electricos-fgc.html",
    "https://en.ara.cat/society/interruption-of-train-traffic-rl3-and-rl4-between-lleida-and-manresa-due-to-pedestrian-accident_25_5818901.html"
   ],
   "unverified": [
    "since (data real d'entrada en servei)",
    "seats (fonts entre 164 i 166)"
   ],
   "sprites": [
    [
     1323,
     531,
     77,
     113
    ]
   ]
  },
  {
   "key": "fgc-tramcamp",
   "label": "TRAMCAMP",
   "name": "Stadler Tramlink V3 del TramCamp",
   "nick": "TramCamp",
   "status": "future",
   "operators": [
    "FGC"
   ],
   "services": [
    "Tramvia del Camp de Tarragona (fase 1: Cambrils–Salou–Vila-seca)"
   ],
   "lines": [],
   "type": "tramvia",
   "makers": [
    "Stadler"
   ],
   "built": null,
   "since": null,
   "until": null,
   "fleet": 7,
   "fleetNote": "7 tramvies adjudicats a Stadler València el juliol del 2025 per a la fase 1, amb 15 anys de manteniment a la nova cotxera de Vila-seca; obres revisades per començar l'estiu del 2026, obertura prevista cap a finals del 2029",
   "speed": 81,
   "length": 33.6,
   "cars": 5,
   "formation": "5 mòduls, bidireccional, 100% pis baix; 6 portes dobles per costat",
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": 211,
   "gauge": "1.435 mm",
   "power": null,
   "voltage": "750 V CC",
   "note": "Es va plantejar com a tren-tram, però el projecte final és un tramvia amb trams interurbans (14,6 km a la fase 1 per l'antic traçat del tren de la costa). Porten bateries de titanat de liti per fer fins a 9,9 km sense catenària.",
   "sources": [
    "https://www.railwaygazette.com/light-rail-and-tram/battery-equipped-trams-with-local-styling-ordered-for-tramcamp-line/69305.article",
    "https://www.stadlerrail.com/media/media-releases/stadler-to-deliver-seven-tramlink-trams-for-the-new-tramcamp-network-in-catalonia",
    "https://en.wikipedia.org/wiki/TramCamp"
   ],
   "unverified": [
    "seats",
    "power",
    "lliurea (color)",
    "since"
   ],
   "sprites": [
    [
     1480,
     535,
     69,
     109
    ]
   ]
  },
  {
   "key": "fgc-llobregat-anoia-nous",
   "label": "Nou L–A",
   "name": "Nous trens de la línia Llobregat–Anoia (licitació 2026)",
   "nick": null,
   "status": "future",
   "operators": [
    "FGC"
   ],
   "services": [
    "Llobregat–Anoia"
   ],
   "lines": [],
   "type": "rodalies",
   "makers": [],
   "built": null,
   "since": null,
   "until": null,
   "fleet": 36,
   "fleetNote": "Licitació publicada al DOUE el 29-6-2026 per construir i subministrar 36 unitats (valor estimat 437 M€); sense adjudicatari conegut",
   "speed": null,
   "length": null,
   "cars": null,
   "formation": null,
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": null,
   "gauge": "1.000 mm",
   "power": null,
   "voltage": "1,5 kV CC",
   "note": "Futur relleu (i ampliació) de la flota 213 de la Llobregat–Anoia; encara no tenen número de sèrie ni fabricant.",
   "sources": [
    "https://ted.europa.eu/es/notice/-/detail/443516-2026",
    "https://fgc.cat/wp-content/uploads/2025/04/Presentacio_FGC_cat.pdf"
   ],
   "unverified": [
    "makers",
    "speed",
    "length",
    "cars",
    "seats",
    "capacity",
    "deck"
   ],
   "sprites": []
  },
  {
   "key": "tmb-500",
   "label": "500",
   "name": "Metro de Barcelona sèrie 500",
   "nick": null,
   "status": "present",
   "operators": [
    "TMB"
   ],
   "services": [
    "Metro de Barcelona"
   ],
   "lines": [
    "L11"
   ],
   "type": "metro",
   "makers": [],
   "built": null,
   "since": 2003,
   "until": null,
   "fleet": 3,
   "fleetNote": "3 trens de 2 cotxes (6 cotxes), la composició més curta de la xarxa (dades TMB a 31-12-2023)",
   "speed": null,
   "length": null,
   "cars": 2,
   "formation": "2 cotxes motors",
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": 300,
   "gauge": "1.435 mm",
   "power": null,
   "voltage": "1,5 kV CC",
   "note": "Fa el metro lleuger L11 (Trinitat Nova–Can Cuiàs), oberta el 2003; trens curts perquè les estacions són molt properes. La línia funciona sense conductor des del 2009.",
   "sources": [
    "https://en.wikipedia.org/wiki/Barcelona_Metro_line_11",
    "https://www.railwaygazette.com/infrastructure/barcelona-tests-vertical-platform-screen-doors/45710.article",
    "https://tmb.cat/documents/20182/94438/Dades+b%C3%A0siques_v2/45531067-c2c8-410e-ba9c-21b1e0b0f51d",
    "https://wefer.com/w5/tmb/tmb-fr.htm"
   ],
   "unverified": [
    "makers",
    "built",
    "speed",
    "length",
    "seats",
    "doors",
    "power"
   ],
   "sprites": [
    [
     175,
     717,
     77,
     116
    ]
   ]
  },
  {
   "key": "tmb-2100",
   "label": "2100",
   "name": "Metro de Barcelona sèrie 2100",
   "nick": null,
   "status": "present",
   "operators": [
    "TMB"
   ],
   "services": [
    "Metro de Barcelona"
   ],
   "lines": [
    "L4"
   ],
   "type": "metro",
   "makers": [
    "CAF",
    "Alstom"
   ],
   "built": "1997–2001",
   "since": 1997,
   "until": null,
   "fleet": 15,
   "fleetNote": "15 trens de 5 cotxes (75 cotxes), entrats en servei entre 1997 i 2001",
   "speed": null,
   "length": null,
   "cars": 5,
   "formation": "5 cotxes intercomunicats amb cabina als extrems",
   "doors": 4,
   "deck": 1,
   "seats": null,
   "capacity": null,
   "gauge": "1.435 mm",
   "power": null,
   "voltage": "1,2 kV CC",
   "note": "Es van comprar per a la L2 i hi van circular fins al 2007, quan l'arribada dels 9000 els va portar a la L4, on són la major part de la flota. Des del 2019 Tradinsa els remodela (seients longitudinals, llums LED, portes vermelles).",
   "sources": [
    "https://noticies.tmb.cat/sala-de-premsa/comenca-remodelacio-trens-de-serie-2100-de-linia-4-de-metro",
    "https://tmb.cat/documents/20182/94438/Dades+b%C3%A0siques_v2/45531067-c2c8-410e-ba9c-21b1e0b0f51d"
   ],
   "unverified": [
    "speed",
    "length",
    "seats",
    "capacity",
    "power",
    "doors (deduït de 40 portes per tren)",
    "voltage (deduït de la línia)"
   ],
   "sprites": [
    [
     328,
     717,
     78,
     116
    ]
   ]
  },
  {
   "key": "tmb-2000-3000-4000",
   "label": "2|3|4000",
   "name": "Metro de Barcelona sèries 2000, 3000 i 4000",
   "nick": null,
   "status": "heritage",
   "operators": [
    "TMB"
   ],
   "services": [
    "Metro de Barcelona"
   ],
   "lines": [],
   "type": "metro",
   "makers": [
    "La Maquinista",
    "Macosa",
    "CAF",
    "Mitsubishi Electric"
   ],
   "built": "1986–1997",
   "since": 1986,
   "until": 2024,
   "fleet": 0,
   "fleetNote": "48 trens de 5 cotxes retirats el 2024: 6 de la 2000 (L3), 18 de la 3000 (L3, últim el 16-2-2024) i 24 de la 4000 (L1, últim el 26-10-2024). La Fundació TMB conserva una unitat triple de la 3000 i tres cotxes de la 4000. Fabricants indicats: els de la 4000",
   "speed": null,
   "length": null,
   "cars": 5,
   "formation": "5 cotxes (4 motors i 1 remolc)",
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": null,
   "gauge": "1.435 mm (2000, 3000) / 1.674 mm (4000)",
   "power": null,
   "voltage": "1,2 kV CC (L3) / 1,5 kV CC (L1)",
   "note": "La 3000 (1986, L3) i la 4000 (1987–1990, L1) es van dissenyar alhora, amb seients de Miquel Milà; la 2000 (1992–97) va néixer per a la L2 però va començar a la L3. Es van retirar per substituir-les pels 7000/8000 i treure l'amiant de la flota.",
   "sources": [
    "https://noticies.tmb.cat/sala-de-premsa/tmb-retira-darrer-tren-de-serie-3000-que-quedava-circulacio-linia-3",
    "https://noticies.tmb.cat/sala-de-premsa/tmb-retira-darrer-tren-amb-amiant-de-xarxa-de-metro-de-barcelona",
    "https://noticies.tmb.cat/sala-de-premsa/primers-nous-trens-de-linies-1-3-metro-de-barcelona-es-posaran-marxa-maig",
    "https://wefer.com/metro-de-barcelona-trenes-serie-2000"
   ],
   "unverified": [
    "makers (2000 i 3000)",
    "speed",
    "length",
    "seats",
    "capacity",
    "power",
    "doors",
    "significat de «BVE» al dibuix"
   ],
   "sprites": [
    [
     480,
     717,
     79,
     116
    ]
   ]
  },
  {
   "key": "tmb-5000",
   "label": "5000",
   "name": "Metro de Barcelona sèrie 5000",
   "nick": null,
   "status": "present",
   "operators": [
    "TMB"
   ],
   "services": [
    "Metro de Barcelona"
   ],
   "lines": [
    "L3",
    "L5"
   ],
   "type": "metro",
   "makers": [
    "CAF"
   ],
   "built": null,
   "since": 2005,
   "until": null,
   "fleet": 45,
   "fleetNote": "45 trens de 5 cotxes a 31-12-2023 (inclosos els 6 de segona generació lliurats el 2020: 4 per a la L5 i 2 per a la L3)",
   "speed": 80,
   "length": 86,
   "cars": 5,
   "formation": "5 cotxes intercomunicats (4 motors i 1 remolc)",
   "doors": 4,
   "deck": 1,
   "seats": 108,
   "capacity": 927,
   "gauge": "1.435 mm",
   "power": 1920,
   "voltage": "1,2 kV CC",
   "note": "La sèrie més nombrosa del metro, fabricada per CAF a Beasain, amb conducció automàtica ATO i portes vermelles sobre fons blanc. TMB ha licitat el 2026 la renovació dels 34 trens de primera generació (2005).",
   "sources": [
    "https://pro.static.noticies.tmb.cat/s3fs-public/tren_fmb_110320.pdf",
    "https://www.metropoliabierta.cat/economia/20260101/tmb-renovara-mes-trens-metro-barcelona-milions-despres-licitacio-fallida-alstom/1003742719651_0.html",
    "https://tmb.cat/documents/20182/94438/Dades+b%C3%A0siques_v2/45531067-c2c8-410e-ba9c-21b1e0b0f51d"
   ],
   "unverified": [
    "built"
   ],
   "sprites": [
    [
     634,
     717,
     78,
     116
    ]
   ]
  },
  {
   "key": "tmb-6000",
   "label": "6000",
   "name": "Metro de Barcelona sèrie 6000",
   "nick": null,
   "status": "present",
   "operators": [
    "TMB"
   ],
   "services": [
    "Metro de Barcelona"
   ],
   "lines": [
    "L1"
   ],
   "type": "metro",
   "makers": [
    "CAF"
   ],
   "built": null,
   "since": null,
   "until": null,
   "fleet": 14,
   "fleetNote": "14 trens de 5 cotxes a 31-12-2023: 10 de primera generació + 4 de segona (6000/2) en servei des de finals del 2020",
   "speed": 80,
   "length": 86,
   "cars": 5,
   "formation": "5 cotxes intercomunicats (4 motors i 1 remolc)",
   "doors": 4,
   "deck": 1,
   "seats": 108,
   "capacity": 1111,
   "gauge": "1.674 mm",
   "power": 2000,
   "voltage": "1,5 kV CC",
   "note": "És la versió d'ample ibèric i caixa ampla de la 5000, només per a la L1. Els 4 trens de segona generació van arribar el 2020 per reforçar la línia més utilitzada.",
   "sources": [
    "https://pro.static.noticies.tmb.cat/s3fs-public/tren_fmb_6000-2_161020.pdf",
    "https://pro.static.noticies.tmb.cat/s3fs-public/tren_fmb_110320.pdf",
    "https://www.railwaygazette.com/metro/series-6000-trains-enter-service-on-barcelona-line-1/58162.article",
    "https://tmb.cat/documents/20182/94438/Dades+b%C3%A0siques_v2/45531067-c2c8-410e-ba9c-21b1e0b0f51d"
   ],
   "unverified": [
    "built",
    "since (primera generació; un web d'afeccionats diu 2007)"
   ],
   "sprites": [
    [
     782,
     717,
     87,
     116
    ]
   ]
  },
  {
   "key": "tmb-7000-8000",
   "label": "7|8000",
   "name": "Metro de Barcelona sèries 7000 i 8000",
   "nick": null,
   "status": "present",
   "operators": [
    "TMB"
   ],
   "services": [
    "Metro de Barcelona"
   ],
   "lines": [
    "L1",
    "L3"
   ],
   "type": "metro",
   "makers": [
    "Alstom"
   ],
   "built": null,
   "since": 2023,
   "until": null,
   "fleet": 50,
   "fleetNote": "50 trens de 5 cotxes (318,85 M€, la compra més gran de TMB): 26 de la 7000 per a la L3 (primer el 14-3-2023) i 24 de la 8000 per a la L1 (primer el 7-7-2023); tots en servei durant el 2024",
   "speed": null,
   "length": null,
   "cars": 5,
   "formation": "5 cotxes intercomunicats amb passadís central ample",
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": null,
   "gauge": "1.435 mm (7000) / 1.674 mm (8000)",
   "power": null,
   "voltage": "1,2 kV CC (L3) / 1,5 kV CC (L1)",
   "note": "Són de TMB (no d'FGC): plataforma Metropolis d'Alstom fabricada a Santa Perpètua de Mogoda; la 8000 és la mateixa però d'ample ibèric i caixa ampla. Van substituir les 2000, 3000 i 4000 i van treure l'amiant del metro.",
   "sources": [
    "https://noticies.tmb.cat/sala-de-premsa/tmb-ja-te-servei-meitat-nous-trens-de-series-7000-8000",
    "https://noticies.tmb.cat/sala-de-premsa/tmb-posa-servei-primer-nous-trens-de-serie-7000-mes-accessibles-sostenibles-ll3",
    "https://noticies.tmb.cat/sala-de-premsa/tmb-posa-servei-primer-nous-trens-de-serie-8000-mes-accessibles-sostenibles-ll1",
    "https://noticies.tmb.cat/sala-de-premsa/primers-nous-trens-de-linies-1-3-metro-de-barcelona-es-posaran-marxa-maig",
    "https://www.railwaygazette.com/metro/barcelona-metro-series-7000-trainset-enters-service/63766.article"
   ],
   "unverified": [
    "built",
    "speed",
    "length",
    "seats",
    "capacity",
    "power",
    "doors",
    "voltage (deduït de la línia)"
   ],
   "sprites": [
    [
     936,
     717,
     86,
     116
    ]
   ]
  },
  {
   "key": "tmb-9000",
   "label": "9000",
   "name": "Metro de Barcelona sèrie 9000",
   "nick": null,
   "status": "present",
   "operators": [
    "TMB"
   ],
   "services": [
    "Metro de Barcelona"
   ],
   "lines": [
    "L2",
    "L4",
    "L9",
    "L10"
   ],
   "type": "metro",
   "makers": [
    "Alstom"
   ],
   "built": "2005–2007; 2019",
   "since": 2006,
   "until": null,
   "fleet": 58,
   "fleetNote": "58 trens de 5 cotxes a 31-12-2023: 56 originals (34 amb conductor per a L2/L4 i 22 automàtics per a L9/L10) + 2 per a la L4 lliurats el 2019",
   "speed": 85,
   "length": 86.09,
   "cars": 5,
   "formation": "5 cotxes MA-MB-R-MB-MA intercomunicats",
   "doors": 4,
   "deck": 1,
   "seats": 112,
   "capacity": 973,
   "gauge": "1.435 mm",
   "power": 2480,
   "voltage": "1,2 kV CC (L2, L4); fins a 1,5 kV CC segons Wikipedia",
   "note": "Família Metropolis d'Alstom; a la L9 i la L10 circulen sense conductor (GoA4) i a la L2 i la L4 amb conductor. La capacitat de 973 places és la de la versió amb cabina.",
   "sources": [
    "https://en.wikipedia.org/wiki/Barcelona_Metro_9000_Series",
    "https://pro.static.noticies.tmb.cat/s3fs-public/tren_fmb_1301119-es.pdf",
    "https://tmb.cat/documents/20182/94438/Dades+b%C3%A0siques_v2/45531067-c2c8-410e-ba9c-21b1e0b0f51d"
   ],
   "unverified": [
    "voltage a L9/L10",
    "speed (TMB 85 km/h, Wikipedia 80 km/h)"
   ],
   "sprites": [
    [
     1089,
     717,
     86,
     116
    ]
   ]
  },
  {
   "key": "tram-211",
   "label": "211",
   "name": "TRAM sèrie 211 (Alstom Citadis 302, Trambesòs)",
   "nick": null,
   "status": "present",
   "operators": [
    "TRAM"
   ],
   "services": [
    "Trambesòs"
   ],
   "lines": [
    "T4",
    "T5",
    "T6"
   ],
   "type": "tramvia",
   "makers": [
    "Alstom"
   ],
   "built": null,
   "since": 2004,
   "until": null,
   "fleet": 18,
   "fleetNote": "18 tramvies Citadis 302 (núm. 01–18) del Trambesòs, adaptats a l'alimentació sense catenària APS per al tram Glòries–Verdaguer; la xarxa TRAM en té 41 en total (els altres, sèrie 111, al Trambaix)",
   "speed": 70,
   "length": 32.5,
   "cars": 5,
   "formation": "5 mòduls, bidireccional, 100% pis baix",
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": null,
   "gauge": "1.435 mm",
   "power": 480,
   "voltage": "750 V CC",
   "note": "Tramvia del Trambesòs amb la lliurea verd blavós i blanca de TRAM, fabricat a Santa Perpètua de Mogoda; la xarxa va obrir el 8-5-2004. El 2024 van ser la segona flota del món adaptada a l'APS.",
   "sources": [
    "https://spotlog.org/locolist/class/SPTR/211%7bTram%7d",
    "https://en.wikipedia.org/wiki/Trambes%C3%B2s",
    "https://alstom.com/press-releases-news/2024/11/alstoms-aps-catenary-free-technology-makes-spanish-debut-barcelonas-tramway",
    "https://www.eic.cat/gfe/docs/36165.pdf"
   ],
   "unverified": [
    "built",
    "seats",
    "capacity",
    "doors",
    "designació «211» (només LocoList; TRAM no la fa servir públicament)"
   ],
   "sprites": [
    [
     1249,
     729,
     71,
     104
    ]
   ]
  },
  {
   "key": "tram-311",
   "label": "311",
   "name": "TRAM sèrie 311 (Alstom Citadis X05)",
   "nick": null,
   "status": "present",
   "operators": [
    "TRAM"
   ],
   "services": [
    "Trambesòs / connexió per la Diagonal"
   ],
   "lines": [
    "T4"
   ],
   "type": "tramvia",
   "makers": [
    "Alstom"
   ],
   "built": "2024–2025",
   "since": 2025,
   "until": null,
   "fleet": 3,
   "fleetNote": "3 tramvies («Lot 10» de la fase 1 de la connexió per la Diagonal), lliurats entre desembre 2024 i abril 2025; servei comercial des del 27-11-2025",
   "speed": null,
   "length": null,
   "cars": 5,
   "formation": "5 mòduls, com els Citadis 302",
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": null,
   "gauge": "1.435 mm",
   "power": null,
   "voltage": "750 V CC + APS",
   "note": "Primers tramvies nous de TRAM des del 2004, comprats per al tram Glòries–Verdaguer obert el 10-11-2024 (sense catenària, amb APS). Interior més ampli i motors més eficients que els 302.",
   "sources": [
    "https://www.eic.cat/gfe/docs/36165.pdf",
    "https://www.urban-transport-magazine.com/en/alstoms-new-citadis-x05-tram-in-barcelona/",
    "https://spotlog.org/locolist/class/SPTR/211%7bTram%7d"
   ],
   "unverified": [
    "lines (T4 deduït del tram on circulen)",
    "speed",
    "length",
    "seats",
    "capacity",
    "power",
    "doors"
   ],
   "sprites": [
    [
     1403,
     729,
     70,
     104
    ]
   ]
  },
  {
   "key": "tmb-blau",
   "label": "BLAU",
   "name": "Tramvia Blau",
   "nick": "Tramvia Blau",
   "status": "heritage",
   "operators": [
    "TMB"
   ],
   "services": [
    "Av. Tibidabo (pl. Kennedy–pl. del Doctor Andreu)"
   ],
   "lines": [],
   "type": "tramvia",
   "makers": [],
   "built": "1901–1906",
   "since": 1901,
   "until": null,
   "fleet": 7,
   "fleetNote": "7 cotxes històrics: núm. 2 (1901), 5, 6, 7, 8 i 10 (1904) i 129 (1906, obert, pintat de vermell); servei aturat des del 28-1-2018",
   "speed": 13,
   "length": null,
   "cars": 1,
   "formation": "cotxe motor sol, bidireccional",
   "doors": null,
   "deck": 1,
   "seats": 32,
   "capacity": null,
   "gauge": "1.435 mm",
   "power": null,
   "voltage": null,
   "note": "Línia de 1,3 km inaugurada el 1901 i tancada des del 2018 per renovar-la; l'Ajuntament preveu començar les obres cap a finals del 2027 i que la continuï gestionant TMB. Seients i velocitat corresponen als cotxes 5, 8 i 10.",
   "sources": [
    "https://en.wikipedia.org/wiki/Tramvia_Blau",
    "https://naciodigital.cat/societat/barcelona-preveu-iniciar-a-finals-del-2027-les-obres-per-recuperar-el-tramvia-blau.html",
    "https://tmb.cat/en/barcelona/other-transport-tmb/tramvia-blau-tibidabo"
   ],
   "unverified": [
    "makers",
    "length",
    "capacity",
    "power",
    "voltage",
    "data de reobertura"
   ],
   "sprites": [
    [
     1560,
     724,
     61,
     109
    ]
   ]
  },
  {
   "key": "tmb-nous-trens-2026",
   "label": "Nou metro",
   "name": "Nous trens del metro de Barcelona (licitació 2026)",
   "nick": null,
   "status": "future",
   "operators": [
    "TMB"
   ],
   "services": [
    "Metro de Barcelona"
   ],
   "lines": [],
   "type": "metro",
   "makers": [],
   "built": null,
   "since": null,
   "until": null,
   "fleet": 35,
   "fleetNote": "Licitació de juliol del 2026 (≈330 M€): 22 trens per al tram central de la L9 i 13 per reforçar les línies convencionals; la licitació anterior de 39 trens es va declarar deserta el 24-12-2025 (única oferta d'Alstom rebutjada)",
   "speed": null,
   "length": null,
   "cars": null,
   "formation": null,
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": null,
   "gauge": "1.435 mm",
   "power": null,
   "voltage": null,
   "note": "Encara sense fabricant ni número de sèrie; els 22 de la L9 són per al futur tram central de la línia.",
   "sources": [
    "https://en.ara.cat/society/tmb-tenders-the-purchase-of-35-more-trains-for-the-metro-for-330-million_25_5800377.html",
    "https://www.metropoliabierta.cat/economia/20260101/tmb-renovara-mes-trens-metro-barcelona-milions-despres-licitacio-fallida-alstom/1003742719651_0.html",
    "https://www.ultimahora.es/noticias/comunidades/2025/06/30/2420049/illa-anuncia-tmb-comprara-nuevos-trenes-para-metro-barcelona-para-l9.html"
   ],
   "unverified": [
    "gauge (13 trens per a línies convencionals podrien incloure la L1)",
    "makers",
    "deck"
   ],
   "sprites": []
  },
  {
   "key": "granota",
   "label": "GRANOTA",
   "name": "FGC sèrie 400 (UT-400), unitat històrica 409-809-507",
   "nick": "Tren Granota",
   "status": "heritage",
   "operators": [
    "FGC (FGC Turisme / Turistren)"
   ],
   "services": [
    "Tren Granota (circulacions turístiques puntuals)"
   ],
   "lines": [
    "Línia Barcelona-Vallès: Les Planes – Sabadell / Terrassa (primer diumenge de mes, excepte juliol i agost)"
   ],
   "type": "turistic",
   "makers": [
    "Tallers de Sarrià (Ferrocarril de Sarrià a Barcelona)"
   ],
   "built": "1944",
   "since": 1944,
   "until": 1996,
   "fleet": 3,
   "fleetNote": "Es conserven 3 cotxes (motor 409, remolc 809, motor 507) formant una unitat; la sèrie va arribar a 14 composicions i 27 vehicles es van vendre a Cuba el 1998.",
   "speed": null,
   "length": null,
   "cars": 3,
   "formation": "Motor 409 + remolc 809 + motor 507",
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": null,
   "gauge": "1.435 mm",
   "power": null,
   "voltage": null,
   "note": "Unitat elèctrica de postguerra dissenyada als tallers de Sarrià, en servei entre 1944 i 1996; el nom li ve dels colors i dels fars frontals. Restaurada per FGC, torna a circular com a tren turístic des del maig de 2023 i és Bé Cultural d'Interès Nacional.",
   "sources": [
    "https://turistren.cat/en/trains/granota-train/history-of-the-granota-train/",
    "https://transparencia.fgc.cat/es/novedades/noticias/ferrocarrils-posa-en-circulacio-lhistoric-tren-granota-a-la-linia-barcelona-valles44134/20230507_np_tren_granota_.pdf/@@download/file/document.pdf",
    "https://www.urban-transport-magazine.com/en/la-granota-a-new-service-offered-by-fgc/",
    "https://turistren.cat/en/the-tren-granota-is-running-again-six-opportunities-to-travel-back-in-time-this-season/"
   ],
   "unverified": [
    "speed",
    "length",
    "doors",
    "seats",
    "capacity",
    "power",
    "voltage"
   ],
   "sprites": [
    [
     175,
     909,
     77,
     113
    ]
   ]
  },
  {
   "key": "ax",
   "label": "AX",
   "name": "FGC automotors de cremallera sèrie A (A5–A8, A10–A11) del Cremallera de Núria",
   "nick": null,
   "status": "present",
   "operators": [
    "FGC"
   ],
   "services": [
    "Cremallera de Núria"
   ],
   "lines": [
    "Ribes Enllaç – Ribes Vila – Queralbs – Vall de Núria (12,5 km)"
   ],
   "type": "cremallera",
   "makers": [
    "SLM",
    "BBC",
    "MTM",
    "Stadler Rail"
   ],
   "built": "1985 (A5–A8); 2003 (A10–A11, Stadler GTW 2/6)",
   "since": 1985,
   "until": null,
   "fleet": null,
   "fleetNote": "A5–A8 (1985, renovats 2007–2008) i A10–A11 (Stadler, 2003); l'A10 es va traslladar a Montserrat el 2020 i està previst que l'A11 també hi vagi.",
   "speed": null,
   "length": null,
   "cars": null,
   "formation": "A5–A8: unitats de 2 o 3 cossos (M-M o M-R-M); A10–A11: GTW articulat Rc-M-Rc",
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": null,
   "gauge": "1.000 mm",
   "power": null,
   "voltage": "1.500 V CC",
   "note": "Els automotors de la sèrie A cobreixen el cremallera de Núria, obert el 1931; la foto de referència dels A10-A11 a Núria mostra la lliurea blava i blanca. Identificació deduïda de l'etiqueta i els colors del dibuix.",
   "sources": [
    "https://ca.wikipedia.org/wiki/Cremallera_de_N%C3%BAria",
    "https://en.wikipedia.org/wiki/Vall_de_N%C3%BAria_Rack_Railway",
    "https://commons.wikimedia.org/wiki/File:Automotor_FGC_A10-11_N%C3%BAria.jpg"
   ],
   "unverified": [
    "nick",
    "fleet",
    "speed",
    "length",
    "cars",
    "doors",
    "seats",
    "capacity",
    "power"
   ],
   "sprites": [
    [
     328,
     909,
     77,
     113
    ]
   ]
  },
  {
   "key": "amx",
   "label": "AMX",
   "name": "FGC automotors de cremallera AM1–AM5 (Stadler GTW 2/6) del Cremallera de Montserrat",
   "nick": null,
   "status": "present",
   "operators": [
    "FGC"
   ],
   "services": [
    "Cremallera de Montserrat"
   ],
   "lines": [
    "Monistrol de Montserrat – Monistrol Vila – Montserrat (monestir), ~5 km"
   ],
   "type": "cremallera",
   "makers": [
    "Stadler Rail"
   ],
   "built": "2002",
   "since": 2003,
   "until": null,
   "fleet": 5,
   "fleetNote": "AM1–AM5 (El Cavall Bernat, Sant Jeroni, El Montgròs, Els Flautats, Les Agulles) més l'A10 'La Roca Foradada', vingut de Núria el 2020 i repintat amb els colors de Montserrat.",
   "speed": 45,
   "length": null,
   "cars": 3,
   "formation": "GTW 2/6 articulat Rc-M-Rc (mòdul motor central)",
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": 200,
   "gauge": "1.000 mm",
   "power": null,
   "voltage": "1.500 V CC",
   "note": "Automotors verds de pis baix que fan el cremallera de Montserrat des de la reobertura del 2003 (la línia original va funcionar de 1892 a 1957). Circulen a 45 km/h en adherència i a 30 km/h en el tram de cremallera.",
   "sources": [
    "https://ca.wikipedia.org/wiki/Cremallera_de_Montserrat",
    "https://en.wikipedia.org/wiki/Montserrat_Rack_Railway",
    "https://commons.wikimedia.org/wiki/Category:FGC_Class_AM1"
   ],
   "unverified": [
    "nick",
    "length",
    "doors",
    "seats",
    "power"
   ],
   "sprites": [
    [
     481,
     909,
     78,
     113
    ]
   ]
  },
  {
   "key": "gelida",
   "label": "GELIDA",
   "name": "Funicular de Gelida",
   "nick": null,
   "status": "heritage",
   "operators": [
    "FGC (FGC Turisme / Turistren)"
   ],
   "services": [
    "Funicular de Gelida (fora de servei des del maig de 2023; bus substitutori)"
   ],
   "lines": [
    "Gelida (estació de Rodalies) – Gelida Baixador – Gelida Superior (884 m)"
   ],
   "type": "funicular",
   "makers": [
    "Estrada (Barcelona)"
   ],
   "built": "1924",
   "since": 1924,
   "until": null,
   "fleet": 2,
   "fleetNote": "Dos cotxes; carrosseries de fusta refetes el 1981-82 als tallers d'FGC de Martorell i bastidors nous el 2017-2019.",
   "speed": 9,
   "length": null,
   "cars": 1,
   "formation": "Dos cotxes de funicular de via única amb encreuament",
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": 50,
   "gauge": "1.000 mm",
   "power": null,
   "voltage": null,
   "note": "Funicular inaugurat l'1 de novembre de 1924 que uneix l'estació amb el nucli de Gelida; des del 2012 feia servei turístic de cap de setmana. Tancat per avaria des del maig de 2023; FGC ha licitat les obres i preveu reobrir-lo l'estiu de 2027.",
   "sources": [
    "https://en.wikipedia.org/wiki/Gelida_Funicular",
    "https://transparencia.fgc.cat/es/novedades/noticias/paneque-teniu-el-compromis-del-govern-de-catalunya-amb-el-funicular-de-gelida-i-hi-invertirem-4-milions-perque-torni-a-funcionar50176/20241109_np_centenari_funicular_gelida.pdf",
    "https://en.ara.cat/society/ferrocarrils-puts-the-works-for-the-gelida-funicular-out-to-tender-that-it-will-be-operational-again-in-the-summer-of-2027_25_5545623.html",
    "https://www.fgc.cat/llibres/pdf/22_cent_anys_funicular_gelida.pdf"
   ],
   "unverified": [
    "nick",
    "length",
    "doors",
    "seats",
    "power",
    "voltage"
   ],
   "sprites": [
    [
     643,
     936,
     59,
     86
    ]
   ]
  },
  {
   "key": "fgcv",
   "label": "FGCV",
   "name": "Funicular de Vallvidrera",
   "nick": null,
   "status": "present",
   "operators": [
    "FGC"
   ],
   "services": [
    "Funicular de Vallvidrera (integrat a la tarifa ATM, zona 1)"
   ],
   "lines": [
    "Vallvidrera Inferior (Peu del Funicular, S1/S2) – Carretera de les Aigües – Vallvidrera Superior (736 m)"
   ],
   "type": "funicular",
   "makers": [
    "Gangloff (Berna)"
   ],
   "built": "1998",
   "since": 1998,
   "until": null,
   "fleet": 2,
   "fleetNote": "Línia oberta el 1906; vehicles renovats el 1981 i de nou el 1998 amb la reforma integral.",
   "speed": 18,
   "length": null,
   "cars": 1,
   "formation": "Dos cotxes automàtics, portes d'andana",
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": 50,
   "gauge": "1.000 mm",
   "power": "160 kW (motor de tracció)",
   "voltage": null,
   "note": "Funicular obert el 24 d'octubre de 1906 i gestionat per FGC des del 1979; el 1998 es va reconstruir del tot i es va automatitzar. Connecta l'estació de Peu del Funicular de la línia Barcelona-Vallès amb Vallvidrera.",
   "sources": [
    "https://ca.wikipedia.org/wiki/Funicular_de_Vallvidrera",
    "https://en.wikipedia.org/wiki/Vallvidrera_Funicular"
   ],
   "unverified": [
    "nick",
    "length",
    "doors",
    "seats",
    "voltage",
    "makers (només Wikipedia EN; bases especialitzades citen Von Roll o Doppelmayr per a la instal·lació)"
   ],
   "sprites": [
    [
     792,
     932,
     68,
     90
    ]
   ]
  },
  {
   "key": "fm",
   "label": "FM",
   "name": "Funicular de Montjuïc",
   "nick": null,
   "status": "present",
   "operators": [
    "TMB"
   ],
   "services": [
    "Funicular de Montjuïc (integrat a la xarxa de metro)"
   ],
   "lines": [
    "Paral·lel (L2/L3) – Parc de Montjuïc (759 m)"
   ],
   "type": "funicular",
   "makers": null,
   "built": "1992",
   "since": 1992,
   "until": null,
   "fleet": 2,
   "fleetNote": "Dos trens de 3 cotxes; línia original del 1928, reconstruïda del 1991 al 1992.",
   "speed": 36,
   "length": null,
   "cars": 3,
   "formation": "Tren de 3 cotxes",
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": 400,
   "gauge": "1.200 mm",
   "power": null,
   "voltage": null,
   "note": "Inaugurat el 24 d'octubre de 1928 per a l'Exposició de 1929 i reobert amb trens nous el 24 de juny de 1992 per als Jocs Olímpics; puja en uns dos minuts. Va estar tancat per obres de l'octubre de 2025 a l'abril de 2026.",
   "sources": [
    "https://ca.wikipedia.org/wiki/Funicular_de_Montju%C3%AFc",
    "https://noticies.tmb.cat/historia/25-anys-dun-altre-equipament-olimpic-nou-funicular-de-montjuic",
    "https://www.barcelona.cat/en/conocebcn/pics/el-funicular-de-montjuic-92086009152"
   ],
   "unverified": [
    "nick",
    "makers",
    "length",
    "doors",
    "seats",
    "power",
    "voltage"
   ],
   "sprites": [
    [
     948,
     931,
     61,
     91
    ]
   ]
  },
  {
   "key": "ft",
   "label": "FT",
   "name": "Funicular del Tibidabo – vehicles 'Cuca de Llum'",
   "nick": "Cuca de Llum",
   "status": "present",
   "operators": [
    "B:SM"
   ],
   "services": [
    "Funicular del Tibidabo"
   ],
   "lines": [
    "Plaça del Doctor Andreu – Tibidabo (parc d'atraccions), ~1,1 km"
   ],
   "type": "funicular",
   "makers": [
    "Leitner"
   ],
   "built": "2021",
   "since": 2021,
   "until": null,
   "fleet": 2,
   "fleetNote": "Línia oberta el 1901; els vehicles metàl·lics de 1958 van funcionar fins al 15 de setembre de 2019.",
   "speed": 36,
   "length": null,
   "cars": 1,
   "formation": "Dos vehicles articulats automàtics",
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": 252,
   "gauge": null,
   "power": null,
   "voltage": null,
   "note": "Funicular obert el 1901, el primer de Catalunya; després d'una reforma de 2019-2021 funciona des del 12 de juny de 2021 amb dos vehicles nous de Leitner anomenats 'Cuca de Llum'.",
   "sources": [
    "https://ca.wikipedia.org/wiki/Funicular_del_Tibidabo",
    "https://en.wikipedia.org/wiki/Tibidabo_Funicular",
    "https://www.railwaygazette.com/monorail-and-peoplemover/barcelonas-tibidabo-funicular-becomes-firefly/59366.article",
    "https://noticies.tmb.cat/transport/cuca-de-llum-nou-funicular-que-potencia-lacces-tibidabo-transport-public"
   ],
   "unverified": [
    "length",
    "doors",
    "seats",
    "gauge (1.000 mm segons Viquipèdia CA; 1.400 mm per a la via nova segons Wikipedia EN)",
    "power",
    "voltage"
   ],
   "sprites": [
    [
     1101,
     936,
     61,
     86
    ]
   ]
  },
  {
   "key": "centenari",
   "label": "CENTENARI",
   "name": "Locomotora de vapor 'Mataró' (rèplica de 1948) – Tren del Centenari",
   "nick": "Mataró",
   "status": "heritage",
   "operators": [
    "Museu del Ferrocarril de Catalunya (Fundación de los Ferrocarriles Españoles)"
   ],
   "services": [
    "Exposició i activitats commemoratives"
   ],
   "lines": [
    "Museu del Ferrocarril de Catalunya, Vilanova i la Geltrú"
   ],
   "type": "locomotora",
   "makers": [
    "La Maquinista Terrestre y Marítima"
   ],
   "built": "1948",
   "since": 1948,
   "until": null,
   "fleet": 1,
   "fleetNote": "Rèplica única de la 'Mataró' de 1848 (Jones & Potts), acompanyada de tres cotxes rèplica de 1a, 2a i 3a classe.",
   "speed": 40,
   "length": 11.73,
   "cars": null,
   "formation": "Locomotora 1-1-1 amb ténder + 3 cotxes de viatgers d'època (Tren del Centenari)",
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": null,
   "gauge": "1.668 mm",
   "power": null,
   "voltage": null,
   "note": "Rèplica de la locomotora que va inaugurar el ferrocarril Barcelona–Mataró el 1848, construïda per La Maquinista el 1948 per al centenari del ferrocarril. Es conserva al Museu del Ferrocarril de Catalunya, a Vilanova i la Geltrú.",
   "sources": [
    "https://museudelferrocarril.org/pdf/DosierHistorico_LocomotraMataro.pdf",
    "https://ffe.es/175Ferrocarril/pdf/LocomotoraMataro_VLibre_688.pdf",
    "https://en.wikipedia.org/wiki/Railway_Museum_of_Catalonia"
   ],
   "unverified": [
    "doors",
    "seats",
    "capacity",
    "power",
    "until (no va tenir servei comercial regular)"
   ],
   "sprites": [
    [
     1255,
     918,
     60,
     104
    ]
   ]
  },
  {
   "key": "llacs",
   "label": "LLACS",
   "name": "Locomotores dièsel Renfe 10800 / sèrie 308 (10817 i 10820) del Tren dels Llacs",
   "nick": null,
   "status": "heritage",
   "operators": [
    "FGC (FGC Turisme / Turistren)"
   ],
   "services": [
    "Tren dels Llacs històric"
   ],
   "lines": [
    "Lleida – Balaguer – La Pobla de Segur (~89 km)"
   ],
   "type": "locomotora",
   "makers": [
    "General Electric",
    "Babcock & Wilcox"
   ],
   "built": "1968",
   "since": 2009,
   "until": null,
   "fleet": 2,
   "fleetNote": "Locomotores 10817 i 10820 (ex-308.017 i 308.020) que remolquen cotxes Renfe de la sèrie 6000 de 1968, amb furgó postal i cotxe bar.",
   "speed": 120,
   "length": 12.935,
   "cars": null,
   "formation": "Locomotora dièsel + cotxes històrics sèrie 6000",
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": null,
   "gauge": "1.668 mm",
   "power": "520 kW",
   "voltage": null,
   "note": "Tren turístic històric que FGC fa circular des del 2009 entre Lleida i La Pobla de Segur, passant per 40 túnels, 75 ponts i quatre embassaments. El remolquen locomotores dièsel de finals dels anys seixanta de l'antiga sèrie Renfe 10800 (308).",
   "sources": [
    "https://es.wikipedia.org/wiki/Serie_308_de_Renfe",
    "https://www.eldiario.es/viajes/tren-historico-catalunya-une-lleida-pirineo-desfiladeros-montanas_1_13162690.html",
    "https://turistren.cat/en/tren-llacs-closes-seventeenth-season/",
    "https://www.railpictures.net/photo/343142"
   ],
   "unverified": [
    "nick",
    "until (fi del servei regular a Renfe)",
    "doors",
    "seats",
    "capacity"
   ],
   "sprites": [
    [
     1399,
     918,
     78,
     104
    ]
   ]
  },
  {
   "key": "ciment",
   "label": "CIMENT",
   "name": "Locomotora dièsel Schöma CFL-150 DCL del Tren del Ciment",
   "nick": null,
   "status": "present",
   "operators": [
    "FGC (FGC Turisme / Turistren)"
   ],
   "services": [
    "Tren del Ciment (Ferrocarril Turístic de l'Alt Llobregat)"
   ],
   "lines": [
    "La Pobla de Lillet – La Pobla Centre – Jardins Artigas – Museu del Ciment (Castellar de n'Hug), 3,5 km"
   ],
   "type": "turistic",
   "makers": [
    "Schöma"
   ],
   "built": null,
   "since": 2005,
   "until": null,
   "fleet": null,
   "fleetNote": null,
   "speed": null,
   "length": null,
   "cars": 4,
   "formation": "Locomotora dièsel verda + 4 cotxes de 25 places",
   "doors": null,
   "deck": 1,
   "seats": null,
   "capacity": null,
   "gauge": "600 mm",
   "power": null,
   "voltage": null,
   "note": "Tren turístic de via estreta que recupera part del traçat de l'antic ramal de la fàbrica Asland (1904-1963); funciona com a servei turístic des de juliol de 2005. La remolca una locomotora dièsel Schöma de color verd, no pas una màquina de vapor.",
   "sources": [
    "https://ca.wikipedia.org/wiki/Ferrocarril_Tur%C3%ADstic_de_l%27Alt_Llobregat",
    "https://turistren.cat/en/trains/tren-del-ciment/discover-the-tren-del-ciment/",
    "https://www.railpictures.net/photo/859046",
    "https://commons.wikimedia.org/wiki/File:%22Tren_del_Ciment%22_(SCH%C3%96MA).jpg"
   ],
   "unverified": [
    "nick",
    "built",
    "fleet",
    "speed",
    "length",
    "doors",
    "seats",
    "capacity",
    "power"
   ],
   "sprites": [
    [
     1561,
     914,
     59,
     108
    ]
   ]
  }
 ]
};
