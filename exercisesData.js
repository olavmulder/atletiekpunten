/*
 * =====================================================================
 *  OEFENINGEN-DATABASE
 * =====================================================================
 *  Nieuwe oefening toevoegen = een nieuw blok kopiëren in EXERCISES
 *  (onderaan), invullen, opslaan, committen en pushen. Meer hoeft niet.
 *
 *  Velden per oefening:
 *    id            uniek, kleine letters, geen spaties (bijv. "a-skip")
 *    naam          titel van de oefening
 *    categorie     één van de keys uit CATEGORIES hieronder
 *    onderdelen    lijst met keys uit EVENT_GROUPS (voor welke onderdelen)
 *    doel          functie / doel van de oefening (tekst)
 *    materiaal     lijst, [] als er niets nodig is
 *    variaties     lijst (makkelijker / moeilijker / andere uitvoering)
 *    coaching      lijst met coachingpunten
 *    niveau        optioneel: "Basis", "Gevorderd" of "Alle niveaus"
 *    resources     lijst met { type, url, titel }
 *                    type "link"  -> gewone link (website, PDF)
 *                    type "video" -> YouTube/Vimeo-link (opent in nieuw tabblad)
 *                    type "image" -> foto/schema, wordt in de oefening getoond
 *                  Voor afbeeldingen: zet het bestand in img/oefeningen/
 *                  en gebruik url: "img/oefeningen/naam.jpg"
 *
 *  Nieuwe categorie of onderdeel nodig? Voeg het toe in CATEGORIES
 *  of EVENT_GROUPS hieronder.
 * =====================================================================
 */

const CATEGORIES = {
  mobiliteit:   { label: "Mobiliteit",   icon: "🧘", kleur: "info" },
  plyometrics:  { label: "Plyometrics",  icon: "🦘", kleur: "warning" },
  explosiviteit:{ label: "Explosiviteit",icon: "💥", kleur: "danger" },
  snelheid:     { label: "Snelheid",     icon: "⚡", kleur: "success" },
  kracht:       { label: "Kracht",       icon: "🏋️", kleur: "dark" },
  techniek:     { label: "Techniek",     icon: "🎯", kleur: "primary" },
  cues:         { label: "Cue's",         icon: "💬", kleur: "secondary" },
  loopscholing: { label: "Loopscholing",  icon: "🏃", kleur: "success" },
};

const EVENT_GROUPS = {
  algemeen:  "Algemeen",
  sprint:    "Sprint",
  horden:    "Horden",
  middenafstand: "Middenafstand",
  hoog:      "Hoogspringen",
  ver:       "Verspringen",
  polsstok:  "Polsstok",
  kogel:     "Kogelstoten",
  discus:    "Discuswerpen",
  speer:     "Speer/Bal",
};

const EXERCISES = [
  {
    id: "a-skip",
    naam: "A-skip",
    categorie: "loopscholing",
    onderdelen: ["sprint", "horden", "algemeen"],
    doel: "Aanleren van een actieve, hoge knieheffing en snelle voetplaatsing onder het lichaam. Basis voor een goede sprintactie.",
    materiaal: ["Lijn of kegels voor 20 m"],
    variaties: [
      "Makkelijker: A-march (wandelend, voet voor voet)",
      "Moeilijker: A-run (hoger tempo, voorwaartse beweging)",
      "Met armactie alleen (zonder benen), daarna combineren",
    ],
    coaching: [
      "Lang en rechtop, borst vooruit",
      "Knie hoog, voet in dorsiflexie (teen omhoog)",
      "Voet landt onder de heup op de bal van de voet",
      "Armen 90° en actief, in tegenfase met de benen",
    ],
    niveau: "Basis",
    resources: [],
  },
  {
    id: "hordenzit",
    naam: "Hordenzit (hip mobility)",
    categorie: "mobiliteit",
    onderdelen: ["horden", "algemeen"],
    doel: "Verbeteren van de heupmobiliteit (endo- en exorotatie), belangrijk voor de aanloop en nabeen-beweging bij horden.",
    materiaal: ["Mat"],
    variaties: [
      "Statisch vasthouden (30 s per kant)",
      "Dynamisch wisselen van links naar rechts",
      "Met voorover buigen boven het voorste been",
    ],
    coaching: [
      "Rechte rug, borst omhoog",
      "Beide zitbeenderen zoveel mogelijk op de grond",
      "Rustig doorademen, niet forceren",
    ],
    niveau: "Alle niveaus",
    resources: [],
  },
  {
    id: "enkelhoppen",
    naam: "Enkelhoppen",
    categorie: "plyometrics",
    onderdelen: ["sprint", "horden", "hoog", "ver", "algemeen"],
    doel: "Ontwikkelen van de reactieve kracht en stijfheid van enkel en kuit. Korte grondcontacttijd leren.",
    materiaal: ["Geen"],
    variaties: [
      "Op twee benen → op één been",
      "Voorwaarts bewegend over 10–20 m",
      "Met ritmewissel (2 links, 2 rechts)",
    ],
    coaching: [
      "Hielen raken de grond niet",
      "Knieën vrijwel gestrekt, beweging komt uit de enkel",
      "Zo kort mogelijk contact, zo hoog mogelijk terug",
      "Rechtop blijven, blik vooruit",
    ],
    niveau: "Basis",
    resources: [],
  },
  {
    id: "horden-hoppen",
    naam: "Hordenhoppen (tweebenig)",
    categorie: "plyometrics",
    onderdelen: ["algemeen", "hoog", "ver"],
    doel: "Ontwikkelen van sprongkracht en coördinatie door opeenvolgende sprongen over lage horden.",
    materiaal: ["4–6 Lage horden of minihorden (15–30 cm)", "Mat of gras"],
    variaties: [
      "Makkelijker: lagere hoogte of afstand verkleinen",
      "Moeilijker: éénbenig, of horden steeds iets hoger",
      "Na laatste horde meteen een sprint of sprong",
    ],
    coaching: [
      "Armen actief mee voor de sprong",
      "Zacht en stil landen",
      "Direct terugveren, niet blijven hangen in de landing",
    ],
    niveau: "Gevorderd",
    resources: [],
  },
  {
    id: "kogelstoot-achterwaarts",
    naam: "Medicijnbal achterwaarts over de kop",
    categorie: "explosiviteit",
    onderdelen: ["kogel", "discus", "speer", "algemeen"],
    doel: "Ontwikkelen van explosieve heup- en beenstrekking en coördinatie van het hele lichaam.",
    materiaal: ["Medicijnbal (2–3 kg voor U14)", "Open grasveld of sporthal"],
    variaties: [
      "Voorwaarts onderhands (zelfde beweging, andere richting)",
      "Met aanloop of stap",
      "Als wedstrijdje: wie gooit het verst",
    ],
    coaching: [
      "Begin in een diepe squat, bal tussen de benen",
      "Strek heupen, knieën en enkels explosief",
      "Armen volgen pas als de benen strekken",
      "Kijk omhoog en achterwaarts",
    ],
    niveau: "Basis",
    resources: [],
  },
  {
    id: "sprint-start-10m",
    naam: "Startsprint 10 m (staande start)",
    categorie: "explosiviteit",
    onderdelen: ["sprint"],
    doel: "Trainen van de eerste versnelling met een krachtige afzet en voorovergebogen houding.",
    materiaal: ["Kegels", "Eventueel stopwatch of lichtcellen"],
    variaties: [
      "Staande start → hurkstart → startblokken",
      "Start vanuit liggen (buik of rug) voor reactie",
      "Met weerstand (sleepbandje of lichte slee)",
    ],
    coaching: [
      "Eerste stappen laag en lang duwen, niet direct rechtop",
      "Voorste knie en achterste hiel in één lijn bij de afzet",
      "Armen krachtig, hoofd in verlengde van de rug",
      "Pas na 8–10 m geleidelijk rechtop",
    ],
    niveau: "Alle niveaus",
    resources: [],
  },
  {
    id: "heupcirkels",
    naam: "Heupcirkels (hip circles)",
    categorie: "mobiliteit",
    onderdelen: ["algemeen", "horden", "sprint"],
    doel: "Opwarmen en mobiliseren van de heupen in alle bewegingsrichtingen.",
    materiaal: ["Geen"],
    variaties: [
      "Staand naast een steun, been grote cirkels voorwaarts/achterwaarts",
      "In kruipstand (fire hydrants)",
    ],
    coaching: [
      "Romp stabiel houden, alleen het been beweegt",
      "Cirkel zo groot mogelijk maar zonder compensatie in de rug",
      "8–10 Per richting per been",
    ],
    niveau: "Alle niveaus",
    resources: [],
  },
  {
    id: "squat",
    naam: "Squat met eigen lichaamsgewicht",
    categorie: "kracht",
    onderdelen: ["algemeen"],
    doel: "Basiskracht van benen en core opbouwen en leren een goede kniebuiging te maken.",
    materiaal: ["Geen (later eventueel halter of kettlebell)"],
    variaties: [
      "Goblet squat met kettlebell/medicijnbal",
      "Op één been naar een bankje (box squat)",
      "Jump squat voor explosiviteit",
    ],
    coaching: [
      "Voeten op heupbreedte, tenen licht naar buiten",
      "Knieën volgen de richting van de tenen",
      "Rug recht, borst omhoog",
      "Gewicht op de hele voet, hielen blijven op de grond",
    ],
    niveau: "Basis",
    resources: [],
  },
  {
  "id": "x-afstand-in-x-richting",
  "naam": "X afstand in x richting",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Raise, harstlag omhoog, lichmaastemperatuur omhoog etc.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "palen-tikken",
  "naam": "Palen tikken",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Raise, harstlag omhoog, lichmaastemperatuur omhoog etc.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "dobbel-steen",
  "naam": "Dobbel steen",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Raise, harstlag omhoog, lichmaastemperatuur omhoog etc.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stofzuiger",
  "naam": "Stofzuiger",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Raise, harstlag omhoog, lichmaastemperatuur omhoog etc.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kaarttrekken",
  "naam": "Kaarttrekken",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Raise, harstlag omhoog, lichmaastemperatuur omhoog etc.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "joggen-draaien",
  "naam": "Joggen + draaien",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Raise, harstlag omhoog, lichmaastemperatuur omhoog etc.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "easy-skippings-etc",
  "naam": "Easy skippings etc",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Raise, harstlag omhoog, lichmaastemperatuur omhoog etc. + specifieke loopscholing",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "zigzag-doorelkaar",
  "naam": "Zigzag doorelkaar",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Raise, harstlag omhoog, lichmaastemperatuur omhoog etc. beetje coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "vierkant-sprint",
  "naam": "Vierkant sprint",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Ren rondje om vierkant, bij jou pion naar binnen naar het midden. Wie is als eerste in het midden?",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "in-drie-tal-oefeningen-doen-over-een-stuk-van-10m",
  "naam": "In drie tal oefeningen doen over een stuk van 10m",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Raise, activate & mobilise, aeroob door korte wacht tijd",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Doe kracht, coordinatie(ritmes etc), statbiliteit, mobiliteit, plyo reactiviteit."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "elke-atleet-krijg-drie-pionnen",
  "naam": "Elke atleet krijg drie pionnen",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Raise, activate & mobilise, aeroob door korte wacht tijd",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "— Raise",
    "Trippeling, vooruit achteruit skippings slalom .",
    "Over kruis skippings",
    "— Activate",
    "Plyo, hink stil squat sprongen.",
    "SL squat. 123 skip stil.",
    "— Mobiliseren",
    "Crawls & deep range squats.",
    "Lat leg raise vanaf op 1 been staan"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hoepels-in-raster",
  "naam": "Hoepels in raster",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Raise, activate & mobilise.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "--Raise: trippeling skipping en huppel.",
    "Heen en weer skipping high five bij elkaar tegen komen",
    "--Activate: bunny hup varianten, squats, pushup's",
    "--Mobiliseren: crawls",
    "--"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "trappen",
  "naam": "Trappen",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Raise, activate & mobilise.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Gebruiken voor frequentie, vooruit zijwaarts ritmes, achteruit trippeling.",
    "Hink stil, squat sprongen etc. 1 benig skips"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "estafette-treintje-inc-loopscholing",
  "naam": "Estafette treintje inc loopscholing",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Treintje; bunny, skippings, scharen, fast legs etc, open sluit, borst crawl, deed bug, SL squat, hink stil, kikkersprong. Combineer snelheid in treintje met reactie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "in-drietal-2-doen-kracht-1-doet-8tje-rondom-de-andere-twee",
  "naam": "In drietal; 2 doen kracht, 1 doet 8’tje rondom de andere twee",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Raise, activate & mobilise.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "medbal-mijnen-veld",
  "naam": "Medbal mijnen veld",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Algemene atletische ontwikkeling",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "heen-terug-en-bij-terugkomst-oefening",
  "naam": "Heen terug en bij terugkomst oefening",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Algemene atletische ontwikkeling",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "matjes-op-plek-in-een-vierkant",
  "naam": "Matjes op plek in een vierkant",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Algemene atletische ontwikkeling",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/VEUr7o_noSQ?si=9fFOwO8hdOkl-2dv"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/VEUr7o_noSQ?si=9fFOwO8hdOkl-2dv",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "2-rijen-van-matjes-of-op-gras-en-dan-de-matjes-verplaatsen-voor-pionnen",
  "naam": "2 Rijen van matjes of op gras en dan de matjes verplaatsen voor pionnen;",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Algemene atletische ontwikkeling",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hoepel-of-fietsband-in-een-vierkant-tegen-elkaar-aan-met-zn-tweeen-in-een-vierkant-oefeningen-doen",
  "naam": "Hoepel of fietsband in een vierkant tegen elkaar aan. Met z’n tweeën in een vierkant oefeningen doen.",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Algemene atletische ontwikkeling",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/xwOO_fXu9vY?si=78vWQ1MD-12WNTIG"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/xwOO_fXu9vY?si=78vWQ1MD-12WNTIG",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "kracht-coordinatie-met-hekjes-en-medicine-bal",
  "naam": "Kracht & coördinatie met hekjes en medicine bal",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Algemene atletische ontwikkeling",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "blokken-plaaten-in-vierkant-aan-elkaar-gesloten-met-gaten-in-de-hoeken",
  "naam": "Blokken/ plaaten in vierkant aan elkaar gesloten met gaten in de hoeken",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Algemene atletische ontwikkeling",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/6sZbd3-aJqY?si=w0pDubRYJdci8qrP"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/6sZbd3-aJqY?si=w0pDubRYJdci8qrP",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "op-de-grote-blokken-platen-in-een-rij-met-gaten-er-tussen",
  "naam": "Op de grote blokken/platen in een rij met gaten er tussen;",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Algemene atletische ontwikkeling",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/XQPPTv1e2vY?si=CM87ehRaYCzJ4NF6"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/XQPPTv1e2vY?si=CM87ehRaYCzJ4NF6",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "breede-verhoging-zoals-step-up-of-dubbele-bank-met-een-gat-er-tussen-dus-twee-setjes",
  "naam": "Breede verhoging zoals step-up of dubbele bank. Met een gat er tussen. Dus twee setjes",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Algemene atletische ontwikkeling",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/WcTsVB8LxVA?si=aYJZ_lOv1Jd0-VnM"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/WcTsVB8LxVA?si=aYJZ_lOv1Jd0-VnM",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "hekjes",
  "naam": "Hekjes",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Algemene atletische ontwikkeling",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/Uylpay8_vfg"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/Uylpay8_vfg",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "iedere-atleet-4-pionnen-geven",
  "naam": "Iedere atleet 4 pionnen geven",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Algemene atletische ontwikkeling",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/IkxEGzzwGCA?si=6OxGhLcfIHBFqQEQ"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/IkxEGzzwGCA?si=6OxGhLcfIHBFqQEQ",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "tennisbal",
  "naam": "Tennisbal",
  "categorie": "loopscholing",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Algemene atletische ontwikkeling",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/FkeoG-x9VPI?si=f0EZn4aWXyKZKtVs",
    "&",
    "https://youtu.be/Tkaa_BV-QgI?si=MUBHNvUTFtOu6eL9"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/FkeoG-x9VPI?si=f0EZn4aWXyKZKtVs",
      "titel": "Video voorbeeld"
    },
    {
      "type": "video",
      "url": "https://youtu.be/Tkaa_BV-QgI?si=MUBHNvUTFtOu6eL9",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "tweetal-kracht-balans-hekjes-loopscholing-heen-en-weer",
  "naam": "Tweetal kracht/balans + hekjes loopscholing heen en weer",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Algemene atletische ontwikkeling",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/eds0weQIeSs?si=68zG-JNiJA3NJ2aL"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/eds0weQIeSs?si=68zG-JNiJA3NJ2aL",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "horde-tuin",
  "naam": "Horde tuin",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Algemene atletische ontwikkeling met na druk op ritme & mobiliteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/0LOr3occKek?si=AEFowrCLBske_1XP"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/0LOr3occKek?si=AEFowrCLBske_1XP",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "5-gele-hekjes-op-6-ft-achter-elkaar-in-vier-vijf-banen-naast-elkaar",
  "naam": "5 Gele hekjes op 6 ft achter elkaar in vier/vijf banen naast elkaar",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Dribbel vooruit, rondje om hekje en door naar volgende. \nSla lom in breedte: trippeling vooruit achteruit. Aansluit ps. Huppel. Etc.\n2/3 ft tussen elk geel hekje. Andere baan terug\nKniehef , a-switch andere baan terug.\nExtra: Bij de baan terug, begin de ander. Als je elkaar tegen kom, high five. \nBunny hup en hink 2ft per vak(niet terug)\nCrawls, uitvalspas varianten in de breedte richting slalom. \nSL squat, vliegtuig in elk vakje voor paar keer per vak\nHeen en weer sprint",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/jUdHJfMb4t0?si=dv9dTiCo0g6TZoKK"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/jUdHJfMb4t0?si=dv9dTiCo0g6TZoKK",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "hoepels-neerleg-estafette",
  "naam": "Hoepels neerleg estafette",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "IN twee teams. Kan met trippeling, twee voet per vak, kniehef, hakken bil, (ook zijwaarts), hink, bunny, squat spong, plank walk",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtube.com/shorts/uJBCZE1oHLU?si=1Tf0ne-TkqOIIWQ9"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtube.com/shorts/uJBCZE1oHLU?si=1Tf0ne-TkqOIIWQ9",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "elke-atleet-1-of-twee-hoepels",
  "naam": "Elke atleet 1 of twee hoepels",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Allerlei frequenties oefeningen, zoals ladder, plyo, kracht push-up varianten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://www.instagram.com/p/DPhalKXiAoH/?img_index=11&igsh=MTgxcWdmOXpwdjFkcQ=="
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.instagram.com/p/DPhalKXiAoH/?img_index=11&igsh=MTgxcWdmOXpwdjFkcQ==",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "spring-warming-up-v1-met-hekjes-op-3-m",
  "naam": "Spring warming up v1 met hekjes op 3 m",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Hekjes op 3meter, ieder bij een hekje met 1 er tussen. \nOefeningen: \ntrippeling kniehef, aap loop in achtje\nzijwaarts aansluit/vooruit&achteruit dribbel tussen hekjes bunny/hink over en terug over hekje \nop de plek; split springen over hekje, double feet mountain climbers",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/iizFjXxG0Vk?si=Q0iDqNonVROjHZly"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/iizFjXxG0Vk?si=Q0iDqNonVROjHZly",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "spring-warming-up-v2-met-kracht",
  "naam": "Spring warming up v2 met kracht",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Rij van atleten in plank, Side plank, backplank, buik lig&rig hol, andere atleet gaan: bunny hup, hink, galop afzet met 1 of 2 passen er tussen.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/zs_7cgPBzBc?si=tnxw3ATiiH8upd5k"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/zs_7cgPBzBc?si=tnxw3ATiiH8upd5k",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "kracht-balans-met-medballen",
  "naam": "Kracht balans met medballen",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Iedereen een medbal. \n-- Over gooien op 1 been in cirkel op commando. \n—Met handen op je medbal, rondje lopen. \n—4 gooien over(onder je benen), de rest rennen om cirkel. \n—In lange rij, in ligsteun/kreeft, medbal onder door rollen,achterste rent terug naar voor\n—Met Medbal heen en weer rennen. Of heen met terug zonder. Kan ook met huppel, kruispas/zijwaarts/achteruit",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/Pp-t8cVl7Jg?si=Tcd9LZida25QWGi3"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/Pp-t8cVl7Jg?si=Tcd9LZida25QWGi3",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "random-pion-gooien",
  "naam": "Random pion gooien",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Random dribbelen, Pion gooien ander pakt op",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/ZOOkEvFBI7Y?si=ufxxgM1_cDYmuAIa"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/ZOOkEvFBI7Y?si=ufxxgM1_cDYmuAIa",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "blind-lopen",
  "naam": "Blind lopen",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Wandel en dribbel met ogen dicht ander stuurt bij met commando’s, die loopt er achter",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "random-fluitbal-gooien",
  "naam": "Random fluitbal gooien",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Fluit bal naar elkaar gooien terwijl je blijft rennen, lekker random op gras.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "banken",
  "naam": "Banken",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Op op af af\nplyo->twee op, gesplitst af. \nLower body kracht-> Sl Step down. Splitsprongen. Step up sprongen. Bridge\nUpper body-> push up, op op af af, triceps dips. Handen op, over weer springen.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "lijn-op-de-baan",
  "naam": "Lijn op de baan",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Springen en balans houden over de lijn. Zowel in verticale van baan naar baan, als over de lijn. \n--hink stil met kwartslag draaien op de lijn.\n--(side)plank met sl hops over de lijn(ook omgedraaid)\n--push up twee handen links van de lijn, links en rechts, 2 rechts van de lijn\n--sit ups met handen naar de lijn(voeten ook op de lijn)\n--splitsprongen voeten op de lijn(met wissel in de lucht)\n--stop sprongen van lijn naar lijn\n--hink over de lijn(vooruit achteruit, zijwaarts)\n--hinken van lijn naar andere lijn plus stil staan(achteruit)\n--aansluit pas, kruispas, huppel(achteruit) allemaal op de lijn.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/svoc43n_M3I?si=NuIucQkrIbjoQaLR"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/svoc43n_M3I?si=NuIucQkrIbjoQaLR",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "werpen-kracht",
  "naam": "Werpen & kracht",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "--Medbal vanuit zit met gestrekte benen over hoofd werpen\n--Op 1 been gooien\n--vanaf de knieen met rechte rug.\n--vanuit splitsprong houden\n--Onder je benen door gooien\n--andere medbal stoot oefeningen\nCore / arm kracht\n--push-up met 1 hand op de bal\n--side plank / plank met medbal (rollen of handen op de bal)\n--1 voet op de bal, andere knie naar voor",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/RQdxMmMzUt8"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/RQdxMmMzUt8",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "kracht-loopscholing",
  "naam": "Kracht & loopscholing",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "--Push-up sprongen over het hekjes\n--ligsteun over het hekje stappen met handen(vooruit & zijwaarts)\n--om gekeerde ligsteun, met voeten over hekje stappen\n--DL/SL hip trust hops over het hekjes\n--side plank over het hekje\n--plank met voeten hoppen over hekje(DL/SL)\n--splitspronge over het hekje\n--uitvals pas hold met twist daarna wissel over hekje\n--bunny hup vooruit en achteruit, ook zijwaarts\n--hink stil op commando met handen gekruist op borst\n--hekje op voet vang op met ander voet\nLange rij makne van de hekjes\n--kniehef 2 voet per vak, hakken bil (miss in lekaars ritme)\n--lopen met handen Jesuz stijl, cycle kniehef achtig.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/A4Rgzks9538?si=Ulb2f97YTPuu-_pf"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kracht-balans-en-coordinatie-in-hoepel-cirkel",
  "naam": "Kracht, balans en coordinatie in hoepel cirkel",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Cirkel van hoepels.\n-- in in out out\n--schaar \n--aansluit pas 2 voet in vak\n--Kikkersprongen overslaan\n--kikkersprong + reactie omhoog\n--jumping jacks\n--hink stil + sl squat\n--Bunnies. In out kan ook\n--hinken\n--bunnies met tussen hup\n--skippings met 3 ft per vak",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtube.com/shorts/2-uWaQJzF_w?si=SJaz8iBeIVCgQe9J"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hoepels-in-cirkel",
  "naam": "Hoepels in cirkel",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Leg hoepel neer in cirkel, hoe raise, activatie(kracht, reactiviteit, power), mobiliseren en (potentiate) hier in",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "punten-tikkertje",
  "naam": "Punten tikkertje",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Raise, harstlag omhoog, lichmaastemperatuur omhoog etc. Fun, omgevings coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "tikkertje",
  "naam": "Tikkertje",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Acclereren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "twee-tal-tikkertje",
  "naam": "Twee tal tikkertje",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "2 Tikkers houden elkaars handen vast",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sloot-tikkertje",
  "naam": "Sloot tikkertje",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Springen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kreeft-tikkertje",
  "naam": "Kreeft tikkertje",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Armen en core",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "slinger-tikkertje",
  "naam": "Slinger tikkertje",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Samen werken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "60sec",
  "naam": "60Sec",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Acclereren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "chinese-muur",
  "naam": "Chinese muur",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Fun",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "lintje-pakken",
  "naam": "Lintje pakken",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Samen werken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-tikkertje",
  "naam": "Horde tikkertje",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Ritme",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "enkel-tikkertje",
  "naam": "Enkel tikkertje",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Armen en core",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "circle-tikkertje",
  "naam": "Circle tikkertje",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Reactie, accleratie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "achteruit-ren-tik-tweetal",
  "naam": "Achteruit ren tik (tweetal)",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Coordinatie & accleratie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ultimet-tikkertje",
  "naam": "Ultimet tikkertje",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Gewoon wat blokken, hekjes in het vak zetten als extra obstacel",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "medbal-werpen-en-halen",
  "naam": "Medbal werpen en halen",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Raise en werpen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "medbal-estafette",
  "naam": "Medbal estafette",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Explosiviteit benen armen & uithoudingsvermogen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "fluitbal-estaffete",
  "naam": "Fluitbal estaffete",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Bal/speer, uithoudings vermogen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "cirkel-medbal-vang-op-1been",
  "naam": "Cirkel medbal vang op 1been",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Balans door op 1 been te staan. Gooien vangen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "frisbee-overgooien-en-er-achteraan-gooien",
  "naam": "Frisbee overgooien en er achteraan gooien",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Coordinatie, uithoudingsvermogen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "medbal-stoot-sprint",
  "naam": "Medbal stoot + sprint",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Sprint, accleratie en stoot explosiviteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "medbal-vloer-is-lava",
  "naam": "Medbal vloer is lava",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Explosiviteit benen armen & uithoudingsvermogen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "medbal-lummelen",
  "naam": "Medbal lummelen",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Arm kracht",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "tennisbal-overgooien",
  "naam": "Tennisbal overgooien",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Balans coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "iemand-is-hem-niemand-is-hem",
  "naam": "Iemand is hem niemand is hem",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Werpen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "zware-bal-weggooien",
  "naam": "Zware bal weggooien",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "In tweetal; Zware bal weg gooien, omdraaien elkaars handen vast pakken en de bal van je maatje ophalen. Wie is als eerste terug?",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "handbal",
  "naam": "Handbal",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "3V3 handbal. 1/2 passen max. Daarna gooien. Scoor in horde als doel",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "tennisen-met-handen",
  "naam": "Tennisen met handen",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kikkersprong-race",
  "naam": "Kikkersprong race",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Springen & explosiviteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "steen-papier-schaar-variant",
  "naam": "Steen papier schaar variant",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Add kracht oefeningen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "springtouw",
  "naam": "Springtouw",
  "categorie": "loopscholing",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Springtouw met z’n twee /drieen in een, kniehef, in groep slingeren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "voor-uit-naar-kleur-pion-achter-uit-terug",
  "naam": "Voor uit naar kleur pion, achter uit terug",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "(De)accleraties, coördinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "excentrisch-tikkertje",
  "naam": "Excentrisch tikkertje",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "(De)accleraties, coördinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "lateraal-freeze-tikkertje",
  "naam": "Lateraal freeze tikkertje",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Zijwaarts aansluit pas rennen. Bij tik stil staan in zijwaarts lunge hold, andere bevrijden je.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "chinese-muur-in-1v1-1v2",
  "naam": "Chinese muur in 1v1 / 1v2",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "(De)accleraties, coördinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "physio-bal-ontwijken-in-twee-drietallen",
  "naam": "Physio bal ontwijken in twee/drietallen",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Terwijl je de overkant probeert te halen, ander probeer jouw te raken. Smal veld van 3m breed. - persoon gooit. Kan wel in drietallen.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "drie-op-een-rij-in-viertallen",
  "naam": "Drie op een rij in viertallen",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "(De)accleraties, coördinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "mogelijk-voor-kracht",
  "naam": "Mogelijk voor Kracht \\/",
  "categorie": "techniek",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hink-varianten-op-blotte-voeten",
  "naam": "Hink varianten op blotte voeten",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ballon-hink-omhoog-houden",
  "naam": "Ballon hink omhoog houden",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "rubics-cube-relay",
  "naam": "Rubics cube relay",
  "categorie": "snelheid",
  "onderdelen": [
    "algemeen"
  ],
  "doel": "https://www.instagram.com/reel/DQ44EseiSCG/?igsh=bjhhamptbnN0cG1s",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "a-switch-stil",
  "naam": "A-switch stil",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Snelle switch, front-side, enkel stiffness\nStabiliteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Core aanspannen, snel switchen.",
    "Voet bij je houden.",
    "Stabiliteit toevoegen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "a-switch-continues-met-tussen-hupje",
  "naam": "A switch continues met tussen hupje",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Snelle switch, front-side, enkel stiffness",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Core aanspannen, snel switchen.",
    "Voet bij je houden."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "a-switch-1-2",
  "naam": "A switch 1-2",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Snelle switch, front-side, enkel stiffness",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Core aanspannen, snel switchen.",
    "Voet bij je houden."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "skipping-1-2-3-still",
  "naam": "Skipping 1-2-3 still",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Snelle switch, front-side, enkel stiffness",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Core aanspannen, snel switchen.",
    "Voet bij je houden."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "korte-schaar",
  "naam": "Korte schaar",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Snelle switch, enkel stiffness",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Snappy naar de grond trekken.",
    "Core aanspannen, rechtop.",
    "Hak van de grond.",
    "Op de voorvoet landen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "lange-schaar",
  "naam": "Lange schaar",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Snelle switch, enkel stiffness",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Snappy naar de grond trekken.",
    "Core aanspannen, rechtop.",
    "Hak van de grond.",
    "Op de voorvoet landen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "taps",
  "naam": "Taps",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Enkel stiffness",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte en hard de grond in.",
    "Coare aanspannen, recht op",
    "Gebruik ladder om snelheid te beperken"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hink-kniehoog",
  "naam": "Hink, kniehoog,",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Enkel stiffness",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Voet actie, hak van de grond.",
    "Knie hoog houden."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hoge-kniehef",
  "naam": "Hoge kniehef",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Front-side, Snelle switch",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Voet direct naar voor brengen.",
    "Hard de grond hameren"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hoge-kniehef-op-tempo",
  "naam": "Hoge kniehef op tempo",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Front-side, Snelle switch",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Voet direct naar voor brengen.",
    "Hard de grond hameren.",
    "Behoud van grote front-side, niks gebeurt achter."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hoge-kniehef-op-tempo-met-sweeffase",
  "naam": "Hoge kniehef op tempo met sweeffase",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Front-side, Snelle switch. Moment creeren van extra zweeffase (vervanging van wickets)",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Voet direct naar voor brengen.",
    "Hard de grond hameren.",
    "Behoud van grote front-side, niks gebeurt achter."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hoge-kniehef-op-tempo-met-hoge-frequentie",
  "naam": "Hoge kniehef op tempo met hoge frequentie",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Front-side, Snelle switch. Extra nadruk op frequentie leggen (vervanging van korte wickets)",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Voet direct naar voor brengen.",
    "Hard de grond hameren.",
    "Behoud van grote front-side, niks gebeurt achter.",
    "Je mag een beetje doorzakken?"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "enkelingen",
  "naam": "Enkelingen",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Front-side, Snelle switch",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Enkel spanning en blijf goed onder lichaam de grond grijpen.",
    "Voet dorisiflexed",
    "https://youtu.be/U40Lg8dwacY"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/U40Lg8dwacY",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "over-de-kuiten",
  "naam": "Over de kuiten",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Front-side, Snelle switch",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Enkel spanning en blijf goed onder lichaam de grond grijpen.",
    "Voet dorisiflexed",
    "https://youtu.be/U40Lg8dwacY"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/U40Lg8dwacY",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "cycle-kniehef",
  "naam": "Cycle kniehef",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Front-side, Snelle switch",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Enkel spanning en blijf goed onder lichaam de grond grijpen.",
    "Voet dorisiflexed",
    "https://youtu.be/U40Lg8dwacY"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/U40Lg8dwacY",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "huppel-pendel",
  "naam": "Huppel pendel",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Front-side",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Onder lichaam grond raken.",
    "Hamer de grond hard"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "fast-legs",
  "naam": "Fast legs",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Front-side",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Onder lichaam grond raken.",
    "Hamer de grond hard"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sprinters-uitvalspas",
  "naam": "Sprinters uitvalspas",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Snelle switch, activatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Goede push of, via kont snel de voet naar voor brengen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-stand-uitvalspas-hold-arm-swing",
  "naam": "SL stand / Uitvalspas hold – arm swing",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Arm swings",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Hand tot ogen, ellebogen hoog achter",
    "Voeg partner toe die handen op schouder hoogte heeft aan de achter kant kom tot daar"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "a-march",
  "naam": "A-march",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Front-side",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Tegen het hek met incline 45* voor acceleratie houdingen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "b-skip",
  "naam": "B-skip",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Front-side",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Enkel spanning en blijf goed onder lichaam de grond grijpen."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hakken-bil-trippeling",
  "naam": "Hakken bil & trippeling",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "CNS / coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "fast-feet",
  "naam": "Fast feet",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "CNS / coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Op hoge frequentie je lichaam aansturen. kijk vooruit, armen mee met de benen.",
    "Wees geconcentreert"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "huppel-varianten",
  "naam": "Huppel varianten",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "CNS / coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "xxx-oefening-sl-vartiatie",
  "naam": "Xxx oefening – SL vartiatie",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "CNS / coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ladder-oefeningen",
  "naam": "Ladder oefeningen",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "CNS / coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "achteruit-rennen-skippings",
  "naam": "Achteruit rennen & skippings",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "CNS / coordinatie / Raise activiteit / Blessure preventie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Voeten optillen, recht lopen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "zijwaarts-laag-blijven",
  "naam": "Zijwaarts laag blijven",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "CNS / coordinatie / Raise activiteit / Blessure preventie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Deeper range lateral movement, kan bijdragen aan coordinatie en blessure preventie"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kruispas",
  "naam": "Kruispas",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "CNS / coordinatie / Raise activiteit / Blessure preventie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Alleen voor, voor speerwerp"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "wat-doen-elastiekjes",
  "naam": "Wat doen elastiekjes?",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hekjes-op-paar-voet",
  "naam": "Hekjes op paar voet",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Front-side, Snelle switch",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hoge-pionnen",
  "naam": "Hoge pionnen",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Front-side, Snelle switch",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Dwingt voet hoog door te halen via kont",
    "Gido Bonsen is er niet zo van."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stokken-voor",
  "naam": "Stokken voor",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Core stabiliteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stokken-hoog",
  "naam": "Stokken hoog",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Hoog in de heupen lopen & core stabiliseren & prevent overpush",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Verticaal pushen, grijp onder lichaam, hoog in de heupen.",
    "Core stil houden"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "medbal-hoog",
  "naam": "Medbal hoog",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Overload op hoog in de heupen lopen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "medbal-voor",
  "naam": "Medbal voor",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Overload voor core stabiliteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "elastiekjes-tussen-polsen",
  "naam": "Elastiekjes tussen polsen",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Core stabiliteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "handen-op-heupen",
  "naam": "Handen op heupen",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Control over heupen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Echt op de heupen en voel dat ze kantelen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "handen-jezus-handen-hoog-zombie",
  "naam": "Handen: Jezus, handen hoog, zombie",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Core stabiliteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "arm-side-to-action",
  "naam": "Arm side to action",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Leren armen te sychroniseren en te laten merken dat benen belangrijk zijn.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "downhill",
  "naam": "Downhill",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Essentric capaciteit vergroten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Paar graden omlaag is voldoende"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "barevoet",
  "naam": "Barevoet",
  "categorie": "loopscholing",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Versterken van voeten, om power leak te voorkomen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Doe het met mate en bouw het volume en intensiteit op."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "onder-je",
  "naam": "\"Onder je\"",
  "categorie": "cues",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Technische cue voor loopscholing.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "voet-naar-de-grond",
  "naam": "\"Voet naar de grond\"",
  "categorie": "cues",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Technische cue voor loopscholing.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sla-met-je-hammer-zo-hard-mogelijk-in-de-grond",
  "naam": "Sla met je hammer zo hard mogelijk in de grond",
  "categorie": "cues",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Technische cue voor loopscholing.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "trek-je-tenen-naar-je-neus",
  "naam": "Trek je tenen naar je neus",
  "categorie": "cues",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Technische cue voor loopscholing.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "houd-de-kop-van-de-hammer-gespannen",
  "naam": "Houd de kop van de hammer gespannen",
  "categorie": "cues",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Technische cue voor loopscholing.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "de-vloer-is-lava",
  "naam": "De vloer is lava",
  "categorie": "cues",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Technische cue voor loopscholing.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "je-loopt-over-hete-kolen",
  "naam": "Je loopt over hete kolen",
  "categorie": "cues",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Technische cue voor loopscholing.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "loop-door-een-smal-steegje-bij-elke-afwijkende-beweging-raak-je-de-muur",
  "naam": "Loop door een smal steegje, bij elke afwijkende beweging raak je de muur",
  "categorie": "cues",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Technische cue voor loopscholing.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "trek-je-voet-direct-weer-naar-voren",
  "naam": "Trek je voet direct weer naar voren.",
  "categorie": "cues",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Technische cue voor loopscholing.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "armen-in-90-graden-houd-ze-gebogen-houd-je-handen-bij-je",
  "naam": "“Armen in 90 graden”/ houd ze gebogen. Houd je handen bij je.",
  "categorie": "cues",
  "onderdelen": [
    "sprint",
    "horden",
    "algemeen"
  ],
  "doel": "Technische cue voor loopscholing.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "voeten-afwikkeling-bij-landing-niet-blokken-op-voorvoet",
  "naam": "Voeten afwikkeling bij landing, niet blokken op voorvoet",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kneeling-jump",
  "naam": "Kneeling jump",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Vanuit deep range explosief springen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "seated-jump",
  "naam": "Seated jump",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Explosiviteit in accleratie houdingen, quad & hamstring kracht vergroten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Rechte rug, kort op de grond",
    "Kan ook met extra jump of maak er een wedstrijd van"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "squat-sprongen",
  "naam": "Squat sprongen",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Explosiviteit in accleratie houdingen, quad & hamstring kracht vergroten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Hoe dieper zakken hoe meer accleratie en concentric nadruk"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kikkersprong-voor-hoogte",
  "naam": "Kikkersprong voor hoogte",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Explosiviteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Blijf doorgezakt door de benen, minder strekken voor meer contributie van de kuiten. https://youtu.be/vrRtOloFjDQ?t=277&si=fqJD-mrwE5jw4Ce4 vanaf ~4:40"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/vrRtOloFjDQ?t=277&si=fqJD-mrwE5jw4Ce4",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "splitsprongen-w-medbal",
  "naam": "Splitsprongen(\\w medbal)",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Explosiviteit in accleratie houdingen, quad & hamstring kracht vergroten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Behoud altijd een diepe uitvals pas houding voor meer accleratie focus"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "splitsprong-voor-hoogt-met-draai",
  "naam": "Splitsprong voor hoogt met draai",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Meer reactief explosiviteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvals-pas-sprong-met-heen-en-weer",
  "naam": "Uitvals pas sprong met heen en weer",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Explosiviteit in accleratie houdingen, quad & hamstring kracht vergroten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Bovenlichaam recht op. rug blijft recht. schaarbeweging wordt explosfiek uitgevoerd.",
    "Knie wordt tot 90* opgebracht."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "seated-jump-for-height",
  "naam": "Seated jump for height",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Vanaf verhoging omhoog springen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Rechte rug, kort op de grond"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-sprong",
  "naam": "Horde sprong",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Explosiviteit in accleratie houding",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knieen naar buiten over de tenen.",
    "Platte voeten al afrollend bij de landing"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-sprong-w-medbal-over-hekje",
  "naam": "Horde sprong \\w medbal over hekje",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Explosiviteit in accleratie houding & essentric nadruk bij landing",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knieen naar buiten over de tenen.",
    "Platte voeten al afrollend bij de landing.",
    "Zak niet te diep bij landing"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "deep-range-horde-sprong-w-medbal-over-hekje-w",
  "naam": "Deep range horde sprong \\w medbal over hekje \\w",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Meer kracht focus vanuit deep ranges.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-sprong-w-horde-dans-combo",
  "naam": "Horde sprong \\w horde dans combo",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Coordinatie door combo, explosiviteit & ritme",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stand-sprong",
  "naam": "Stand sprong",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Explosieviteit in accleratie houdingen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knieen naar buiten over de tenen.",
    "Platte voeten al afrollend bij de landing"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "standsprong-vanuit-uitvalspas",
  "naam": "Standsprong vanuit uitvalspas",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Concentric & explosieviteit in accleratie houdingen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stand-sprong-over-hekjes",
  "naam": "Stand sprong over hekjes",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Explosieviteit in accleratie houdingen in a fun way",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "standsprong-kikkersprong-race",
  "naam": "Standsprong/kikkersprong race",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Explosieviteit in accleratie houdingen in a fun way",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stand-sprong-sl",
  "naam": "Stand sprong SL",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Explosieviteit in accleratie houdingen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "seated-standsprong",
  "naam": "Seated standsprong",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Concentric & explosiviteit in accleratie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stop-sprong-voor-hoogte",
  "naam": "Stop sprong (voor hoogte)",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Explosieviteit in accleratie houdingen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knieen naar buiten over de tenen.",
    "Platte voeten"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "box-jump",
  "naam": "Box jump",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Explosieviteit in accleratie houdingen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Bij landing kniee naar buiten over de tenen.",
    "Stop op platte voet op afrollend.",
    "Niet op de voorvoet"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-seated-box-jump",
  "naam": "SL (seated) box jump",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Concentric & explosiviteit in accleratie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "starthouding-into-hink",
  "naam": "Starthouding into hink",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Explosieviteit in accleratie houding",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "step-up-jump-hoge-stepup",
  "naam": "Step up jump (hoge stepup",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Explosieviteit in accleratie houding",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "step-up-jump-lage-step-up",
  "naam": "Step up jump(lage step-up)",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit voor meer top-end speed. Dus meer plyometrisch.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Echt springen door contact los te laten & knie en voet voor"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvals-pas-knie-drive",
  "naam": "Uitvals-pas -> knie drive",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Knie drive voor verspringen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Drive de knie naar voren m.b.v van de heupen.",
    "Neem armen ook mee"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-vertical-jump-reactief",
  "naam": "SL vertical jump(reactief)",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Explosiviteit in korte afzet",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Zak niet te diep"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-vertical-jump-acc",
  "naam": "SL vertical jump(acc)",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Explosiviteit in diepere range, voor accleratie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Dieper inzakken voor meer focus op accleratie"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-vliegtuig-into-high-knee-jump",
  "naam": "SL vliegtuig into high knee jump",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Explosiviteit in korte afzet & balans",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "dl-vert-jump",
  "naam": "Dl vert jump",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Lower leg power, kracht in enkel en kuiten",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "drop-jump-broadjump-box-jump",
  "naam": "Drop jump → broadjump → box jump",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit in acclerlatie houding.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hoepel-overhalen-in-tweetal",
  "naam": "Hoepel overhalen in tweetal",
  "categorie": "explosiviteit",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Deep squat houding, dus quats en gluetes. Sprong explosiviteit.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtube.com/shorts/z53LqxohwIo?si=htyL_TJnAQMb3c7g"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtube.com/shorts/z53LqxohwIo?si=htyL_TJnAQMb3c7g",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "fietsbanden-zigzag",
  "naam": "Fietsbanden zigzag",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Algemene atletische ontwikkeling met een nadruk op springen en coördinatie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Beide benen en achteruit",
    "https://youtu.be/iizFjXxG0Vk?si=6FVrW59_6duuASmg"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/iizFjXxG0Vk?si=6FVrW59_6duuASmg",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "fietsbanden-achterelkaar-om-en-om",
  "naam": "Fietsbanden achterelkaar om en om",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Algemene atletische ontwikkeling met een nadruk op springen en coördinatie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/iizFjXxG0Vk?si=6FVrW59_6duuASmg"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/iizFjXxG0Vk?si=6FVrW59_6duuASmg",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "fietsbanden",
  "naam": "Fietsbanden",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Algemene atletische ontwikkeling met een nadruk op springen en coördinatie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/iizFjXxG0Vk?si=6FVrW59_6duuASmg"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/iizFjXxG0Vk?si=6FVrW59_6duuASmg",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "tweetal",
  "naam": "Tweetal",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Algemene atletische ontwikkeling met een nadruk op springen en coördinatie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "4-gele-hekjes",
  "naam": "4 Gele hekjes",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Algemene atletische ontwikkeling met een nadruk op springen en coördinatie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/kqQuFCOBVPA?si=Sj-bO6Ti5ZUcHQPJ"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/kqQuFCOBVPA?si=Sj-bO6Ti5ZUcHQPJ",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "parkour",
  "naam": "Parkour",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Algemene atletische ontwikkeling met een nadruk op springen en coördinatie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/i-kCL2uwoFg?si=wK1rcPTFgvJdncyj"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/i-kCL2uwoFg?si=wK1rcPTFgvJdncyj",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "hordes",
  "naam": "Hordes",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Algemene atletische ontwikkeling met een nadruk op springen en coördinatie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/kqQuFCOBVPA?si=Sj-bO6Ti5ZUcHQPJ"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/kqQuFCOBVPA?si=Sj-bO6Ti5ZUcHQPJ",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "bos",
  "naam": "Bos",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Algemene atletische ontwikkeling met een nadruk op springen en coördinatie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "trap",
  "naam": "Trap",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Algemene atletische ontwikkeling met een nadruk op springen en coördinatie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/OIF0Fy_pvF0?si=jThm2SwW-Gc3z6-d"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/OIF0Fy_pvF0?si=jThm2SwW-Gc3z6-d",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "pionen",
  "naam": "Pionen",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Algemene atletische ontwikkeling met een nadruk op springen en coördinatie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/kqQuFCOBVPA?si=Sj-bO6Ti5ZUcHQPJ"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/kqQuFCOBVPA?si=Sj-bO6Ti5ZUcHQPJ",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "lijnen",
  "naam": "Lijnen",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Algemene atletische ontwikkeling met een nadruk op springen en coördinatie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/svoc43n_M3I?si=-5Yz0_Jrqr15L6mV"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/svoc43n_M3I?si=-5Yz0_Jrqr15L6mV",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "pion-lijn",
  "naam": "Pion & lijn",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Algemene atletische ontwikkeling met een nadruk op springen en coördinatie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ladder",
  "naam": "Ladder",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Algemene atletische ontwikkeling met een nadruk op springen en coördinatie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/kqQuFCOBVPA?si=Sj-bO6Ti5ZUcHQPJ"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/kqQuFCOBVPA?si=Sj-bO6Ti5ZUcHQPJ",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "gras-baan",
  "naam": "Gras /baan",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Algemene atletische ontwikkeling met een nadruk op springen en coördinatie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kronkel-lijn",
  "naam": "Kronkel lijn",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Algemene atletische ontwikkeling met een nadruk op springen en coördinatie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "steeple-bak",
  "naam": "Steeple bak",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Algemene atletische ontwikkeling met een nadruk op springen en coördinatie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hoogspring-mat",
  "naam": "Hoogspring mat",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Algemene atletische ontwikkeling met een nadruk op springen en coördinatie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "voetbal-doel",
  "naam": "Voetbal doel",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Algemene atletische ontwikkeling met een nadruk op springen en coördinatie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stokken",
  "naam": "Stokken",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Algemene atletische ontwikkeling met een nadruk op springen en coördinatie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/kqQuFCOBVPA?si=Sj-bO6Ti5ZUcHQPJ"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/kqQuFCOBVPA?si=Sj-bO6Ti5ZUcHQPJ",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "matje-gele-blok",
  "naam": "Matje + gele blok",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Algemene krachtontwikkeling, stabiliteit en lichaamscontrole.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/9FrXCZjjjbQ?si=Eny1opuON4ukeVqc"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/9FrXCZjjjbQ?si=Eny1opuON4ukeVqc",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "springtouw-matje",
  "naam": "Springtouw + matje",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Algemene krachtontwikkeling, stabiliteit en lichaamscontrole.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/Nwkq8H_pAek?si=9ff3OXACSREPKS0i"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/Nwkq8H_pAek?si=9ff3OXACSREPKS0i",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "stok",
  "naam": "Stok",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Algemene krachtontwikkeling, stabiliteit en lichaamscontrole.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/Nwkq8H_pAek?si=9ff3OXACSREPKS0i"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/Nwkq8H_pAek?si=9ff3OXACSREPKS0i",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "medbal",
  "naam": "Medbal",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Algemene krachtontwikkeling, stabiliteit en lichaamscontrole.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "rug-lig-medbal-push",
  "naam": "Rug lig medbal push",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Plyo voor armen/ explosiviteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "wall-falls-w-fast-pushup",
  "naam": "Wall falls \\w fast pushup",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Plyo voor armen/ explosiviteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Rechte rug houden, houd triple extention van voet, knie heup, bovenlichaam"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "medbal-hoepel-stuiter",
  "naam": "Medbal hoepel stuiter",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Medbal gooien vanaf de borst of vanaf boven af. Stuiter de bal in het midden in de hoepel",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kneeling-falls-w-fast-pushup",
  "naam": "Kneeling falls \\w fast pushup",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Plyo voor armen/ explosiviteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Rechte rug houden, houd triple extention van voet, knie heup, bovenlichaam"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "achteruit-broadjump-w-kogel-medbal",
  "naam": "Achteruit broadjump \\w kogel/medbal",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "deep-squat-hold-overhead-throw",
  "naam": "Deep squat hold + overhead throw",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Explosiviteit van armen en benen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Houd rug recht."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "vertical-jump-press",
  "naam": "Vertical jump press",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Push in verticale richting + sprong explosiviteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "borst-stoot-broadjump-sl",
  "naam": "Borst stoot + broadjump(SL)",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "onderhands-broadjump",
  "naam": "Onderhands + broadjump",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "achteruit-overhead-throw",
  "naam": "Achteruit overhead throw",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Explosiviteit en power , leren gebruik benen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Gebruik benen, jump wanneer je gooi"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "grond-smijten",
  "naam": "Grond smijten",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Explosiviteit voor triceps",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "grond-push",
  "naam": "Grond push",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Duw medbal snel achter elkaar in de grond",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "snel-tegen-de-muur-stoten",
  "naam": "Snel tegen de muur stoten",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Duw medbal snel achter elkaar tegen een muur",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "vanuit-nek-omhoog-stoten",
  "naam": "Vanuit nek omhoog stoten",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "vanaf-onder-achtuit-door-de-benen-naar-achter",
  "naam": "Vanaf onder, achtuit door de benen naar achter",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "1-hand-medbal-stoot",
  "naam": "1 Hand medbal stoot",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Explosiviteit en power , leren duwen voor kogel",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Gestrekte armen bij release, borst naar voor"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "2-handen-medbal-stoot",
  "naam": "2 Handen medbal stoot",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Explosiviteit en power , leren duwen voor kogel",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Gestrekte armen bij release, borst naar voor"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "zijwaarts-medbal-throw",
  "naam": "Zijwaarts medbal throw",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Spine rotation versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "buik-lig-stoot",
  "naam": "Buik lig stoot",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Op de buik liggen, rug omhoog en naar voren stoten",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "rug-hol-into-overhead-throw",
  "naam": "Rug hol into overhead throw",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Explosiviteit in speer specifieke houding",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-throws",
  "naam": "SL throws",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "standing-lunge-footbal-throw",
  "naam": "Standing/lunge footbal throw",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Explosiviteit en power",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Borst voor, armen ver achter, hoog voor los laten"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "overhead-throw-1been-voor",
  "naam": "Overhead throw, 1been voor",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "seated-overhead-throws",
  "naam": "Seated overhead throws",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Explosiviteit en power , leren gebruik torso",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Borst voor, armen ver achter, hoog voor los laten"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "speer-blok-houding-w-horde",
  "naam": "Speer blok houding \\w horde",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Lean naar achter, spine rotatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Blok been gestrekt, gecontroleerde beweging. gestrekte armen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "vierkant-werpen",
  "naam": "Vierkant werpen",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Medbal overgooien in vierkant; gwn in een cirkel(borst stoot, zijwaarts gooien, op 1 been), schuin+korte zeide.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "achteruit-schuin-over-de-schouder",
  "naam": "Achteruit schuin over de schouder",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sit-up-oh-throw",
  "naam": "Sit-up OH throw",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "In sit-up houding, boven hoofd afwerpen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sit-up-borst-stoot",
  "naam": "Sit-up borst stoot",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "In sit-up houding, borst stoot over stoten",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "zijwaarts-rus-twist",
  "naam": "Zijwaarts rus twist",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "op-de-buik-rug-hoog-houden-en-stoot",
  "naam": "Op de buik, rug hoog houden en stoot",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "tweetal-tennis-met-mebal",
  "naam": "Tweetal tennis met mebal",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Stoten en rotational strength.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://www.instagram.com/reel/DP1VgdSDd1T/?igsh=MTB1amc1ZTJ4N2s3bA=="
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.instagram.com/reel/DP1VgdSDd1T/?igsh=MTB1amc1ZTJ4N2s3bA==",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "2v2-medbal-volleybal-over-koort-tussen-hj-palen-of-over-hordes",
  "naam": "2V2 medbal volleybal over koort tussen hj palen of over hordes",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Balans en werpen&vangen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "medbal-van-uit-sit-met-gestrekte-benen-over-hoofd-werpen",
  "naam": "Medbal van uit sit met gestrekte benen over hoofd werpen",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Kan ook zijwaarts",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "op-1-bene-gooien",
  "naam": "Op 1 bene gooien",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "vanaf-de-knieen-met-rechte-rug",
  "naam": "Vanaf de knieen met rechte rug.",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "vanuit-splitsprong-houden",
  "naam": "Vanuit splitsprong houden",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "onder-je-benen-door-gooien",
  "naam": "Onder je benen door gooien",
  "categorie": "explosiviteit",
  "onderdelen": [
    "kogel",
    "discus",
    "speer",
    "algemeen"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stijgsprongen",
  "naam": "Stijgsprongen",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Platte voet afzet en knie inzet. Op snelheid dus spec. vb",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Voet voor houden , actief onder COM in de grond plaatsen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "step-up-jump-low",
  "naam": "Step up jump(low)",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Lage box = reactiviteit.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Explosief omhoog springen met volledige strekking"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stap-afzet-met-doorlopen-in-de-lucht-gallopjes",
  "naam": "Stap afzet met doorlopen in de lucht(gallopjes)",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Snel in de afzet stappen met platte voeten. Reactiviteit en afzet techniek verbeteren. Op hogere snelheid, dus spec. vb",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Arm gebruik zoals bij hoog/ver en knie inzet. platte voet afzetten.",
    "Penultemet step in de voorlaatste pas"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "skip-huppel-voor-afstand",
  "naam": "Skip/huppel voor afstand",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit & afzet verbeteren op hogere snelheid, dus spec. vb.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Arm gebruik en knie inzet. platte voet afzetten"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "huppel-afzet-omhoog-landen-op-afzet-been-en-1-tussen-pas",
  "naam": "Huppel afzet(omhoog), landen op afzet been en 1 tussen pas",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit & afzet verbeteren. En afzet techniek van de spring onderdelen/ op hogere snelheid, dus spec. vb.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Arm gebruik zoals bij hoog/ver en knie inzet. platte voet afzetten"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bouncy-sl-alternating",
  "naam": "Bouncy SL alternating",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit en enkel/voet versterken. Reactief en op snelheid, dus spec vb.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte grond contacten met gestrekte benen",
    "Kan ook met hekjes of pionnen of normaal"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-left-left-right-pre-run",
  "naam": "Sl left left, right pre-run",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Snellere grond contacten door snelheid dus meer specifiek",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte grond contacten met gestrekte benen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "loopsprongen",
  "naam": "Loopsprongen",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit en enkel/voet versterken op hoge snelheid, dus spec. vb",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Onder COM landen met grijpende afzet.",
    "Meer op ritme dan afstand voor jeugd"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "lage-horde-sprongen",
  "naam": "Lage horde sprongen",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit en enkel/voet versterken, met coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Focus op korte grondcontacted vanaf de bal van de voet."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-sprongen-reactief",
  "naam": "Horde sprongen(reactief)",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit en enkel/voet versterken, met coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte opverende bewegingen, benen blijven gestrekt bij landing.",
    "50Cm & 40cm voor oa Benthe"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-sprongen-w-tussen-sprong-op-blok",
  "naam": "Horde sprongen \\w tussen sprong op blok",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Extra essentric capaciteit. reactivitiet en enkel/voet versterken met coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte opverende bewegingen, benen blijven gestrekt bij landing."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "drop-jump-reaction-over-hurlde-spritn",
  "naam": "Drop jump + reaction over hurlde + spritn",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit van enkels en voeten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Slightly voet contact op de voorvoet. weinig kniee bend. snelle GCT"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "drop-drop-reaction-sprint",
  "naam": "Drop drop + reaction + sprint",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit van enkels en voeten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Slightly voet contact op de voorvoet. weinig kniee bend. snelle GCT"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stand-sprong-to-3-loopsprongen",
  "naam": "Stand sprong to 3 loopsprongen",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Explosiviteit omzetten in reactiviteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Actief onder COM voet plaatsen. meer bouncy/ruimte voor minder impact, beter voor jeugd"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "free-leg-take-off",
  "naam": "Free leg take-off",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Verspring penultemet step verbeteren. \nop hogere snelheid en event spec, dus spec. vb",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Snel in de afzet stappen met snelle knie inzet.",
    "Houd de voeten plat"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-dept-jump-stick",
  "naam": "SL dept jump & stick",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Bot dichtheid vergroten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knieen naar buiten over de tenen. landen op gestrekte benen, zo min mogelijk doorzakken"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "schaatssprong-en-stil",
  "naam": "Schaatssprong en stil",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Bot dichtheid vergroten, balans. reactiviteit en enkel/voet versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hops-w-stil-voor-afstand",
  "naam": "Hops \\w stil voor afstand",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Force- application & absorption. stabiliteit. eccentric cap.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Volledige strekking en goede knie inzet bij afzet. land niet te ver voor COM(beetje mag). redelijk snel stil bij landing"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hops-w-stil-en-knie-hoog-voor",
  "naam": "Hops \\w stil en knie hoog voor",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Essentric capaciteit verhogen. Force absorpsion. Explosiviteit van benen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Stil bij landing.",
    "Evt Versprong houding toevoegen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hink-stil",
  "naam": "Hink stil",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Eccentric capaciteit vergroten. bot dichtheid vergroten, balans. reactiviteit en enkel/voet versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "zwaai-stil-vanuit-ringen-of-met-sprong",
  "naam": "Zwaai + stil (vanuit ringen of met sprong)",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Bot dichtheid vergroten",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "dept-jump-stick",
  "naam": "Dept jump & stick",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Bot dichtheid vergroten en eccentric capaciteit vergroten.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knieen naar buiten over de tenen. landen op gestrekte benen, zo min mogelijk doorzakken"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "zijwaarts-hinken",
  "naam": "Zijwaarts hinken",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit en enkel/voet versterken, met coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Altijd beide benen elke kant op(dus 4x)",
    "Korte grond contacten met gestrekte benen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "step-up-jump-high",
  "naam": "Step up jump(high)",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Boxe box = accleratie based. Power & kracht ontwikkelen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Explosief omhoog springen met volledige strekking"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-to-dl-hops",
  "naam": "SL to DL hops",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Essentric capaciteit verhogen en reactiviteit en enkels/voet versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte grond contacten met gestrekte benen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-left-left-right",
  "naam": "Sl left left, right",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit en enkel/voet versterken, met coordinatie. houd snelheid laag voor capaciteit opbouw",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte grond contacten met gestrekte benen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "schaatssprongen-snel",
  "naam": "Schaatssprongen(Snel)",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Essentric capaciteit verhogen en reactiviteit en enkels/voet versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "platte-voet-hops",
  "naam": "Platte voet hops",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Verspring afzet verbeteren, door reactief te zijn",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Kort op de grond, land op platte voet onder COM.",
    "Gehele strekken van been na afzet"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hinkele-met-obstacle",
  "naam": "Hinkele met obstacle",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit en enkel/voet versterken, met coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte grond contacten met gestrekte benen",
    "Cycle beweging van springbeen. lcihte knie buiging bij landing"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bulg-squat-hink",
  "naam": "Bulg squat hink",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit en enkel/voet versterken. Voeg medbal toe voor power&kracht in voorbereiding",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Kort op de grond en balans houden",
    "Kan ook over pion/hekje of op commando naar kleur pion"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-springtouw",
  "naam": "SL springtouw",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit en enkel/voet versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Gestrekte benen en alles uit de enkels halen. korte grond contact"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hinkelen-voet-voor",
  "naam": "Hinkelen voet voor",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Actieve voet plaatsing bij afzet",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Voet voor houden en actief de grond in"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hinkelen-met-knie-hoog",
  "naam": "Hinkelen met knie hoog",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Hip strength, essenctric capactiy",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Houd hak v.d grond, hoge knie & triple extension"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hinkelen",
  "naam": "Hinkelen",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit en enkel/voet versterken, met coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte grond contacten met gestrekte benen",
    "Opzij hinken, is zowel voorste als achterste voet"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "mario-sprongen",
  "naam": "Mario sprongen",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit en enkel/voet versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Gestrekte benen en alles uit de enkels halen. korte grond contacten"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "lage-drop-jump",
  "naam": "Lage drop jump",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit en enkel/voet versterken. coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Gestrekte benen en dus triple-extension en alles uit de enkels halen. korte grond contacten. hoogte maakt niet uit",
    "Gebruik met dropjumps geen extra gewicht"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "drop-jumps-lowering",
  "naam": "Drop jumps lowering",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit van enkels en voeten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Voeten naast elkaar houden. triple extension. minimal knee bend, alles uit de enkels en voet halen, slightly forefoot landing"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bunny-met-obstacel-vooruit-zijwaarts",
  "naam": "Bunny met obstacel(vooruit/zijwaarts)",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit en enkel/voet versterken, met coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte grond contacten met gestrekte benen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bunny-split-sprongen",
  "naam": "Bunny split sprongen",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit en enkel/voet versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Voet op houden, land niet op je hakken.",
    "Snelle GCT"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bunny-in-out",
  "naam": "Bunny in/out",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit combineren met sprint",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte grond contacten met gestrekte benen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bunny-hups-van-verhoging",
  "naam": "Bunny hups van verhoging",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Essentric capaciteit verhogen en reactiviteit en enkels/voet versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte grond contacten met gestrekte benen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bunny-hup-maar-steeds-lager",
  "naam": "Bunny hup maar steeds lager",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiveit met essenctric capaciteit vergroten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte grond contacten met gestrekte benen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bunny-hup-w-extern-gewicht",
  "naam": "Bunny hup \\w extern gewicht",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Power & kracht ontwikkelen, met trage reactieve sprongen. voor alg. vb.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Ondanks extern gewicht, wel kortere grondcontacten en altijd triple extend"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bunny-hup-afwisselen-met-kaats",
  "naam": "Bunny hup afwisselen met kaats",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kikker-sprong-into-bunny-hup-horde-sprong",
  "naam": "Kikker sprong into bunny hup/horde sprong",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Essentric capaciteit verhogen en reactiviteit en enkels/voet versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Snel van van de grond komen in de landing van de kikkersprong"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hoge-drop-jump",
  "naam": "Hoge drop jump",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Kracht verbeteren van quads, hamstring, enkels.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Gebruik met dropjumps geen extra gewicht"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "twee-tal-in-out-bunny",
  "naam": "Twee tal in-out bunny",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit en enkel/voet versterken, met coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "lijn-vak-hups",
  "naam": "Lijn/vak hups",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Over een lijn schuin heen en weer bunny huppen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte grond contacten met gestrekte benen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bunny-hups-over-hekjes-pionnen-in-ladder-hoepels-etc",
  "naam": "Bunny hups over hekjes/pionnen/ in ladder/hoepels etc",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Ecccentric capaciteit verhogen en reactiviteit en enkels/voet versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte grond contacten met gestrekte benen",
    "Heel goed te combineren met hops en hinks met hoepes en hekjes"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bunny-hup-spreid-sluit-icm-hekjes-bv",
  "naam": "Bunny hup spreid-sluit icm hekjes bv",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit en enkel/voet versterken, met coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte grond contacten met gestrekte benen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bunny-hup-side-ways",
  "naam": "Bunny hup side ways",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Ecccentric capaciteit verhogen en reactiviteit en enkels/voet versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte grond contacten met gestrekte benen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bunny-hup-w-uitvalspas",
  "naam": "Bunny hup \\w uitvalspas",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Isometrics, reactiviteit en enkels /voeten versterken, coördinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte grond contacten met gestrekte benen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-kaatsen",
  "naam": "(SL) kaatsen",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit en enkel/voet versterken, met coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte grond contacten met gestrekte benen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-kikkersprongen",
  "naam": "Sl kikkersprongen",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "SL strength in accceleratie houding verbeteren. Erg concentric based",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "schaatssprongen-langzaam",
  "naam": "Schaatssprongen(langzaam)",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Balans, concentric, enkels en voeten versterken. Landen en dus ook bot dichtheid vergroten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Heel goed te combineren met hops en hinks met hoepes en hekjes"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "lage-drop-jump-sprong-voor",
  "naam": "Lage drop jump + sprong voor",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Accleratie based power en reactiveit. .",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kneeling-to-broadjump",
  "naam": "Kneeling to broadjump",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Concentric. Explosief in acclecatie houdingen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Snel de broadjump inzetten"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "borst-springen",
  "naam": "Borst springen",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit, enkels en voeten versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte grond contacten, blijf recht, benen nagenoeg gestrekt bij landing"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "multi-kikkersprongen-voor-afstand",
  "naam": "Multi kikkersprongen voor afstand",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit in acceleratie houding",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Voeten afwikkelen, in een keer door. armen voor achter mee nemen. knieën naar buiten duwen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hoge-horde-sprongen",
  "naam": "Hoge horde sprongen",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Kracht&power ontwikkelen. concentric capaciteit verhogen en reactiviteit met langere grond contacten dus meer accleratie based",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Relatief langere grond contacted meer"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bunny-hup-w-stick-on-landing-over-hekjes",
  "naam": "Bunny hup \\w stick on landing (over hekjes)",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Eccentric capaciteit vergroten. reactiviteit en enkels/voet versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-stappen-met-bunnys",
  "naam": "Horde stappen met bunny’s",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactiviteit en afwisselings coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Actieve voeten, tenen op"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "drop-jump-varianten",
  "naam": "Drop jump varianten",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Leren landen. Excentrisch vermogen ontwikkelen.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "dl-side-to-side-jumps-skien",
  "naam": "—DL side to side jumps(skiën)",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Reactivtiteti",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "simon-say-stick-sl",
  "naam": "Simon say stick(SL)",
  "categorie": "plyometrics",
  "onderdelen": [
    "algemeen",
    "hoog",
    "ver",
    "horden",
    "sprint"
  ],
  "doel": "Leren landen met coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-drills-voor-in-de-warming-up",
  "naam": "Horde drills voor in de warming-up.",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Doe de hordes wat hoger aan 1 kant, voor extra nadruk op hoge bijtrekbeen in drills",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-dans",
  "naam": "Horde dans",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Coordinatie, hip flex, voet actie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Arm gebruik is belangrijk.",
    "Grootblijven hoog in de heupen en op de voorvoet = enkel stiffness!",
    "Voeg medbal toe voor essentric capacity.",
    "Voeg stok toe voor externe focus op groot blijven.",
    "Langzaam en moment van vasthouden in jezus stijl bv, zorgt voor stabiliteit"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-dans-zigzag-cirkel",
  "naam": "Horde dans zigzag/cirkel",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Arm gebruik is belangrijk.",
    "Grootblijven hoog in de heupen en op de voorvoet = enkel stiffness!",
    "Voeg medbal toe voor essentric capacity.",
    "Voeg stok toe voor externe focus op groot blijven.",
    "Langzaam en moment van vasthouden in jezus stijl bv, zorgt voor stabiliteit"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-dans-2-voor-1-achter",
  "naam": "Horde dans 2-voor 1-achter",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Arm gebruik is belangrijk.",
    "Grootblijven hoog in de heupen en op de voorvoet = enkel stiffness!",
    "Voeg medbal toe voor essentric capacity.",
    "Voeg stok toe voor externe focus op groot blijven.",
    "Langzaam en moment van vasthouden in jezus stijl bv, zorgt voor stabiliteit"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-dans-met-draai",
  "naam": "Horde dans met draai",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Coordinatie, hip flex",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Arm gebruik is belangrijk.",
    "Grootblijven hoog in de heupen en op de voorvoet = enkel stiffness!",
    "Voeg medbal toe voor essentric capacity.",
    "Voeg stok toe voor externe focus op groot blijven.",
    "Langzaam en moment van vasthouden in jezus stijl bv, zorgt voor stabiliteit"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-dans-met-zwaai-opzij",
  "naam": "Horde dans met zwaai opzij",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Coordinatie, hip flex, ritme",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Arm gebruik is belangrijk.",
    "Grootblijven hoog in de heupen en op de voorvoet = enkel stiffness!"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-horde-dans-zijkant",
  "naam": "SL Horde dans zijkant",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Coordinatie, hip flex, voet actie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Arm gebruik is belangrijk.",
    "Grootblijven hoog in de heupen en op de voorvoet = enkel stiffness!",
    "Voeg medbal toe voor essentric capacity.",
    "Voeg stok toe voor externe focus op groot blijven.",
    "Langzaam en moment van vasthouden in jezus stijl bv, zorgt voor stabiliteit"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-horde-cirkel-draaien-zijkant",
  "naam": "SL Horde cirkel draaien zijkant",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Coordinatie, hip flex, balans/stabiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Houd core en knie/heup stabiel.",
    "Voorvoet"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bijstappen",
  "naam": "Bijstappen",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Heup mobiliteit,",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Add medballen of stok voor balans & core en sterke heupen .",
    "Voorvoet",
    "Gebruik ook eens geen handen voor meer hip mobiliteit"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "doorstappen",
  "naam": "Doorstappen",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Heup mobiliteit,",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Add medballen voor balans & core.",
    "Voorvoet",
    "Armen gebruiken voor naar voren stuwen."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "over-onder",
  "naam": "Over onder",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Heup mobiliteit,",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "doordraaien",
  "naam": "Doordraaien",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Coordinatie, hip openers",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "wall-drive",
  "naam": "Wall drive",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Lead leg",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Met de knie als eerst naar voor de muur aanvallen. hak vanaf de bil naar voor. laatste pas onder de COM plaatsen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-horde-stappen",
  "naam": "SL horde stappen",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Lead leg",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Lean in horde, hak vanaf de bil naar voor. laatste pas onder de COM plaatsen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stepping-3-step-lead-leg-only",
  "naam": "Stepping 3 step lead leg only",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Lead leg",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Lean in horde, knie eerst vanaf de bil en snel na de horde op de grond.",
    "Aanvals arm naar voor"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-lead-leg-hup",
  "naam": "SL lead leg hup",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Lead leg",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Lean in horde, knie eerst vanaf de bil en snel na de horde op de grond.",
    "Aanvals arm naar voor"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-lead-leg-pas",
  "naam": "SL lead leg pas",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Lead leg",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Lean in horde, knie eerst vanaf de bil en snel na de horde op de grond.",
    "Aanvals arm naar voor"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-lead-leg-shuffel",
  "naam": "SL lead leg shuffel",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Lead leg",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Lean in horde, knie eerst vanaf de bil en snel na de horde op de grond.",
    "Aanvals arm naar voor"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-trail-leg-stappen",
  "naam": "SL trail leg stappen",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Trail leg",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knie hoog naar de borst toe trekken. bijtrek been dicht bij je houden, actief onder je plaatsen bij landing"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "overheen-hangen",
  "naam": "Overheen hangen",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Trail leg",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Snelle bijtrek been, actieve afzet.",
    "Blijf naar voren leunen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "trail-leg-muur-hek-drill",
  "naam": "Trail leg muur/hek drill",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Trail leg",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knie hoog naar de borst toe trekken. bijtrek been dicht bij je houden, actief onder je plaatsen bij landing"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-trail-leg",
  "naam": "SL trail leg",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Trail leg",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "High en tight de knie naar de borst, arm in 90 achter"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-trail-leg-shuffel",
  "naam": "SL trail leg shuffel",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Trail leg",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "High en tight de knie naar de borst, arm in 90 achter"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-stap-met-arm-op-horde",
  "naam": "Horde stap met arm op horde",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Trail leg & heup mobiliteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-stappen-w-hup",
  "naam": "Horde stappen \\w hup",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Trail leg & lead leg",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Recht aanvals been en bijtrek been high en tight bij de bilen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-switch",
  "naam": "Horde switch",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Trail leg & lead leg",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Hordes dusdanig kort voor goede knie inzet!"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-stappen-voor-achter",
  "naam": "Horde stappen voor/achter",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Trail leg & lead leg & heup mobiliteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Recht aanvals been met knie eerst en bijtrek been high en tight bij de bilen",
    "Arm op borst voor meer heup focus"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-stappen-met-trail-leg-stok",
  "naam": "Horde stappen met trail leg stok",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Trail leg hoog richting de borst",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Behoud van aanvals been mechanics. trail leg hak gaat langs de billen.",
    "https://www.instagram.com/reel/DEc1JKpJd1i/?igsh=bTgyNzRlb285c204"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.instagram.com/reel/DEc1JKpJd1i/?igsh=bTgyNzRlb285c204",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "2x-horde-stappen-daarna-2x-horde-dans-opzij-2x-horde-stappen",
  "naam": "2X Horde stappen daarna 2x horde dans opzij, 2x horde stappen",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://www.instagram.com/reel/DQrjD7ZjEXp/?igsh=Nzc4YnA2dWFlbWFp"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.instagram.com/reel/DQrjD7ZjEXp/?igsh=Nzc4YnA2dWFlbWFp",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "bijtrek-been-zit-op-horde",
  "naam": "Bijtrek been zit op horde",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Trial leg",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Hoge knie richting de borst",
    "https://www.instagram.com/reel/DVrUa-hiPQo/?igsh=Mmhva253YWgxNGx1"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.instagram.com/reel/DVrUa-hiPQo/?igsh=Mmhva253YWgxNGx1",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "dead-bug",
  "naam": "Dead bug",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bird-dog-db-arm-row",
  "naam": "Bird dog db arm row",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Core, pull",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "v-up-hold-ballon-hoog-houden",
  "naam": "V-up hold ballon hoog houden",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "handstand-walk-tegen-muur",
  "naam": "Handstand walk tegen muur",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Core, armen en schouders versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://www.instagram.com/p/DLZaQ_DoXsL/?igsh=MTh6MHV4Y3ZqbnR3Ng=="
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.instagram.com/p/DLZaQ_DoXsL/?igsh=MTh6MHV4Y3ZqbnR3Ng==",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "hip-medbal-push",
  "naam": "Hip medbal push",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Medicine bal weg duwen met de knie vanuit een hup, geïnitieerd vanuit de heupen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "rdl-sl-rdl",
  "naam": "RDL / SL RDL)",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Hinge and bend, versterken van gluetes and hamstring",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "copenhagen-planks",
  "naam": "Copenhagen planks",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "seated-box-jump",
  "naam": "Seated box jump",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Explosiveit en concentrisch versterken van quads",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-hiptrust",
  "naam": "SL hiptrust",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Essentric heupen versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Rechte rug, aanspannen core"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "calf-raises",
  "naam": "Calf raises",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Kuiten versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "calf-push",
  "naam": "Calf push",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Isometrics de kuiten, enkes en voeten versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Spanning in de kuiten voelen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "calf-up-holds",
  "naam": "Calf up holds",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Isometrische versterken van voet, enkel en kuiten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Houd de voet zo hoog mogelijk, helemaal recht."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "mockey-kicks",
  "naam": "Mockey kicks",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Knieen en handen zitten met rechte rug, met elastiek tussen benen, een been omhoog duwen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "step-ups",
  "naam": "Step ups",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Quads, gluetes, stabiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Triple extention op de weg omhoog."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "good-morning",
  "naam": "Good morning",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "swiss-ball-hamstring-bridge-curls",
  "naam": "(Swiss ball)Hamstring bridge(Curls)",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Hamstrings en heupen versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hamstring-bridge-holds-sl",
  "naam": "Hamstring bridge holds(SL)",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Isometrisch hamstrings en heupen versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Heupen hoog houden",
    "Kan met bal of pion onder billen.",
    "Tussen boxen en/of met stok op heupen(rechthouden)"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-eccentric-glute-bridge",
  "naam": "SL Eccentric Glute Bridge",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Eccentric capaciteit vergroten. glutes, hamstrings",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Gecontroleerd omlaag bewegen, heel erg langzaam"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hamstring-bridge-extend",
  "naam": "Hamstring bridge extend",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Hamstring versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-bridge-db-press",
  "naam": "SL bridge + db press",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Hamstring, gluets versterken. Pushen in verticale richting",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hamstring-bridge-walkout",
  "naam": "Hamstring bridge walkout",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Hamstrings en heupen versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bij-elkaar-op-de-rug",
  "naam": "Bij elkaar op de rug",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "plank-walk",
  "naam": "Plank walk",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Core en schouders stabiliteit verbeterne",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "rudby-walk-hops",
  "naam": "Rudby walk/hops",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Core, schouders stabiliteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Maak interesenat met pion op rug of doel raken etc"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "scorpioen",
  "naam": "Scorpioen",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Core, schouders stabiliteit, balans",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Heupen hoog houden"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kruiwagen",
  "naam": "Kruiwagen",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Zijwaarts, achteruit, omhoog op een bank, tennisbal overgooien van hand naar hand",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kruiwage-om-gedraaid-buik-omhoog",
  "naam": "Kruiwage om gedraaid(buik omhoog",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kruigwagen-race",
  "naam": "Kruigwagen race",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Fun",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bear-crawl",
  "naam": "Bear crawl",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Mobiliseren, core en schouder stabiliteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Rug blijft recht. romp beweegt zo min mogelijk van links naar rechts",
    "https://www.youtube.com/watch?v=llktj6JoTsA"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.youtube.com/watch?v=llktj6JoTsA",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "kreeft-walk",
  "naam": "Kreeft walk",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Heup kracht en schouder stabiliteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Heupen zo hoog mogelijk houden"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "monkey-walk-zijwaarts",
  "naam": "Monkey walk(zijwaarts)",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Mobiliseren & schouder stabilieit",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Armen en benen bewegen ritmisch achter elkaar. er wordt soepel vanuit de heupen en schouders bewogen.",
    "https://www.youtube.com/watch?v=XqRZNMUQDIA",
    "https://www.youtube.com/watch?v=M6ccPdcJN2I"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.youtube.com/watch?v=XqRZNMUQDIA",
      "titel": "Video voorbeeld"
    },
    {
      "type": "video",
      "url": "https://www.youtube.com/watch?v=M6ccPdcJN2I",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "holbewoner-walk",
  "naam": "Holbewoner walk",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "In plank vooruit lopen met voeten bijelkaar houden en met de voeten van links naar rechts springen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kreeft-w-tennisbal",
  "naam": "Kreeft \\w tennisbal",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "In kreefthouding tennisbal van de ene hand naar de andere hand gooien",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "crab-bear-crab",
  "naam": "Crab → bear → crab",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Medbal op buik dan zonder te vallen naar bear en terug naar grap. Kan ook met ballon",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "spiderman-crawl-w-pushup",
  "naam": "Spiderman crawl \\w pushup",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Mobiliseren, core en schouder stabiliteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Rug blijft recht.",
    "De romp mag meebewegen van links naar recht."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "aap-op-1-hand",
  "naam": "Aap (op 1 hand)",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Eerst handen naar voor, aansluiten met voeten tegelijkertijd",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bear-crawl-in-tweetal-met-stok",
  "naam": "Bear crawl in tweetal met stok",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Leg stok op rug en loop in rugby plank / bear vooruit laat de stok liggen = rug recht houden",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-deadlift-w-medbal",
  "naam": "SL deadlift \\w medbal",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Hamstrings, rug, balans",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Houd rechte rug en de balans."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-rdl-clean-db-press",
  "naam": "SL RDL + clean db press",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hamstring-gliders",
  "naam": "Hamstring gliders",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Hamstrings en gluetes versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Kan met theedoek in de kleedkamers/op de gang, dat glijdt wel"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvals-pas-zijwaarts",
  "naam": "Uitvals pas zijwaarts",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Aligty coordinatie, blessure preventie door anders te bewegen, leg strength",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvals-pas-w-pushback",
  "naam": "Uitvals pas \\w pushback",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Tot 90* diep zakken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knie acheter de billen houden(hip extension)"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvals-pas-w-been-achterlangs",
  "naam": "Uitvals pas \\w been achterlangs",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knie acheter de billen houden(hip extension)"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvals-pas-hold-w-switch",
  "naam": "Uitvals pas hold \\w switch",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Explosiviteit, en iosmetrisch",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Houd de benen in 90 graden, bovenlichaam redelijk recht"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvals-pas-hold-w-elastiek",
  "naam": "Uitvals pas hold \\w elastiek",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Core en benen isometrisch",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvalspas-walking",
  "naam": "Uitvalspas walking",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Core en hamstrings,quads",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvalspas-walking-w-twist",
  "naam": "Uitvalspas walking \\w twist",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Quats, gluetes, calfes, iso, conce & eccentrisch versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knie boven enkel, hip extensie in achterste been"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvalspas-walking-w-opendraai",
  "naam": "Uitvalspas walking \\w opendraai",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Stabiliseren van enkel en algemeen lichaams. Gluets, quats en calfes iso, concen & eccentrisch versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knie boven enkel, hip extensie in achterste been.",
    "Houd de balans, rustig uitvoeren"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvalspas-walking-w-zij-achter-hangen",
  "naam": "Uitvalspas walking \\w zij/achter hangen",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Mobiliseren rug, stabiliseren van enkel en algemeen lichaams. Gluets, quats en calfes iso, concen & eccentrisch versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knie boven enkel, hip extensie in achterste been.",
    "Houd de balans, rustig uitvoeren"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvalspas-walking-low",
  "naam": "Uitvalspas walking low",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Hamstring, gluets, quads isometrisch versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvals-pas-achteruit-naar-voren-hangen",
  "naam": "Uitvals pas achteruit/naar voren hangen",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Gluetes, calfes, quats versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvals-pas-van-box",
  "naam": "Uitvals pas van box",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Eccentric versterken van hamstring, gluets en quads",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knie mag niet naar binnen klappen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "forward-eccentric-uitvalspas",
  "naam": "Forward eccentric uitvalspas.",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Eccentric capaciteit vergroten. quads versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "--Majority of your weight on your front leg",
    "--Knee tracking over 2nd/3rd toe",
    "--Ankle, knee, hips, trunk, and pelvis are all stacked up",
    "-- Shin an trunk angle are matched",
    "-- Slow and controlled down (3-5 seconds down)"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "reverse-uitvalspas-met-tennisballen-op-de-vingers",
  "naam": "Reverse uitvalspas met tennisballen op de vingers",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Quads, gluetes, stabiliseren & versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "reverse-uitvalspas-1-hand-medbal-overhead",
  "naam": "Reverse uitvalspas 1 hand medbal overhead",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Quads, gluetes, stabiliseren & versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "reverse-uitvalspas-met-stok-in-nek-met-elastiek-en-gewicht-aan-1-kant",
  "naam": "Reverse uitvalspas met stok in nek, met elastiek en gewicht aan 1 kant",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Quads, gluetes, stabiliseren & versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "reverse-uitvalspas-met-bal-stuiteren",
  "naam": "Reverse uitvalspas met bal stuiteren",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Quads, gluetes, stabiliseren & versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "reverse-uitvalspas-pion-op-hoofd",
  "naam": "Reverse uitvalspas, pion op hoofd",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Quads, gluetes, stabiliseren & versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "heavy-eccentric-1-10sec-bulgerian-splitsquat",
  "naam": "Heavy eccentric 1:10sec bulgerian splitsquat",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Quads, gluetes, stabiliseren & versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://www.instagram.com/reel/DXRikU4kRge/?igsh=MXNzbm02bnZmNHRpbw=="
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.instagram.com/reel/DXRikU4kRge/?igsh=MXNzbm02bnZmNHRpbw==",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "armen-weg-trekken",
  "naam": "Armen weg trekken",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "TYPE of core",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "plank-run-in-groep",
  "naam": "Plank Run in groep",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Raise in warming up & core activatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Kan ook met push-up, en dan elke keer 1 push-up meer"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-bal-rol-om-de-hang-met-je-andere-hand",
  "naam": "Ligsteun + bal rol om de hang met je andere hand",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-w-bal-stok",
  "naam": "Ligsteun \\w bal+stok",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-w-pion-walk",
  "naam": "Ligsteun \\w pion walk",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Met pion op de rug over hekjes stappen in zijwaarts ligsteun wandel",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-drie-op-een-rij",
  "naam": "Ligsteun drie op een rij",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-abductor-slides",
  "naam": "Ligsteun abductor slides",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Hip en core",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-doel-gooien-of-over-gooien",
  "naam": "Ligsteun doel gooien of over gooien",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Kan met pion op de rug, voor rechthouden rug",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-rij-w-jumps",
  "naam": "Ligsteun rij \\w jumps",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Iedereen in ligsteun, 1 doet horde sprongen over de liggende personnen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-w-gewicht-doorgeven",
  "naam": "Ligsteun \\w gewicht doorgeven",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-w-bal-stuiteren-en-vangen",
  "naam": "Ligsteun \\w bal stuiteren en vangen",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-ballon-hoog-houden",
  "naam": "Ligsteun ballon hoog houden",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-cone-hoops",
  "naam": "Ligsteun cone hoops",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Vanuit ligsteun pionnen op oranje pion gooien",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-plank-w-twist",
  "naam": "Ligsteun/plank \\w twist",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "In ligsteun de knie schuin naar de elleboog duwen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-w-commando",
  "naam": "Ligsteun \\w commando",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Op commando kwartslag draaien inc pushup",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-w-been-vallen",
  "naam": "Ligsteun \\w been vallen",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Partner laat telkekens been vallen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-w-bal-rol",
  "naam": "Ligsteun \\w bal rol",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Met ellbogen op een bal, voor achter bewegen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-w-rol-en-pushup",
  "naam": "Ligsteun \\w rol en pushup",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-w-elastiek-naar-je-toe-trekken",
  "naam": "Ligsteun \\w elastiek naar je toe trekken",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-w-gewicht-pion-verplaatsen",
  "naam": "Ligsteun \\w gewicht\\pion verplaatsen",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Plaats gewicht op rug met je ene hand, haal er vanaf met je andere hand",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-w-touw-trekken-met-partner",
  "naam": "Ligsteun \\w touw trekken met partner",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Plank in tweetal met touw vastpakken en trekken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "plank-w-sl-hops",
  "naam": "Plank \\w SL hops",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "plank-met-benen-tikken-snel-wisselen",
  "naam": "Plank met benen tikken(snel wisselen)",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "plank-w-opensluit",
  "naam": "Plank \\w opensluit",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "plank-backwards",
  "naam": "Plank backwards",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Met de buikomhoog planken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Kan ook met knieen naar je toe trekken voor onderste buikspieren"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "plank-ligsteun-cone-flip",
  "naam": "Plank / ligsteun cone flip",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Pion flippen en laten staan vanuit ligsteun",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "side-plank-w-hekje-onder-heupen",
  "naam": "Side plank \\w hekje onder heupen",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Core, hooghouden van de heupen. Balans houden.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "side-plank-w-knie-intrekken",
  "naam": "Side plank \\w knie intrekken",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Doe ook adnere voet op de grond"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "tweetal-plank-bal-rol-w-knie",
  "naam": "Tweetal plank + bal rol \\w knie",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Duw bal met de knie als een mountaiclimber naar voor. stop de bal door push up te doen en de bal recht onder de borst te stoppen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "rek-wall-plank-holds",
  "naam": "Rek/wall plank holds",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Met armen tegen muur\\ stang vast pakken, knieen in 90 graden, en dan 1 arm los halen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Rug & heupen recht, core aanspannen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "schoulder-taps",
  "naam": "Schoulder taps",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Core,schouders stabiliteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "plank-turn-overs",
  "naam": "Plank turn-overs",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Core, schouders stabiliteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "tentje",
  "naam": "Tentje",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Fun, core, schouder stabiliteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "mountain-climbers",
  "naam": "Mountain climbers",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Core, schouder stabiliteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Core stilhouden, knie ver naar voren."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ligsteun-met-handen-op-gymbal",
  "naam": "Ligsteun met handen op gymbal",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Ander kan eventueel met zn handne op de bal slaan voor disbalans creeren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://www.instagram.com/reel/DYVgV50xiJR/?igsh=MXFtcXVjZXhlbTZ1dQ=="
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.instagram.com/reel/DYVgV50xiJR/?igsh=MXFtcXVjZXhlbTZ1dQ==",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "optrekken",
  "naam": "Optrekken",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Pulling voor versterken van rug, shouders, borst armen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "pull-push",
  "naam": "Pull + push",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Armen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "incline-pushup",
  "naam": "Incline pushup",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "decline-pushup",
  "naam": "Decline pushup",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Makkerlijkere variant voor borst en armspieren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Ellebogen langs het lichaam"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hindoein-pushup",
  "naam": "Hindoein pushup",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Kracht in biceps & tricep, mobiliseren rug",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Ellebogen langs het lichaam.",
    "Benen gestrekt,",
    "https://www.youtube.com/watch?v=74-qvEvuZ8Q"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.youtube.com/watch?v=74-qvEvuZ8Q",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "sl-stand-db-press",
  "naam": "SL stand db press",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Zie stabiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bring-selly-up-spel",
  "naam": "Bring selly up spel",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Isometrisch arm & borst",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "tricep-dips",
  "naam": "Tricep dips",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Triceps versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "schoulder-press",
  "naam": "Schoulder press",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Schouders versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "push-bench",
  "naam": "Push/bench",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Armen, schouders en core. coördinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ukrain-twist",
  "naam": "Ukrain twist",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvals-pas-hold-zijwaarts-medbal-gooien",
  "naam": "Uitvals pas hold, zijwaarts medbal gooien",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Rotate & lunge, met core activate. Isometrisch versterken van knie, quads, hamstring",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvals-pas-met-twist",
  "naam": "Uitvals pas met twist",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Rotate & lunge, met core activate. Isometrisch versterken van knie, quads, hamstring",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-squat-w-enken-op-knie",
  "naam": "Sl squat \\w enken op knie",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Mobiliseren van de heup i.c.m essentric de gluetes,hamstrings&quads versterken.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-squat-step-down",
  "naam": "SL squat step-down",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Essentric de gluetes,hamstrings&quads versterken, stabiliseren van enkel, voet, knie & heup",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knie naar buiten houden.",
    "Balans",
    "Kan met medbal overgooien of tegen de muur"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "step-up-slow-down",
  "naam": "Step up slow down",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Eccentric capaciteit vergroten. hamstrings, quads en gluets versterken. balans",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Gecontroleerd langzaam omlaag. knie rechtuit zonder collaps"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-squat-flow-down-two-feet-fast-up",
  "naam": "Sl squat flow down, two feet fast up",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Meer power output on de weg omhoog.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-squat-slow-down-fast-up",
  "naam": "Sl squat, slow down, fast up",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Essenctric hamstrings, gluetes en quads versterken. balans houden. Power door snel op",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bulg-split-squat",
  "naam": "Bulg split squat",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Hamstrings & hip extension",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knie blijft boven enkel.",
    "Achterste knie in achter de billen(hip extension)",
    "(Ander in iso uitvals pas hold) als variatie"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "splitsquat-slow-down",
  "naam": "Splitsquat, slow down",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Essentric hamstring, gluetes & quads versterken. stabilieren knie, enkel, heup",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Beetjhe naar voren hangen met bovenlichaam voor gluetes"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "jumps-squat-w-weight",
  "naam": "Jumps squat \\w weight",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Quads versterken in een explosievie situatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Pauze tussen door voor betere power output. hoeft niet heel laag"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "wall-sit-met-touw-vastpakken-in-tweetal",
  "naam": "Wall sit met touw vastpakken in tweetal",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "wall-sit",
  "naam": "Wall sit",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Iosmetrics quads versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Benen in 90 graden"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "wall-sit-w-elastiek-om-benen",
  "naam": "Wall sit \\w elastiek om benen",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Iosmetrics quads & gluetes versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Benen in 90 graden"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "squat-cirkel",
  "naam": "Squat cirkel",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Fun way quads versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "normale-squat-handen-achter-hoofd-bovenhoofd",
  "naam": "Normale squat (handen achter hoofd, bovenhoofd)",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Mobiliseren van heupen, kracht in gluetes en quats",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Kijk naar voor. rechte rug.",
    "Heupen zijn minimaal parallen aan de knieen.",
    "Enkel, knie en heup blijven in ee lijn"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "squat-met-stok-op-schouders",
  "naam": "Squat met stok op schouders",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Leren front squaten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Kijk naar voor. rechte rug.",
    "Heupen zijn minimaal parallen aan de knieen.",
    "Enkel, knie en heup blijven in ee lijn"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "squat-met-tennis-bal-tussen-twee-vingers",
  "naam": "Squat met tennis bal tussen twee vingers",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Langzaam gecontroleerd omlaag",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Langzaam gecontroleerd omlaag"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "squat-met-pion-op-hoofd",
  "naam": "Squat met pion op hoofd",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Langzaam gecontroleerd omlaag",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "squat-met-frisbee-en-tennisbal",
  "naam": "Squat met frisbee en tennisbal",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Langzaam gecontroleerd omlaag",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "squat-slow-down-5-sec",
  "naam": "Squat slow down(5-sec)",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Eccentric versterken van gluets, hamstrings and quats",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Kijk naar voor. rechte rug.",
    "Heupen zijn minimaal parallen aan de knieen.",
    "Enkel, knie en heup blijven in ee lijn"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "squat-op-balans",
  "naam": "Squat op balans",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Kijk naar voor. rechte rug.",
    "Heupen zijn minimaal parallen aan de knieen.",
    "Enkel, knie en heup blijven in ee lijn"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "spider-man-squat",
  "naam": "Spider man squat",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Adductors",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "low-squad-walks-zijwaarts",
  "naam": "Low squad walks zijwaarts",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Quats iso trainen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Houd rug recht",
    "Voet, knie, heup in een lijn."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "low-squad-bunny-hups",
  "naam": "Low squad bunny hups",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "In het zand. vooruit huppen in squat positie blijf daar ook)",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "squat-hold-jump",
  "naam": "Squat hold + jump",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Isometrisch quads versterken + explosiviteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stop-jump-w-half-squat-hold",
  "naam": "Stop jump \\w half squat hold",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Isometrisch en eccenrische quads en hamstring versterken. Balans en force absorbtion",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Blijf laag zitten in de hold fase, gebruik armen voor stabiliteit. blok niet op de tenen bij landing"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "mini-bands",
  "naam": "Mini bands",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "TODO",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "balans",
  "naam": "Balans",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "voeten",
  "naam": "Voeten",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Op de tenen lopen door het zand en andere zand oefenignen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "zandbak-training",
  "naam": "Zandbak training",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Aerobic based, kracht en explosiviteit training",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Techniek etc negeren."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "verhoging-met-gat-er-tussen",
  "naam": "Verhoging met gat er tussen",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Kracht en reactiveit",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Brede verhoging met gat er tussen",
    "Setup blok of bank bv.",
    "Daarop",
    "(Bunny, drop jump bunny), splitsprongen tussen bank, SL seated squat, seated Squad, hamstring bridges, bulgarian split Squad.",
    "https://youtu.be/WcTsVB8LxVA?si=aYJZ_lOv1Jd0-VnM"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/WcTsVB8LxVA?si=aYJZ_lOv1Jd0-VnM",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "armen-in-rondjes-draaien",
  "naam": "Armen in rondjes draaien",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Schouder stabiliteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "fietsen",
  "naam": "Fietsen",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Balans & onderste buikspieren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "leg-raises-scharen-v-up-sit-up-tenen-touch",
  "naam": "Leg raises / scharen / V-up / sit-up, tenen touch",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "super-man",
  "naam": "Super man",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ringen-ring-challange",
  "naam": "Ringen, ring challange",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "In de ringen hangen, met 1 hand, in die arm hangt een ring, deze moet zonder te vallen naar de andere kant",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "straight-arm-cycles",
  "naam": "Straight arm cycles",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Schouder uithoudingsvermogen kracht ontwikkelen, stabiliteit, belastbaarheid van de schouders",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Armen blijven recht.",
    "Kan met gewicht van 1kg??"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "nordics-in-tweetal",
  "naam": "Nordics in tweetal",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Essentric & iosmetric de hamstrings versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Rechte rug, langzaam omlaag zakken. tenen in de grond wijzen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "push-pull-sleds",
  "naam": "Push&pull sleds",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Gluets, hamstrings en quads versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "elastiek-om-benen-1-squats-2-om-voet-rdl-3-om-voet-knie-omhoog-4-om-enkel-andere-been-hamstring-curl",
  "naam": "Elastiek om benen; \n1. squats.\n2. om voet RDL.\n3.om voet knie omhoog\n4. om enkel, andere been hamstring curls.\n5. Elastiek om enkel, zijwaarts been raises.",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "sprint",
    "horden",
    "hoog",
    "ver",
    "kogel",
    "discus",
    "speer"
  ],
  "doel": "Actieveren van hamstring, gluets & quads. Adductors",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "eend-walk",
  "naam": "Eend walk",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Bovenlichaam blijft rechtop. knieen draaien van binnen naar buiten. er wrodt op de voorvoeten bewogen",
    "https://www.youtube.com/watch?v=IFPEwoF8QyY"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.youtube.com/watch?v=IFPEwoF8QyY",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "knie-naar-borst",
  "naam": "Knie naar borst",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hamstrings & hip flexsors mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "knie-op-horde",
  "naam": "Knie op horde",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hamstrings mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Houd 90 graden met bovenbeen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "appeltjes-plukken",
  "naam": "Appeltjes plukken",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Kuiten",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "grond-vegen",
  "naam": "Grond vegen",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hamstrings mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "been-zwaaien",
  "naam": "Been zwaaien",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hip en hamstrings losmaken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvalspas-w-nakijken-inc-duif-of-enkel-vastpakken",
  "naam": "Uitvalspas \\w nakijken(inc duif of enkel vastpakken",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hip&rug mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "backrol-to-squat",
  "naam": "Backrol to squat",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Mobiliseren knieen en wervels",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-zit-reach",
  "naam": "Horde zit + reach",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hip mobiliseren en hamstring losmaken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Kan ook met medicine bal om je voet heen rollen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "enkel-naar-de-borst",
  "naam": "Enkel naar de borst",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hip mobiliseren & kuiten rekken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-stand-w-hip-open",
  "naam": "SL stand \\w hip open",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hip mobilisren & balans",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "deep-squat-w-straight-arms",
  "naam": "Deep squat \\w straight arms",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hip mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "deep-squat-w-arm-open-draaien",
  "naam": "Deep squat \\w arm open draaien",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hip mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Enkel, knie en heup in 1 rechte lijn.",
    "Platte voet bij squat"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "onder-over-horde",
  "naam": "Onder over horde",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hip mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-horde-stappeni-achteruit",
  "naam": "Horde: horde stappenI(achteruit)",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hip mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Met armen op de schouders, voor meer heup focus"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "spider-man",
  "naam": "Spider man",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hip mobiliseren & balans",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "deep-sqaut-sit-to-piston-squat",
  "naam": "Deep sqaut sit to piston squat",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hip mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bruggetje-in-ringen-of-voeten-op-verhoging",
  "naam": "Bruggetje(in ringen, of voeten op verhoging)",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Rug mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "wide-stand-floor-touch",
  "naam": "Wide stand floor touch",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Rug en hammies",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "rocking-frog-stretch",
  "naam": "Rocking frog stretch",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hip mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "lying-straight-leg-cycles",
  "naam": "Lying straight leg cycles",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hip mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kneeling-hip-flex-stretch",
  "naam": "Kneeling hip flex stretch",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hip mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kneeling-trorso-rotait",
  "naam": "Kneeling trorso rotait",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Rug mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "limbo-dansen",
  "naam": "Limbo dansen",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Rug mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "enke-achter-tikken",
  "naam": "Enke achter tikken",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Rug mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Heupen naar voren duwen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "schommelen",
  "naam": "Schommelen",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Rug mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "rups-achteruit",
  "naam": "Rups(achteruit)",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Rug mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Benen gestrekt houden tijdens het uit wandelen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "olifant-walk",
  "naam": "Olifant walk",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Rug & heupen mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Benen bijna gesterkt houden."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "molenwiek",
  "naam": "Molenwiek",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Rug mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "leizen-draaien-achteruit",
  "naam": "Leizen draaien(achteruit)",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Heup mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Bovenlichaam blijft rechtop.",
    "De knie wordt tot 90* opgebracht.",
    "Maximale rotatie in de heupen.",
    "Er wordt op de voorvoeten gedraaid",
    "https://www.youtube.com/watch?v=sZpkTYHNk6Y"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.youtube.com/watch?v=sZpkTYHNk6Y",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "koprol-into-sl-squat-jump",
  "naam": "Koprol(into SL squat \\ jump)",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kleermakerzit-tot-stand",
  "naam": "Kleermakerzit tot stand",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Heup mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "De rug blijft recht.",
    "Bovenlichaam blifjt recht op.",
    "Houd controlle.",
    "De voeten staan zo dicht mogelijk bij elkaar",
    "https://www.youtube.com/watch?v=m_19laygrTo"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.youtube.com/watch?v=m_19laygrTo",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "hip-mobility-walk",
  "naam": "Hip mobility walk",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Heup/ hamstrings? mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Bovenlichaam rechtop, rug recht, knie wordt 90* geplaatst.",
    "Controlle"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "deep-squat-into-knie-naar-grond",
  "naam": "Deep squat into knie naar grond",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Heup mobiliseren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Bovenlichaam & rug recht, controlle,"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "randslag",
  "naam": "Randslag",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "handstand",
  "naam": "Handstand",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "door-de-eigen-handen-lopen",
  "naam": "Door de eigen handen lopen",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Mobiliseren van heupen, rug. ?",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://www.youtube.com/watch?v=KyqXFqNUjfg"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.youtube.com/watch?v=KyqXFqNUjfg",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "schouders-landen",
  "naam": "Schouders landen",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Op de hoogspring mat, op de schouders landen en heupen hoog",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "rug-handstand",
  "naam": "Rug -> handstand",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Op de hoogspring mat, op de schouders landen en vanuit de armen omhoog komen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hond",
  "naam": "Hond",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Verbeter houding en mobiliseer/stretch m.piriformis",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "wide-stand-squat",
  "naam": "Wide stand squat",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Mobiliseren knie & heup",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "wide-stand-squat-w-knie-naar-binnen",
  "naam": "Wide stand squat \\w knie naar binnen",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Mobiliseren knie, heup en enkel",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "rotate-spine",
  "naam": "Rotate spine",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Mobiliseren wervels",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "90-90-neus-naar-knie",
  "naam": "90/90, Neus naar knie",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ruitenwissers",
  "naam": "Ruitenwissers",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Mobiliseren heupen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "tensor-knie-stretch",
  "naam": "Tensor knie stretch",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Tensor, quads stretch",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvals-pas-met-elleboog-naar-enkel",
  "naam": "Uitvals pas met elleboog naar enkel",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Mobiliseren heupen & leg strength",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "dippen",
  "naam": "Dippen",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Mobiliseren heuepn & rug",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "zijwaarts-uitvals-pas",
  "naam": "Zijwaarts uitvals pas",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Moblilseren liesen, leg strength",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "90-90-met-tennisbal-overgooien-van-hand-naar-haar",
  "naam": "90/90, Met tennisbal overgooien van hand naar haar",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Mobiliseren heupen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvals-pas-met-rotatie-spin",
  "naam": "Uitvals pas met rotatie spin",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Spine in alle drie de vlakken los maken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "spiderman-squats-zijwaarts-walk",
  "naam": "Spiderman squats zijwaarts walk.",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Openen van de heupen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-stand-w-leg-raises-op-zij-naarvoor",
  "naam": "SL stand \\w leg raises op zij/naarvoor",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "side-bends",
  "naam": "Side bends",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Spine losmakean",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "deep-squat-naar-calf-raise",
  "naam": "Deep squat naar calf raise",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hip openers en calf versterken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "tenen-raken-met-voet-op-hek",
  "naam": "Tenen raken met voet op hek",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "knie-op-hek-tenen-raken",
  "naam": "Knie op hek, tenen raken.",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stick-overhead-turns",
  "naam": "Stick overhead turns",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Basic Spine rotatie/engine. Rug los maken.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Voeten inwaarts om heup rotatie uit te sluiten.",
    "Kan ook met medbal.",
    "In lunge, kneeling, etc"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stok-speer-neerzetten",
  "naam": "Stok / speer neerzetten",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Mobiliseren van de rug en spine",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "rups-into-koprol",
  "naam": "Rups into koprol",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hip en hamstrings + rug & algemene orientatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "spiderman-squats-into-deep-squats",
  "naam": "Spiderman squats into deep squats",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Hamstrings, heupen quats",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Blijf wel laag"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sync-koprol",
  "naam": "Sync koprol",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Met zn 4/5 tegelijkrtijk koprol, opspringen en high five",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "walnoot-positie",
  "naam": "Walnoot positie",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Ga op de hakken zitten en leg hoofd op de grond voor knieen.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "spider-man-heupen-omhoog-naar-de-andere-kant",
  "naam": "Spider man → heupen omhoog naar de andere kant",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Heupen hamstrings",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "van-rugby-plank-naar-bruggetje",
  "naam": "Van rugby plank naar bruggetje",
  "categorie": "mobiliteit",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hink-stil-achteruit-zijwaarts",
  "naam": "Hink stil (achteruit / zijwaarts)",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Stabiliseren van knie, enkel, heup",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knie snel stil houden, mag absoluut niet naar binnen zakken.",
    "Bovenlichaam rechtop houden. enkel, knie en heup in een lijn bij landing"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hink-stil-met-draai",
  "naam": "Hink stil met draai",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Kwartslag of halve draai maken en dan stabiliseren.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hink-stil-met-grond-raken",
  "naam": "Hink stil met grond raken",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Deep door zakken bij een hink stil. Kan ook door dingen te verplaatsen op te pakken van de grond",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "zijwaarts-hink-stil-hop-side-lunge",
  "naam": "Zijwaarts hink stil(hop) + side lunge",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Stabiliseren van knie, enkel heup. beetje explosiviteit en kracht in gluets en hamstring en quats",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-squat-varianten",
  "naam": "SL squat varianten",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Activeren&Kracht",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Ook met voet op de knie"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "1-been-zwaaien",
  "naam": "1 Been (zwaaien)",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Met ogen dicht",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "1-been-zwaaien-en-de-andere-arm-mee-zwaaien",
  "naam": "1 Been zwaaien en de andere arm mee zwaaien",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "rondjes-draaien-stil-in-kniehef",
  "naam": "Rondjes draaien+ stil in kniehef",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Coördinatie & balans",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "loopscholing-zonder-schoenen",
  "naam": "Loopscholing zonder schoenen",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "standing-drills-zonder-schoenen",
  "naam": "Standing drills zonder schoenen",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Stabiliseren van voet, enkel, knie, heup & loop techniek",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-high-knee-running-switch-in-place",
  "naam": "SL high knee running switch in place",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Stabiliseren van voet, enkel, knie, heup & loop techniek",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Snelle switch en snel stil staan"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-ball-catch",
  "naam": "SL ball catch",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Stabiliseren van voet, enkel, knie, heup. Coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Focus op sterke core, werpen maakt niet uit"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-standing-running-pose-switch",
  "naam": "SL standing running pose switch",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Stabilieren van voet, enkel, knie heup",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Kan ook met stok voor houden, stok lop en 1-2 switch doen en weer vangen van de stok"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-standing-medbal-doorgeven",
  "naam": "SL standing medbal doorgeven",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Stabiliseren van voet, enkel, knie, heup. Coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knie altijd hoog houden. triple extension"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-standing-op-balans-platform",
  "naam": "SL standing op balans platform",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Stabiliseren van voet, enkel, knie, heup. Coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-overhead-bar-hold",
  "naam": "SL overhead bar hold",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Stabiliseren van voet, enkel, knie, heup. Coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Core aanspannen en been stabiel houden . triple extension"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-stand-vert-db-press",
  "naam": "SL stand + vert. db press",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Stabilieren van de gehele keten. Vertical push",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hink-met-medbal-stok",
  "naam": "Hink met medbal/stok",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Stabiliseren van voet, enkel, knie, heup. Coordinatie. Force absorbtion",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Core aanspannen en been stabiel houden bij de landing. triple extension"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "viegtuig-opendraai",
  "naam": "Viegtuig(+opendraai)",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Stabiliseren van knie, heup & enkel",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Rechte been achter, lichaam als een plank",
    "Kan met gewicht of tijdens hip openers/ appelpluk"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "vliegtuig-sl-hop-hink-stil",
  "naam": "Vliegtuig + SL hop (hink stil",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Stabiliseren van voet, enkel, knie heup.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knie snel stil houden, mag absoluut niet naar binnen zakken.",
    "Bovenlichaam rechtop houden. enkel, knie en heup in een lijn bij landing"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "koprol-sl-squat-omhoog",
  "naam": "Koprol -> SL squat omhoog",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Mobiliteit en stabiliseren van knie, heup&enkel",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Snelheid vanuit rol meenemen in squat.",
    "Knie naar buiten duwen & boven de enke/voet houden"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-pion-reach",
  "naam": "SL pion reach",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Mobiliteit en stabiliseren van knie, heup&enkel",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "uitvals-pas-w-enkel-tik",
  "naam": "UItvals pas \\w enkel tik",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Kracht, balans & mobiliteit in de rug",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "omduwen-omtrekken",
  "naam": "Omduwen & omtrekken",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Stabilieren van voet, enkel, knie heup",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "met-pitten-zak-op-hoofd-lopen",
  "naam": "Met pitten zak op hoofd lopen",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Controle houden over core/bovenlichaam + front-side mecanics",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Armen mee als sprint actions"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stil-deep-hink",
  "naam": "Stil deep hink",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "1-been-schuin-rondjes-draaien-en-andere-hand-schuin-boven-rondjes-draaien",
  "naam": "1 Been schuin rondjes draaien en andere hand schuin boven rondjes draaien.",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hip-swing-in-place-bijna-naar-vliegtuig-houding-dan-omhoog-komen-en-het-been-naar-voor-swingen-varia",
  "naam": "Hip swing in place, bijna naar vliegtuig houding dan omhoog komen en het been naar voor swingen. Variant met jump naar voren, voor een hink stil.",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hink-stil-op-de-hoog-mat-combineer-met-koprol-handstand-lang-gestrekte-koprol-en-languit-landlen",
  "naam": "Hink stil op de hoog mat. Combineer met koprol / handstand / lang gestrekte koprol en languit landlen",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Dynamische hink stil",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "1-benige-push-up-opspringen-vanaf-1-been-en-stil-staan-op-landing",
  "naam": "1 Benige push-up + opspringen vanaf 1 been en stil staan op landing",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Dynamische hink stil en arm kracht",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/e3VLE4hs41o?si=n2lnD2DXH716ROXw"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/e3VLE4hs41o?si=n2lnD2DXH716ROXw",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "core-stabiliteit-cod",
  "naam": "Core, Stabiliteit & COD",
  "categorie": "kracht",
  "onderdelen": [
    "algemeen",
    "horden",
    "hoog",
    "ver",
    "sprint"
  ],
  "doel": "Stapel pionnen op de lijn zetten telkens nieuwe halen vanuit het midden. Ook hinken, plank walk en zijwaarts plank walk ophalen. Kan ook weg halen en terug leggen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/FF0KsKqVqqY?si=muXqe1fBDVos6sfL"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/FF0KsKqVqqY?si=muXqe1fBDVos6sfL",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "explosieve-sprongen-verticaal",
  "naam": "Explosieve sprongen verticaal",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Explosieve sprongen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "explosieve-sprongen-horizontaal",
  "naam": "Explosieve sprongen horizontaal",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Explosieve sprongen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "acceleraties",
  "naam": "Acceleraties",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Sprint",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "wedstrijd-aanloop",
  "naam": "Wedstrijd aanloop",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Aanloop perfectioneren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Eigen verbeterpunten.",
    "Druk leggen op halen van hoogte inc straf.",
    "Reflextie is belangrijk"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hekjes-loop",
  "naam": "Hekjes loop",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Leren actieve aanlopen en lopen met de jusite houding",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Hoge knieen en actieve voetplaatsing onder het lichaam"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "pion-loop",
  "naam": "Pion loop",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Ritme behouden in de aanloop en/of door blijven lopen in de bocht",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Het ritme moet hoog blijven met behoud van de juiste loop techniek"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "pion-loop-op-kleur",
  "naam": "Pion loop op kleur",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Doorversnellen in de bocht",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Het ritme moet hoog blijven met behoud van de juiste loop techniek"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "met-stok-lopen",
  "naam": "Met stok lopen",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Met recht bovenlichaam aanlopen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Stok blijft boven hoofd, met gestrekte armen, lichaam is een potloot."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "8-tjes-lopen",
  "naam": "8'Tjes lopen",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Leren van de bocht te lopen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Actieve voetplaatsing onder het lichaam & hangen in de bochten."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "lijnen-loop",
  "naam": "Lijnen loop",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Zien waar je loop in de bocht. Welke lijn pak je?",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Varieer in de lijnen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hangen-in-de-stok-w-reactie",
  "naam": "Hangen in de stok \\w reactie",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Blijfen hangen en als er wordt losgelaten ook doorlopen in de bocht met een hangende houding.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Actieve voetplaatsing onder het lichaam & hangen in de bochten."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "met-stok-bocht-lopen",
  "naam": "Met stok bocht lopen",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Hangen in de bocht",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Als een rechte potloot in de bochthangen, behoud van acteive loopstijl"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bocht-lopen-zonder-referentie",
  "naam": "Bocht lopen zonder referentie",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Op gevoel leren lopen, en dus niet te hoeven focussen op de mat",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Hangen in de bocht & actieve loopstijl.",
    "Voeten onder de COM, armen meenemen."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "huppel-circkel",
  "naam": "Huppel circkel",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Leren in een bocht te lopen, maar dan gevarieert.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "spiraal-loop",
  "naam": "Spiraal loop",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Leren van de bocht te lopen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Blijf actief lopen en al met het hele lichaam hangen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "rotonde-loop",
  "naam": "Rotonde loop",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Op een leuke manier leren lopen in een bocht",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Meer voor fun, dus zolang de snelheid hoog blijft is het goed"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "vliegtuig-loop",
  "naam": "Vliegtuig loop",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Leren hangen in de bocht",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Met het hele lichaam blijven hangen."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "cirkel-loop-met-afzet",
  "naam": "Cirkel loop met afzet",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Leren lopen van de bocht & afzetten",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "loopscholing-in-cirkel",
  "naam": "Loopscholing in cirkel",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "mat-is-heet-eng-blijf-er-vanaf",
  "naam": "\"Mat is heet/eng blijf er vanaf\"",
  "categorie": "cues",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Cue",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "slalom",
  "naam": "Slalom",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Hangen en gelijk de loopscholing meepakken en dus de loophouding, specifiek voor de bocht",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Actieve voetplaatsing onder het lichaam & hangen in de bochten.",
    "Platte mid voet in de bochten.voel de druk in de bocht.",
    "Kan ook met stok voor strekking"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "cirkel-loop-w-vier-hoekpunten",
  "naam": "Cirkel loop \\w vier hoekpunten",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Meer op gevoel de bochtlopen met minder dwangstellingen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Zorgen dat er in een vloeiende lijn rondom de pionnen wordt gelopen met het liefst actieve loophouding en al hangend"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "y-loop",
  "naam": "Y-loop",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Bocht leren aansnijden en rechtomhoog afzetten.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Blijf hangen in de bocht en daadwerkelijk recht omhoog afzetten, zo dicht mogelijk na het hekje op de grond landen."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "penultemet-w-hang-forceren",
  "naam": "Penultemet \\w hang forceren",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Blijven hangen in de penultemet step door de voet gefoceerd naar buiten te plaatsen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Snel in de afzet stappen.",
    "Blijven hangen in de penultemetstep"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "box-penultemet",
  "naam": "Box penultemet",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Snelle penultemet step",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte grond contacten op de platte voet."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "free-leg-take-off-voor-hoogte",
  "naam": "Free leg take-off voor hoogte",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Snelle penultemet step",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte grond contacten op de platte voet.",
    "Velle knie inzet"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ta-dam",
  "naam": "Ta-dam",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Snelle penultemet step & ritme",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Plaats voeten en snel in de afzet stappen",
    "Kan in bocht"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "korte-3-5-pas-aanloop",
  "naam": "Korte 3/5 pas aanloop",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Op lage snelheid de basisc leren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Schouders weg van de mat, actieve afzet, knie hoog en van de mat gedraaid.",
    "Kan met armen over elkaar voor meer focus op wat de benen moeten doen."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "pluk-de-appels-uit-de-boom",
  "naam": "\"Pluk de appels uit de boom\"",
  "categorie": "cues",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Cue",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "one-step-take-off",
  "naam": "One-step take-off",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Leren rechtomhoog afzetten dmv knie inzet",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Flat voet afzet. rechtom borst naar voorn. soft landen door door de knieen te gaan."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "maak-je-zo-lang-mogelijk",
  "naam": "\"Maak je zo lang mogelijk\"",
  "categorie": "cues",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Cue",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "cirkel-loop-w-afzet",
  "naam": "Cirkel loop \\w afzet",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Leren vanuit de hangende houding rechtomhoog af te zetten met actieve knie inzet evt met armen mee",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Vanuit de hangede houding moet er rechtomhoog worden afgezet met een spitse hoge knie.",
    "Armen meenemen in de afzet/sprong."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "roodkapje",
  "naam": "Roodkapje",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Ritme & rechtomhoog afzetten met een goede knie inzet",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Hoge vele knie inzet waarbij ook de armen mee bewegen."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "gallopjes",
  "naam": "Gallopjes",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Actieve afzet met velle knie inzet omhoog. Afzet pas is snel en direct naar de grond.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Platte voeten tijdens lopen & afzet.",
    "Velle knie inzet.",
    "Armen worden ondersteundend meegenomen",
    "Pionnen tussen de hekjes voor aanhouden van paslengte en dus aantal passen en de snelheid wordt gereguleerd, wat afzet omhoog bevorderd"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sprong-met-touw-raken",
  "naam": "Sprong met touw raken",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Verticale afzet",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "afzet-voor-hekje",
  "naam": "Afzet voor hekje",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Rechtomhoog afzetten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Rechtomhoog afzetten met een velle knie inzet."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "empty-mat-take-off-drill",
  "naam": "Empty mat take-off drill",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Hoge knie van de mat af draaiende. rechtop afzetten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Hoge knie van de mat af, rect omhoog afzetten"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "3-stap-sl-horde-jumps",
  "naam": "3 Stap SL horde jumps",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Velle knie inzet met voet en knie voor.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "doel-raken",
  "naam": "Doel raken",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Rechtomhoog afzetten met velle knie inzet omhoog",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Rechtomhoog afzetten met een velle knie inzet."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "basket-raken",
  "naam": "Basket raken",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Rechtomhoog afzetten met velle knie inzet omhoog",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Rechtomhoog afzetten met een velle knie inzet.",
    "Arm mee nemen omhoog"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "gallop-aanloop-w-sprong",
  "naam": "Gallop aanloop \\w sprong",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Vaak afzetten met hoge velle knie inzet. Terwijl er ook ritme en bocht gelopen wordt",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Velle hoge knieinzet die van de mat afdraaid, waardoor er op de rug geland kan worden, of rechtomhoog afzetten met de schaar sprong"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hoge-knie-van-de-mat-af-drill",
  "naam": "Hoge knie van de mat af drill",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Kan met standsprong achteruit door.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://www.instagram.com/reel/DU8rPijEVou/?igsh=eTN2aHU5ZWV4NDNx"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.instagram.com/reel/DU8rPijEVou/?igsh=eTN2aHU5ZWV4NDNx",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "sprong-met-knie-zij-als-externe-focus",
  "naam": "Sprong met knie zij als externe focus",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Indraaien van de knie na de afzet in de zweeffase",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Behoud genoeg afstand tenopzichte van de mat"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bruggetje",
  "naam": "Bruggetje",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "schouder-landingen",
  "naam": "Schouder landingen",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Leren naar achter vallen en op de schouders landen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Heupen hoog houden.",
    "Als eerst op de schouders landen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "rechtuit-latpassage",
  "naam": "Rechtuit latpassage",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Floppen met minder afzet intensiteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Buik/heupen omhoog duwen, arm en schouder worden omlaag geduwd, Deze houding lang vasthouden voor langere rotatie."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bruggetje-van-de-mat",
  "naam": "Bruggetje van de mat",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Rug mobiliteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bruggetje-met-ringen",
  "naam": "Bruggetje met ringen",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Rug mobiliteit & leren hol maken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bruggetje-into-landing",
  "naam": "Bruggetje into landing",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Rug mobiliteit & leren landen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bal-onder-lat",
  "naam": "Bal onder lat",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Hand omlaag brengen voor de latpassage",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Er moet wel eerst omhoog worden gesprongen.",
    "Hand omlaag duwen waarbij de schouders er achteraan komen."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "duw-je-buik-naar-de-lucht",
  "naam": "\"Duw je buik naar de lucht\"",
  "categorie": "cues",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Hol maken van de rug.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "flop-w-medbal",
  "naam": "Flop \\w medbal",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Rug hol maken vanuit een explosieve houding",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Kijk de bal na."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "pop-ups",
  "naam": "Pop-ups",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Rechtomhoog afzetten met velle knie inzet omhoog",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Rechtomhoog afzetten met een velle knie inzet."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "pop-ups-w-rug-landing",
  "naam": "Pop-ups \\w rug landing",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Knie wegdraaien van de mat",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Velle hoge knieinzet die van de mat afdraaid, waardoor er op de rug geland kan worden."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "tik-de-appel-uit-de-boom-met-je-knie",
  "naam": "\"Tik de appel uit de boom met je knie\"",
  "categorie": "cues",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Cue",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "knie-tot-boven-de-lat",
  "naam": "\"Knie tot boven de lat\"",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Cue",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "wedstrijd-aanloop-manipulatie",
  "naam": "Wedstrijd aanloop manipulatie",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Leren aanpassen naar omstandigheden",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Bij CLA moet je aangeven of het effecient was de beweging oplossing"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "dwang-sprongen",
  "naam": "Dwang sprongen",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Presteren onder druk",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Er moet achteraf gereflexeertd worden waarom we dit doen."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "afzet-in-richting",
  "naam": "Afzet in richting",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Afzet richting op 20-40* tenopzichte van de mat",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "standsprong-w-plyo",
  "naam": "Standsprong \\w plyo",
  "categorie": "techniek",
  "onderdelen": [
    "hoog"
  ],
  "doel": "Rotatie over de lat leren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Buik/heupen omhoog duwen, arm en schouder worden omlaag geduwd, Deze houding lang vasthouden voor langere rotatie."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sprint-snelheid",
  "naam": "Sprint snelheid",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Accleratie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "reactiviteit-basis",
  "naam": "Reactiviteit, basis",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Veel low impact, om reactief kunnen afzetten en lopen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "reactiviteit",
  "naam": "Reactiviteit",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Wat meer onderdeel specifiek & meer op snelheid, dus kortere GCT",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "runs-op-zonder-springen",
  "naam": "Runs op zonder springen",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "7-pas",
  "naam": "7 Pas",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Korte aanloop, meer denk tijd, minder vermoeiend",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Nooit minder wat je leert niet afzetten op snellere snelheid"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "9-tot-11-passen",
  "naam": "9 Tot 11 passen",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Meer snelheid, maar geen eigenaanloop",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "eigen-aanloop",
  "naam": "Eigen aanloop",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Aanloop leren aanpassen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "zone-spring-wedstrijd",
  "naam": "Zone spring wedstrijd",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Fun manier, met je volledige aanloop bezig zijn.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "moeten-halen-vanafstand",
  "naam": "Moeten halen vanafstand",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Onderdruk presteren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Moet wel goede nadruk op liggen evt straf om effect te hebben"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "moeten-springen-met-been",
  "naam": "Moeten springen met been",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Leren dat je ook met je slechte been kan springen op wedstrijden.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kijk-richitng-pion",
  "naam": "Kijk richitng pion",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Kijk richting voor de afzet & op gevoel afzetten",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "afzet-op-gefixeerde-plek",
  "naam": "Afzet op gefixeerde plek",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Varieeren in de afzet plek, met welke pas lengte spring ik het beste?",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ren-over-de-balk",
  "naam": "\"Ren over de balk",
  "categorie": "cues",
  "onderdelen": [
    "ver"
  ],
  "doel": "Kort op de afzet balk wegen(GCT is laag)",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "grijp-naar-de-grond",
  "naam": "\"Grijp naar de grond",
  "categorie": "cues",
  "onderdelen": [
    "ver"
  ],
  "doel": "Grijpende afzet maken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "van-lage-verhogen-penultemet-step-maken",
  "naam": "Van lage verhogen, penultemet step maken",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Snelle switch van de pentulemet step die op een platte voet is. Harde platte voet plaasting bij de afzet. Lichte lean naar achter met bovenlichaam bij afzet. Afzet voet is zn 20 graden van het lichaam verwijderd.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Varieer met afzet van de voet contacten, welek werkt het beste.",
    "Geef meerdere opties en laat ze voelen wat fijn is."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hippel-met-actieve-voet-strike",
  "naam": "Hippel met actieve voet strike",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Snel de voet plat plaatsen. korte grond contacten",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "repeated-one-step-take-offs-gallop-take-offs",
  "naam": "Repeated one step take-offs / gallop take-offs",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Pentulemet step verbeteren. snel in de afzet stappen.\nreactiviteit verbeteren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Platte voeten bij landing, goede knie swing. arm block. ritme is key.",
    "Gallopjes moet met hekjes en stippen voor het aangeven van ritme"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "repeated-multi-step-take-offs-3-step-ta-ta-dam-afzet",
  "naam": "Repeated multi step take-offs / 3 step ta-ta-dam afzet",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Op meer snelheid afzetten\nBlijf focussen op platte voet en recht afzet been op 20* van lichaam. Lichte lean naar achter van bovenlichaam",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Afzet voor hoogte, snel in de afzet stappen. arm block op oog hoogte",
    "Kan over hekjes als externe focus"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "huppel-step-take-off-swing",
  "naam": "Huppel-step- take-off swing",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Vanuit de heup, knie swingen. pen. step & afzet verbeteren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Hip drive vooruit. knie hoog doorswignen.",
    "Houd de afzet positie vast(take-off drive vasthouden)",
    "https://www.youtube.com/watch?v=XeV1H7N_SEs"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.youtube.com/watch?v=XeV1H7N_SEs",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "huppel-swing-alternating",
  "naam": "Huppel swing alternating",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Vanuit de heup, knie swingen. afzet drive vasthouden",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Hip drive vooruit. knie hoog doorswignen.",
    "Houd de afzet positie vast(take-off drive vasthouden). platte afzet voet",
    "https://www.youtube.com/watch?v=XeV1H7N_SEs"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.youtube.com/watch?v=XeV1H7N_SEs",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "box-drop-into-pen",
  "naam": "Box-drop into pen",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Pen. step & afzet verbeteren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Plat voet, minimale knie bend in penultemet step",
    "https://www.youtube.com/watch?v=XeV1H7N_SEs"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.youtube.com/watch?v=XeV1H7N_SEs",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "mat-drills",
  "naam": "Mat drills",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Forceren van snel plaatsen af zet pas & snel in de afzet stappen. Essentric overload door van een kleine verhoging af te lopen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Blif doorlopen over de maten als of ze er niet zijn.",
    "Platte voeten in de penultemet & afzet pas.",
    "Pendultemet step kan op voorvoet voor snelle springers."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hink-hink-stap-sprong",
  "naam": "Hink hink stap sprong",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Van uit hink, snelle 1-2(ta-dam) maken en afzetten",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "pion-op-pen-pas-plek",
  "naam": "Pion op pen. pas plek",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Geef focus waar je de pen. moet plaatsen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Zorg wel voor dat de pion niet te ver staat van de balk, anders wordt de afzet pas te lang"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "duw-het-blok-weg",
  "naam": "\"Duw het blok weg\"",
  "categorie": "cues",
  "onderdelen": [
    "ver"
  ],
  "doel": "\"Duw het blok weg\"",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "snel-naar-de-grond-willen",
  "naam": "\"Snel naar de grond willen\"",
  "categorie": "cues",
  "onderdelen": [
    "ver"
  ],
  "doel": "Snelle afzet pas maken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "trap-een-laag-hekje-om-met-je-afzet-voet",
  "naam": "\"Trap een laag hekje om met je afzet voet\"",
  "categorie": "cues",
  "onderdelen": [
    "ver"
  ],
  "doel": "Laag doorhalen van je afzet voet tijdens de penultemet step",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hink-stil-met-sprong",
  "naam": "Hink stil met sprong",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Op makkelijke manier penultemet leren. Essentric cap. vergroten, balans",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Houd de balans bij de landing"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stap-hink-stil-met-sprong",
  "naam": "Stap hink stil met sprong",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Op makkelijke manier penultemet leren. Essentric cap. vergroten, balans",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Platte voeten en snel grijpende afzet"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "one-step-blok-step",
  "naam": "One-step blok step",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Op makkelijke manier penultemet leren. Essentric cap. vergroten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Platte voeten en snel grijpende afzet"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "1-step-in-into-tak-off-huppel",
  "naam": "1 Step-in-into-tak-off huppel.",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Grond wegduwen in de penultemet step",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Platte voet in de penultemet, en de grond weg duwen.",
    "Houd het ta-dam ritme goed vast",
    "https://www.youtube.com/watch?v=XeV1H7N_SEs"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.youtube.com/watch?v=XeV1H7N_SEs",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "walking-2-step-pentultemet",
  "naam": "Walking 2 step pentultemet",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Makkelijker leren van houding in de pentultemet",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Platte voet.",
    "Torso recht op. beetje doorzakken in pentultemet . grijpende afzet. snel in de afzet stappen. lean back bij take off",
    "https://youtu.be/P_Z6-v-zRf0?si=qcK7DOthS92W28jm"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/P_Z6-v-zRf0?si=qcK7DOthS92W28jm",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "blok-stap-over-pion-afzet-voor-pion-balk",
  "naam": "Blok → stap over pion, afzet voor pion/balk",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Grote pas van penultemet en verkorte pas van afzet pas.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "swing-block-hink",
  "naam": "Swing block hink",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Block, swing en actieve afzet",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Direct stil.",
    "Blcok arm op oog hoogte.",
    "Zwing knie door vanuit heup.",
    "https://www.youtube.com/watch?v=J_0uFlwpE6I"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.youtube.com/watch?v=J_0uFlwpE6I",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "uitvals-pas-swing-leg-drive",
  "naam": "Uitvals pas swing leg drive",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Arm block ,swing actie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Swing vanuit de heup.",
    "Heup beweegt ook mee naar voren.",
    "Arm blok op oog hoogte"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "todo-specifieke-verspring-afzet-drills",
  "naam": "TODO specifieke verspring afzet drills",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "step-and-takeoff-for-ditance",
  "naam": "Step and takeoff for ditance",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Actieve voetplaatsing in de afzet. & Zwaaikniee naar voor brengen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Rechtop met bovenlichaam.",
    "Freeleg goed doorzwaaien.",
    "Arm blockt op oog hoogte"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "afzet-voor-hekje-circiuit",
  "naam": "Afzet voor hekje circiuit",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Conditioneel springen/afzetten met focus op knie inzet",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knie inzet naar voor en arm block op oog hoogte"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "afzet-met-hekje",
  "naam": "Afzet met hekje",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Knie inzet fixeren en spronghoogte vergroten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Knie snel naar voren swingen."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "blijf-je-knie-zien",
  "naam": "\"Blijf je knie zien\"",
  "categorie": "cues",
  "onderdelen": [
    "ver"
  ],
  "doel": "\"Blijf je knie zien\"",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "vlieg-je-knie-achterna",
  "naam": "\"Vlieg je knie achterna\"",
  "categorie": "cues",
  "onderdelen": [
    "ver"
  ],
  "doel": "\"Vlieg je knie achterna\"",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stok-raken-bij-afzet",
  "naam": "Stok raken bij afzet",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Lang maken bij de afzet",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Wel blijven afzetten, zo min mogelijk doorlopen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "knie-sprong",
  "naam": "Knie sprong",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Groot blijven in de lucht",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Houd het bovenlichaam ook groot & rechtop"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "chair-jump-drill-w-bar-overhead",
  "naam": "Chair jump drill /w bar overhead",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Groot blijven in de lucht",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Houd het bovenlichaam ook groot & rechtop, stok langs je oren houden"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "loop-w-stok",
  "naam": "Loop \\w stok",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Rechtop aanlopen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Stok boven, en langmaken tijdens het lopen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "aanloop-met-hekjes",
  "naam": "Aanloop met hekjes",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Op frequentie en met hoge knieen aanlopen. Ritme",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Freq blijft hoog, acteive voetplaatsing en met een liche lean naar voren aan lopen."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "de-vloer-lava",
  "naam": "\"De vloer lava\"",
  "categorie": "cues",
  "onderdelen": [
    "ver"
  ],
  "doel": "Korte GCT tijdens de aanloop",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kniehef-into-afzet",
  "naam": "Kniehef into afzet",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Ritmisch aanlopen, coordinatie voor afzet",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Platte afzet voet onder de COM, velle knie inzet naar voor, evt focus op arm"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "accelerate-alignment-attack-run-ups",
  "naam": "Accelerate-alignment-attack run-ups",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Aanloop consistency aanleren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Maak duidelijk dat de pionnen voor indicatie is."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "a-switch-w-hitchkick-action",
  "naam": "A-switch \\w hitchkick action",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Arm action van hitch-kick leren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Arm en been tegelijkertijd omlaag'"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hang-jump-op-mat",
  "naam": "Hang jump op mat",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Hang zweeffase leren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "landing-vanuit-de-ringen",
  "naam": "Landing vanuit de ringen",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "In de ringen hangen en knieën in trekken. evt met zwaai en landen op de mat.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kijk-waar-je-heen-wil",
  "naam": "\"Kijk waar je heen wil\"",
  "categorie": "cues",
  "onderdelen": [
    "ver"
  ],
  "doel": "Groot blijven in de lucht",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kijk-naar-de-lantarenpaal",
  "naam": "\"Kijk naar de lantarenpaal",
  "categorie": "cues",
  "onderdelen": [
    "ver"
  ],
  "doel": "Groot blijven in de lucht",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "maak-je-klein-bolletje-van-je-zelf",
  "naam": "\"Maak je klein bolletje van je zelf\"",
  "categorie": "cues",
  "onderdelen": [
    "ver"
  ],
  "doel": "Je compact houden in de lucht, voeten dus onder je, zodat knieen intrekken makkerlijk wordt",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bange-schild-pad-met-z-n-poten-binnen-in",
  "naam": "\"Bange schild pad met z'n poten binnen in\"",
  "categorie": "cues",
  "onderdelen": [
    "ver"
  ],
  "doel": "Je compact houden in de lucht, voeten dus onder je, zodat knieen intrekken makkerlijk wordt",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sprint-w-springtouw",
  "naam": "Sprint \\w springtouw",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Knieen intrekken en voeten onder je houden",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "met-stok-springen",
  "naam": "Met stok springen",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Groot blijven in de lucht",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Zorg er wel voor dacht lichaam en stok in een rechtlijn verticaal zijn"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bal-vangen",
  "naam": "Bal vangen",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Kijk naar voren zodat je niet ga kijken naar je landings plek, maar eerst omhoog willen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "springen-over-een-touw",
  "naam": "Springen over een touw",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Knieen intrekken en voeten onder je houden",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Daadwerkelijk knieen intrekken en onder je houden",
    "Afzet eventueel vanaf blok"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "standsprong-landing",
  "naam": "Standsprong+landing",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Explosiviteit + landing",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "3-pas-landen-met-voet-voor",
  "naam": "3 Pas landen met voet voor",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Leren de benen vooruit te schoppen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Behoud goede afzet en borst naar voor."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "van-blok-springen",
  "naam": "Van blok springen",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Geeft meer tijd om over landing of zweeffase na te denken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hoogspringmat-landing",
  "naam": "Hoogspringmat landing",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Explosiviteit + benen gestrekt naar voren brengen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "verhoging-into-landing",
  "naam": "Verhoging into landing",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Landing oefen, zonder sprong impact",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Dicht bij je voeten je billen brengen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "laat-je-zolen-zien-aan-degene-achter-de-bak",
  "naam": "\"Laat je zolen zien aan degene achter de bak\"",
  "categorie": "cues",
  "onderdelen": [
    "ver"
  ],
  "doel": "\"Laat je zolen zien aan degene achter de bak\"",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "doel-springen",
  "naam": "Doel springen",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Landing zoveel mogelijk voor je",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Maak voor ieder niveau een baan"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "heuvel-landing",
  "naam": "Heuvel landing",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Voeten naar voor bij de landing",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Intrekken van billen naar de voeten"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ritme-afzet",
  "naam": "Ritme afzet",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Hoepels op de baan zet er in af en afzet lang vasthouden , kan ook met klap onder zwaai knie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ritme-afzet-v3",
  "naam": "Ritme afzet v3",
  "categorie": "techniek",
  "onderdelen": [
    "ver"
  ],
  "doel": "Kan ook met meerdere hekjes achter elkaar, kniehef er tussen en bij een grotere afstand afzetten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/B371wxwCzZs?si=ghV08t6iWyNj2uXZ"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/B371wxwCzZs?si=ghV08t6iWyNj2uXZ",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "duw-je-knie-naar-de-horde",
  "naam": "\"Duw je knie naar de horde\"",
  "categorie": "cues",
  "onderdelen": [
    "horden"
  ],
  "doel": "Aanvallen met de knie als eerst",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "val-de-horde-aan",
  "naam": "\"Val de horde aan\"",
  "categorie": "cues",
  "onderdelen": [
    "horden"
  ],
  "doel": "Aanvallen met de knie als eerst",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "trap-de-horde-doormidden",
  "naam": "\"Trap de horde doormidden",
  "categorie": "cues",
  "onderdelen": [
    "horden"
  ],
  "doel": "Aanvallen met de knie als eerst",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sprint-na-de-horde-weg",
  "naam": "\"Sprint na de horde weg\"",
  "categorie": "cues",
  "onderdelen": [
    "horden"
  ],
  "doel": "Actief weglopen na de horde",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bijtrek-arm-houd-je-in-je-broekzak",
  "naam": "\"Bijtrek arm houd je in je broekzak",
  "categorie": "cues",
  "onderdelen": [
    "horden"
  ],
  "doel": "Trai leg arm in 90 graden bij je houden",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "pak-de-deurklink-en-trek-hem-dan-dicht",
  "naam": "\"Pak de deurklink en trek hem dan dicht\"",
  "categorie": "cues",
  "onderdelen": [
    "horden"
  ],
  "doel": "Aanvals arm uitstrekken en terug trekken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "door-de-horde-heen",
  "naam": "“Door de horde heen”",
  "categorie": "cues",
  "onderdelen": [
    "horden"
  ],
  "doel": "Sprong te verticaal → Mindset horizontale beweging bevoorderen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "laatste-pas-tik-kort-en-snel",
  "naam": "“Laatste pas: tik!” / “kort en snel”",
  "categorie": "cues",
  "onderdelen": [
    "horden"
  ],
  "doel": "Afzet te lang→ verkort laatste pas automatisch",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "zet-je-voet-onder-je-heup",
  "naam": "“Zet je voet onder je heup”",
  "categorie": "cues",
  "onderdelen": [
    "horden"
  ],
  "doel": "Afzet onder/achter lichaam → grotere projectie kracht",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "houd-de-heup-vlak-laag-boven-de-horde",
  "naam": "“Houd de heup vlak” laag boven de horde",
  "categorie": "cues",
  "onderdelen": [
    "horden"
  ],
  "doel": "Voorkomt onnodige lift",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "versnel-de-laatste-drie-passen",
  "naam": "“ Versnel de laatste drie passen”",
  "categorie": "cues",
  "onderdelen": [
    "horden"
  ],
  "doel": "Tempo vertracht → Ritmisch behoud en momentum",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "ren-weg-van-je-afzet",
  "naam": "“Ren weg van je afzet”",
  "categorie": "cues",
  "onderdelen": [
    "horden"
  ],
  "doel": "Snel afzet in de richting van de horde",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kijk-naar-je-horloge",
  "naam": "“Kijk naar je horloge”",
  "categorie": "cues",
  "onderdelen": [
    "horden"
  ],
  "doel": "Indien arm niet nara vooren gaat van het aanvals arm.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "tennisbal-in-hand",
  "naam": "Tennisbal in hand",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Handen bij je houden.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Tennisbal in hand van bijtrek- voor dichter bijhouden van arm tijdens doorhalen van bijtrekbeen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "walking-bijtrek-been-afzet",
  "naam": "Walking bijtrek been afzet",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Actieve afzet & lean in horde",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Actieve afzet in horizontale richting.",
    "Lean in horde, heupen bewegen over de horde. aanvals arm leid & trail leg in broekzak. negeer bijtrek- been op zij houding, wel dichtbij houden"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "walking-cut-step",
  "naam": "Walking cut step",
  "categorie": "cues",
  "onderdelen": [
    "horden"
  ],
  "doel": "Wandelend over de kuiten, laatste pas = over de enkels&push in de horde",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/tIrs64p51WI?si=_IAfuPXFRJOp3QYT"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/tIrs64p51WI?si=_IAfuPXFRJOp3QYT",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "lead-leg-drills",
  "naam": "Lead leg drills",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Horde drills",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "schuimblok-trappen",
  "naam": "Schuimblok trappen",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Laag over de horde",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-bijtrek-been-w-aanvals-been",
  "naam": "Sl bijtrek been \\w aanvals been",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Laag over de horde met bijtrek been ook vlak",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "pion-landing",
  "naam": "Pion landing",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Vroeg landen met externe foucs",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stip-hekje-afzet",
  "naam": "Stip/hekje afzet",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Afzet fixeren en het hoogte punt voor de horde krijgen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "5-6 Ft voor horde"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hekjes-w-afzet",
  "naam": "Hekjes \\w afzet",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Tussen pion ver afzetten voor hekje. focus op actieve knie.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://www.instagram.com/reel/C9qCCbRPJ5M/?igsh=MWpwMGw1NGtkcXp6MA=="
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.instagram.com/reel/C9qCCbRPJ5M/?igsh=MWpwMGw1NGtkcXp6MA==",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "hekjes-op-wedstrijd-afstand",
  "naam": "Hekjes op wedstrijd afstand",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Sprinten tussen hordes, snelheid behoud",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Sprinten tussen de hordes, snelheid behoud. kort over de horde, snel landen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "3-3-5-3-3-step",
  "naam": "3-3-5-3-3 Step",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Op hoge snelheid horde passeren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Door blijven sprinten tussen de hordes"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "1-step-to-extend",
  "naam": "1 Step to extend",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Snel naar de grond over brengen in drie pas. ritme aanpassen, coördinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Snel naar de grond over hekjes, dit overbrengen op de driepas"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "verkorte-3-pas",
  "naam": "Verkorte 3 pas",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Op lage snelheid werken aan techniek",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "1-pas",
  "naam": "1 Pas",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Knie inzet , actieve afzet.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "1 Pas, is voor fixatie van knie inzet, kort aan de grond"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "wedstrijd-startje",
  "naam": "Wedstrijd startje",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Horde start verbeteren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Hard doorlopen en blijven versnellen.",
    "Houd de passen onder de COM, zo min mogelijk reachen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "draai-om-start",
  "naam": "Draai om start",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Durven de eerste horde aan te vallen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "progressive-3-pas",
  "naam": "Progressive 3 pas",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Steeds meer wennen aan langere meer wedstrijd gerichte tussen afstanden",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "heen-en-weer",
  "naam": "Heen en weer",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Ritme en uithoudingsvermogen verbeteren. Goed voor in de winter.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Loop op ritme en focus op techniek."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bijna-wedstrijd-afstand",
  "naam": "Bijna wedstrijd afstand",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Op veel snelheid lopen voor wedstrijd speciale stimulans",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Houd de snelheid hoog en weinig loopjes, kwaliteit blijft hoog."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stappend-drie-pas-afzet-is-tussen-gele-hekjes",
  "naam": "Stappend drie pas afzet is tussen gele hekjes",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Actieve afzet vanaf de voorvoet forceren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Korte afzet pas, lean in de horde"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "quick-three-step-drill",
  "naam": "Quick three step drill",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Leren drie passen op hoge frequentie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Houd ritme hoog. snelle bewegingen op de voorvoet. blijf wel rechtop lopen, in de zin van geen bolle rug."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "baan-wissel-horde",
  "naam": "Baan wissel horde",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Ritme aanpassen en dus goed voor de 400mH en steeple",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-in-een-slinger",
  "naam": "Horde in een slinger",
  "categorie": "techniek",
  "onderdelen": [
    "horden"
  ],
  "doel": "Aanpassings vermogen voor de 400m horde ontwikkelen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kracht-van-armen-benen-en-enkels-voeten",
  "naam": "Kracht van armen, benen en enkels/voeten",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Activeren&Kracht",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "explosiviteit-springen",
  "naam": "Explosiviteit springen",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Explosiviteit in de benen voor achterwaartste beweging & uitstrekken",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "explsoviteit-plyometrics-voor-werpen",
  "naam": "Explsoviteit & plyometrics voor werpen",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Explosieve worpen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "afstand-indicatie",
  "naam": "Afstand indicatie",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Onder druk presteren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "standworp-reach",
  "naam": "Standworp reach",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Timing van plaatsen en indraaien",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Bij plaating de heupen naar voren brengen, kogel pas naar voor als voet is geplaatst"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "standworp-walk",
  "naam": "Standworp walk",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Timing van plaatsen en indraaien",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Lichaamsgewicht verplaatsen van achterste naar voorste been"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "straigt-standing-standworp",
  "naam": "Straigt standing standworp",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Pure focus op hoge elleboog",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Vingers in de nek houden.",
    "Hoog open blokkeren.",
    "Elleboog hoog houden"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "op-de-knieen",
  "naam": "Op de knieen",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Pure focus op hoge elleboog",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Vingers in de nek houden.",
    "Hoog open blokkeren.",
    "Elleboog hoog houden"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "straigt-standing-standworp-w-stok",
  "naam": "Straigt standing standworp \\w stok",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Pure focus op hoge elleboog",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Vingers in de nek houden.",
    "Hoog open blokkeren.",
    "Elleboog hoog houden"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "horde-leun-standworp",
  "naam": "Horde leun standworp",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Stoten met focus op het bovenlichaam",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "houd-je-vingers-in-je-nek",
  "naam": "\"Houd je vingers in je nek\"",
  "categorie": "cues",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Hoge ellboog, vingers blijven naar binnen wijzen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hoog-gordijntje-open",
  "naam": "\"Hoog gordijntje open\"",
  "categorie": "cues",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Hoog blokkeren",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stok-in-nek",
  "naam": "Stok in nek",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Uitstrekken bij afstoot",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Schouders en bovenlichaam recht boven voorste voet"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "medbal-stoot-op-achterste-voet",
  "naam": "Medbal stoot op achterste voet",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Exploviteit benen/armen & achterste been uitstrekken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Goede strekken van het achterste been"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "pion-van-plateau-pakkenk",
  "naam": "Pion van plateau pakkenk",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Laag beginnen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Van laag naar hoog bewegen, niet alleen de rug, maar ook door de benen zakken"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "medbal-van-pion-pakken",
  "naam": "Medbal van pion pakken",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Laag beginnen en hoog eindigen. Heup als eerst indraaien",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Van laag naar hoog bewegen, niet alleen de rug, maar ook door de benen zakken"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "eerst-grond-vegen-dan-ook-gordeintje-openen",
  "naam": "\"Eerst grond vegen, dan ook gordeintje openen\"",
  "categorie": "cues",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Van laag achter, naar hoog voor",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "elastiek",
  "naam": "Elastiek",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Gefixeerd naar achter blijven tijdens het plaatsen van de voet bij de balk",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Blijf met schouders achter de standvoet, zodat je ook naar achter blijft hangen als je gestapt hebt"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stap-stap-w-medbal",
  "naam": "Stap-stap \\w medbal",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Naar achterblijven kijken zonder focus op stoten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Bij voet plaatsing bij de balk ben je nog steeds laag achter"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stap-stap-zonder-indraai",
  "naam": "Stap-stap zonder indraai",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Naar achterblijven kijken zonder focus op stoten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Bij voet plaatsing bij de balk ben je nog steeds laag achter. met zowel benen als bovenlichaam"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "achter-een-horde-stok-blijven",
  "naam": "Achter een horde/stok blijven",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Focus op achterblijven en dus het uitstellen van de worp",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Lang laag achter blijven, dusdanig dat je met je schouders achter de horde blijft op het moment van indraaien."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "blijf-zo-vermogelijk-van-de-balk",
  "naam": "\"Blijf zo vermogelijk van de balk\"",
  "categorie": "cues",
  "onderdelen": [
    "kogel"
  ],
  "doel": "\"Blijf zo vermogelijk van de balk\"",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stoot-over-touw",
  "naam": "Stoot over touw",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Hoog afstoten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Zorg dat het touw niet te hoog is"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stoot-over-de-bomen-lanterenpaal",
  "naam": "\"Stoot over de bomen/lanterenpaal\"",
  "categorie": "cues",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Hoog afstoten",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stand-w-horde",
  "naam": "Stand \\w horde",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Heup inzetten maar wel blokken",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Niet doordraaien of door de horde vallen en de horde blijft staan"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "read-leg-straigth-up-medbal-standwerp",
  "naam": "Read-leg straigth-up medbal standwerp",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Uitstrekken van het achterste been",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hekjes-met-knie-omstoten",
  "naam": "Hekjes met knie omstoten",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Indraaien, met knie hekje omstoten & terug en dan nog een keer met stoot",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://www.instagram.com/reel/DSkfOw3DOWp/?igsh=NHRpd2U1M3V5NTlu"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stoot-w-voet-op-stip",
  "naam": "Stoot \\w voet op stip",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Aanleren van de juiste voethouding",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "De voeten zo neerzetten dat ze uitelkaar staan, en dus de heupen naar voren kunnen gaan tijdens het indraaien"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stok-tussen-voeten",
  "naam": "Stok tussen voeten",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Aanleren van de juiste voethouding",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "De voeten zo neerzetten dat ze uitelkaar staan, en dus de heupen naar voren kunnen gaan tijdens het indraaien"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "voethouding-veranderen",
  "naam": "Voethouding veranderen",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Zoeken naar lekkere houdingen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stap-over-pion",
  "naam": "Stap over pion",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Afstand naar achter afleggen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Zorg er voor dat bij de landing de knie voorbij enkel is schouders voorbij de voet, zodat er nog wel naar achter gehangen kan worden."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "achteruit-hink-naast-pion",
  "naam": "Achteruit hink naast pion",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Afstand leren afleggen achteruit en balans houden hierin",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Blijf laag als er gehinkt wordt.",
    "Wel zomin mogelijk springen, maar naar achter bewegen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "start-afstand-veranderen",
  "naam": "Start afstand veranderen",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Meer afstand naar achter kunnen afleggen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Nog steeds bij de balk uitkomen en dus sws afstand naar achter afleggen."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "pion-weg-tikken",
  "naam": "Pion weg tikken",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Indraai inzetten vanaf de voet",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Beginnen van indraaien bij de voet, dan knie heup borst"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "langzaam-indraaien",
  "naam": "Langzaam indraaien",
  "categorie": "techniek",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Voelen van twist spanning",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Beginnen van indraaien bij de voet, dan knie heup borst"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "maak-van-je-rug-een-elastiek-die-je-eerst-op-spanning-zet-dan-los-laat",
  "naam": "\"Maak van je rug een elastiek, die je eerst op spanning zet dan los laat\"",
  "categorie": "cues",
  "onderdelen": [
    "kogel"
  ],
  "doel": "\"Maak van je rug een elastiek, die je eerst op spanning zet dan los laat\"",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sector-verkleinen",
  "naam": "Sector verkleinen",
  "categorie": "cues",
  "onderdelen": [
    "kogel"
  ],
  "doel": "Rechtuit afstoten, hiervoor moet de heup wel voor stoppen met indraaien.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "plyometrics",
  "naam": "Plyometrics",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Reactiviteit",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Op de baan, reactivteit, met geen on weinig extra gewicht"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "reactie",
  "naam": "Reactie",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Reactie spellen op commando",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "frequentie",
  "naam": "Frequentie",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Loopscholing",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sticky-grond",
  "naam": "\"Sticky grond\"",
  "categorie": "cues",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Blijf langer pushed in de grond tijdens de accleratie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "de-grond-is-je-vriend-of-andere-grond-gerelateerde-cue-s",
  "naam": "\"De grond is je vriend\" of andere grond gerelateerde cue's",
  "categorie": "cues",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Tijdens accleratie is de grond belangrijk, dus gebruik dat als cue",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "\"Duw de grond achter je weg\"",
    "\"Push down and back\"",
    "\"Roll the carpet\"",
    "\"Hips start the race\"",
    "\"Hips to the finish line\"",
    "\"Boom Booom\"",
    "Sprint_biomechanica.docx"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "air-based-cue-s-of-snel-van-de-grond-cue-s",
  "naam": "\"Air based cue's\" of \"snel van de grond cue's:\"",
  "categorie": "cues",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Tijdens max-v in alles wat in de lucht gebeurt belangrijk & kort van de grond",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "\"Vloer = lava\", \"hete kolen\"",
    "Sprint_biomechanica.docx"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "tempo-training",
  "naam": "Tempo training",
  "categorie": "cues",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Bijdragen aan herstel van max-training. Werken aan techniek.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Netjes op techniek lopen, 60-75% op max speed. 50-300m per rep & totaal volume van (800 tot 3000m)",
    "Sprint_biomechanica.docx"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "accleratie-start-training",
  "naam": "Accleratie/start training",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Op maximale intensiteit starten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "--Juiste set-positie",
    "--Hard terug in het blok duwen, push&pull met voeten",
    "--Terug de baan in duwen, elke pas lichtelijk iets hoger komen terwijl spine in 1 rechte lijn blijft",
    "Sprint_biomechanica.docx"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "acceleratie-weerstand-training",
  "naam": "Acceleratie weerstand training",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Onder weerstand acclereren, kracht & explosiviteit vergroten, meer tijd voor techniek",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Kan veel volume bevatten, maar niet ten koste van qualiteit.",
    "Sprint_biomechanica.docx"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "speed-endurance",
  "naam": "Speed endurance",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Bijna max-speed vol kunnen houden",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Sprint_biomechanica.docx"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "max-velocity",
  "naam": "Max-velocity",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Op maximale snelheid lopen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Genoeg rust, volledig herstel",
    "Volume van <300/400m(zonder run-up)",
    "Sprint_biomechanica.docx"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "20-30m-flys",
  "naam": "20-30M flys",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Op maximale snelheid lopen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "met-stok-in-de-nek-weg-sprinten",
  "naam": "Met stok in de nek weg sprinten",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Strekking vanuit diepe houdingen bij wegsprinten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Strekken van rug, heup, been en enkel.",
    "Diepe houding.",
    "Negative shin angle."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "voet-onder-hekje",
  "naam": "Voet onder hekje",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Low heer recovery bij start",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "pion-op-hand",
  "naam": "Pion op hand",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Arm inzet bij de start vanuit blok",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stok-met-schouder",
  "naam": "Stok met schouder",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Naar voren hangen in het blok",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "val-start",
  "naam": "Val start",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Naar voren hangen in het blok",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "voor-stip-stappen",
  "naam": "Voor stip stappen",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Snel terug in de baan duwen, zonder overstride",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "als-een-springveer-in-het-blok-zitten",
  "naam": "\"Als een springveer in het blok zitten",
  "categorie": "cues",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Druk houden in het blok",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hekjes-loop-met-lange-aanloop",
  "naam": "Hekjes loop met lange aanloop",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Speed endurance, freq hooghouden aan het einde van de race",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Frequentie hooghouden tijdens het vermoeid raken aan het einde van de sprint"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "acceleratie-tussen-hekjes",
  "naam": "Acceleratie tussen hekjes",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Leren door te versnellen in de accleratie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Hoor de GCT minder worden.",
    "Kniee naar voor brengen.",
    "Armen doorzwaaien.",
    "Voet onder COM in de grond"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bovenbeen-pops",
  "naam": "Bovenbeen pops",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Leren popen in de acceleratie ipv cyclen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://youtu.be/1LgZaoSN8xU"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://youtu.be/1LgZaoSN8xU",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "wall-switch",
  "naam": "Wall switch",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Terug leren duwen in de grond tijdens accleratie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Push achter/onder je in de grond, lichaam in 1 rechte lijn, key is \" push in de grond\") Minder angle is makkelijker voor de core(miss beter voor jeugd)"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "elastiek-accleraties",
  "naam": "Elastiek accleraties",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Heup vaan voren projecteren\nLeren naar voren te hangen \nTerug de baan in te duwen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Op touchdown knie gebogen voor meer kracht in de grond.",
    "Terug de baan in duwen, armen groot meenemen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "swizz-bal-accleratie",
  "naam": "Swizz bal accleratie",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Vanuit gefoceerde vooruit vallende houding wegsprinten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Op touchdown knie gebogen voor meer kracht in de grond.",
    "Terug de baan in duwen, armen groot meenemen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "zandbak-sprints",
  "naam": "Zandbak sprints",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "FUN leren acclereren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Arm gebruik, knie naar voor, terug onder de COM voet plaatsen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "heen-en-weer-sprint",
  "naam": "Heen en weer sprint",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "FUN leren acclereren, uithoudingsvermogen, conditioneel(goed voor de winter)",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Arm gebruik, knie naar voor, terug onder de COM voet plaatsen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "twee-tal-zijwaarts-sprint",
  "naam": "Twee-tal zijwaarts sprint",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "FUN leren acclereren, uithoudingsvermogen, conditioneel(goed voor de winter)",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Arm gebruik, knie naar voor, terug onder de COM voet plaatsen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "steen-papier-schaar-water-vuur",
  "naam": "Steen papier schaar / water & vuur",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "FUN leren acclereren, reactie, coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Arm gebruik, knie naar voor, terug onder de COM voet plaatsen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "pion-naar-midden-verplaatsen",
  "naam": "Pion naar midden verplaatsen",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "FUN leren acclereren, uithoudingsvermogen, conditioneel(goed voor de winter)",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "medbal-stoot-sprint-in-tweetal",
  "naam": "Medbal stoot + sprint in tweetal",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "FUN leren acclereren, reactie, coordinatie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sl-startblok-start",
  "naam": "SL startblok start",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Leren trekken met achterste voet, en pushen vanuit voorste blok",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "startjes-uithouding",
  "naam": "Startjes uithouding",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Terug de baan in duwen met gebogen knieen, heupen naar voor duwen\n\nKneeling start; \nsignificance of a positive shin angle, having your chest over your thigh, keeping your eyes looking down, and positioning your hands “cheek to cheek.” He drives home the idea of intent using the analogy of “coming out of a cannon” from the half-kneeling position.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Arm gebruik, knie naar voor, terug onder de COM voet plaatsen.",
    "Specificeer welk kant opdraaien & welke been eerst",
    "10-20M is zat voor accleratie 4-6 stuks"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "startblok-mix",
  "naam": "Startblok mix",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Allerlei soorten configuraties van het startblok maken, dus ook naast elkaar",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "vanuit-plaats-knieehef-into-sprint",
  "naam": "Vanuit plaats knieehef into sprint",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Vanuit vermoeidheid en andere houding(voor MiLa) accleratie verbeteren",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Lean naar voor, korte grond contacten en arm gebruik."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "rugby-start",
  "naam": "Rugby start",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Negatieve shin angle promoten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Arm gebruik, knie naar voor, terug onder de COM voet plaatsen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "twee-punt-start",
  "naam": "Twee punt start",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Negatieve shin angle promoten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Over de voet rollen en de schen laten droppen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "transitie-drills",
  "naam": "Transitie drills",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Langzaam omhoog van duwen over gaan naar vert pushen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Stap gewijs omhoog komen, rechtop lopen en acclereren met lean en arm inzet"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "standing-arm-swing",
  "naam": "Standing arm swing",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Arm actie in start promoten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Grote arm swing maken"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "medbal-push-acc",
  "naam": "Medbal push acc",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Heup naar voor projecteren, push met twee voeten weg",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Volledige strekking bij weg duwen.",
    "Heupen naar voor bewegen"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "medal-drop-reaction-drill",
  "naam": "Medal drop reaction drill",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Reactie en explosieve eerste pas.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Alles moet in een beweging worden gedaan,"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "haasje",
  "naam": "Haasje",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "FUn max-velocity",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "kwartet",
  "naam": "Kwartet",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "FUN acc + uithoudingsvermogen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "figuren-sprint",
  "naam": "Figuren sprint",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Dynamisch & generic sprinten(voorbereiding)",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "zijwaarts-sprint-start",
  "naam": "Zijwaarts sprint start",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "In twee tal zijwaart aansluiten, 1 geef handje klap -> omdraaien en weg sprinten",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bal-pakken",
  "naam": "Bal pakken :",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Reactie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "f1-bal-sprint",
  "naam": "F1 bal + sprint",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Reactie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stokken-spel",
  "naam": "Stokken spel",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Reactie",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "catch-each-other",
  "naam": "Catch each other",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "2M uit elkaar starten en de achterste probeert de eerste in te halen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "opposite-side-sprint",
  "naam": "Opposite side sprint",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Houd acceleratie lean en push back. ook de armen",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "20M is prima voor accleratie training"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "burst-sprints",
  "naam": "Burst sprints",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Acceleren en snelheid behouden",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Zo min mogelijk afremmen en op techniek door lopen."
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "steen-papier-schaar",
  "naam": "Steen papier schaar",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Verliezer draait om en probeert niet getikt te worden",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "side-by-side-sprint-follow-the-leader",
  "naam": "Side by side sprint, follow the leader.",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "2vs2-stop-reactie",
  "naam": "2Vs2 stop reactie",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Accelereren en stoppen. Excentrisch sterker worden",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "2vs2-stop-bij-pion",
  "naam": "2Vs2: stop bij pion",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Accelereren en stoppen. Excentrisch sterker worden",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "acc-draai-tegenovergesteld-om-paal-en-ren-schuin-terug",
  "naam": "Acc, draai tegenovergesteld om paal en ren schuin terug",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Accelereren en stoppen. Excentrisch sterker worden",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://www.instagram.com/reel/DOd7uP7juTN/?igsh=YWkwOTVzczkyZmJx"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.instagram.com/reel/DOd7uP7juTN/?igsh=YWkwOTVzczkyZmJx",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "schaduw-sprint",
  "naam": "Schaduw sprint",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Voorste bepaald (schuin, voor, zijwaarts, vooruit, achteruit) achterste volgt",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "levend-drie-op-een-rij",
  "naam": "Levend drie op een rij",
  "categorie": "techniek",
  "onderdelen": [
    "sprint"
  ],
  "doel": "Groepejs van zes; met z’n zessen drie op een rij, jij met je pion sprint naar een plek. Mag een beetje duwen en verplaats van plek in veld als het niet in een keer lukt",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "https://www.instagram.com/reel/DTL910kjO7E/?igsh=bDhxYXZiYmQwb29u"
  ],
  "niveau": "Alle niveaus",
  "resources": [
    {
      "type": "video",
      "url": "https://www.instagram.com/reel/DTL910kjO7E/?igsh=bDhxYXZiYmQwb29u",
      "titel": "Video voorbeeld"
    }
  ]
},
  {
  "id": "precies-op-tijd-terug-komen",
  "naam": "Precies op tijd terug komen",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Aerobic capaciteit vergroten & eigen kunnen inschatten",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "Blijf praten op “Ok to Hard to talk”",
    "Zone 3 -4 is aerobic, 5 wordt met lacaat aanmaak dus niet verstandig"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "fartlek-met-eigen-keuzes",
  "naam": "Fartlek met eigen keuzes",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Aerobic capaciteit vergroten maar ook ATP-CP systeem trainen& eigen kunnen inschatten. Zelf keuzes laten maken.",
  "materiaal": [],
  "variaties": [],
  "coaching": [
    "5 Tot 10 minuten lopen of 1 keer 15 min.",
    "Behoud tempo op “Ok / Hard to talk”"
  ],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "loop-afstand-x-in-tijd-x",
  "naam": "Loop afstand x in tijd x",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "tempo-bepalen-kracht",
  "naam": "Tempo bepalen + kracht",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Met zn vieren naast elkaar, de buitenste bepaald het tempo, eventueel met kracht als rust",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "twee-rondes-hetzelfde-tempo",
  "naam": "Twee rondes hetzelfde tempo",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Twee rondjes lopen, en dan tussen door de tijd doorgeven. Kan je twee keer hetzelfde lopen?",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "meer-afstand-in-zelfde-tijd",
  "naam": "Meer afstand, in zelfde tijd?",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "N",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "welke-afstand-kan-je-lopen-in-tijd-x",
  "naam": "Welke afstand kan je lopen in tijd x",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Vooraf vragen hoeveel meter ze kunnen lopen in tijd X, dit dan gaan doen. Baan zal hierbij alleen accuraat genoeg zijn",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "verschillende-rondjes-vierkanten-lopen-maar-in-dezelde-tijd",
  "naam": "Verschillende rondjes/vierkanten lopen maar in dezelde tijd",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "internval-estafette",
  "naam": "Internval estafette",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "In vierkant rennen, op fluit signaal, voorste weg en haalt eigen groep in, kan met estafette stokje",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "in-tweetal-allebei-een-andere-kant-op-op-hetzelfde-moment-terug-komen",
  "naam": "In tweetal allebei een andere kant op & op hetzelfde moment terug komen",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "200m-estafette",
  "naam": "200M estafette",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "score-loop",
  "naam": "Score loop;",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Op plattegrond punten aan geven, zo veel mogelijk punten behalen door er heen te lopen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "cross-parkourje-lopen",
  "naam": "Cross parkourje lopen",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "biathlon",
  "naam": "Biathlon",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "(Gooi medbal\nhoe verder de bal, des te \nminder je moet lopen",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "pendel-estafette",
  "naam": "Pendel estafette",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "vierkant-estafette",
  "naam": "Vierkant estafette",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "heen-en-weer-en-heen-esta",
  "naam": "Heen en weer en heen esta",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "elke-pion-rechts-links-af",
  "naam": "Elke pion rechts/links af",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "estafette-dingen",
  "naam": "ESTAFETTE DINGEN",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "in-een-vak-het-stokje-overgeven-deze-verkleinen-om-foutloos-te-leren",
  "naam": "In een vak het stokje overgeven(deze verkleinen om foutloos te leren)",
  "categorie": "cues",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "hard-wegrennen-punt-van-max-speed-pion-plaatsen-en-daar-proberen-te-wisselen",
  "naam": "Hard wegrennen, punt van max speed = pion plaatsen en daar proberen te wisselen",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "pion-neer-zetten-op-plek",
  "naam": "Pion neer zetten op plek",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "tape-om-stokje-voor-het-plaatsen-van-het-stokje-in-de-hand",
  "naam": "Tape om stokje(voor het plaatsen van het stokje in de hand)",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "tweetal-versnelling",
  "naam": "Tweetal versnelling",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "stilstaan-treintje",
  "naam": "(Stilstaan)treintje",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "zandbak-drill",
  "naam": "Zandbak drill",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "in-plankhouding-estafette-trein",
  "naam": "In plankhouding estafette trein",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "op-commando-springen-naar-juiste-kant-wanneer-in-balans-roep-pak-en-geef-door",
  "naam": "Op commando; springen naar juiste kant,\n wanneer in balans, roep 'pak' en geef door",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "Verbeteren van techniek, kracht of coördinatie binnen deze oefening.",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "sprintheuvel-links-af-rondje",
  "naam": "Sprintheuvel links af rondje",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "600M",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "voor-sprintheuvel-recht-af-rondje",
  "naam": "Voor sprintheuvel recht af rondje",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "800M",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "b-rondje-bovenkant",
  "naam": "B rondje bovenkant",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "350M",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "b-rondje-onderkant",
  "naam": "B rondje onderkant",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "300M",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "speelkuil-kort",
  "naam": "Speelkuil kort",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "400M",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "speelkuil-lang",
  "naam": "Speelkuil lang",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "700M",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "rondje-boven-klimduin",
  "naam": "Rondje boven klimduin",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "400M",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bankje-rondje-recht-omhoog-rechtsaf",
  "naam": "Bankje rondje recht omhoog rechtsaf",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "600M",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "bankje-rondje-omlaag-rechtsaf",
  "naam": "Bankje rondje omlaag rechtsaf",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "450M",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "piramide-rondje-lang",
  "naam": "Piramide rondje lang",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "500M",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "piramide-rondje-midden",
  "naam": "Piramide rondje midden",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "400M",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "piramide-rondje-kort",
  "naam": "Piramide rondje kort",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "200M",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "rondje-boven-lange-trap",
  "naam": "Rondje boven lange trap",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "150M",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
  "id": "muizenweg-speelkuil-uit-rechts-af-het-bos-in",
  "naam": "Muizenweg speelkuil uit, rechts af het bos in",
  "categorie": "techniek",
  "onderdelen": [
    "middenafstand"
  ],
  "doel": "550M",
  "materiaal": [],
  "variaties": [],
  "coaching": [],
  "niveau": "Alle niveaus",
  "resources": []
},
  {
    "id": "tennisbal-kracht",
    "naam": "Tennisbal (kracht)",
    "categorie": "kracht",
    "onderdelen": [
      "algemeen"
    ],
    "doel": "Corekracht en coördinatie ontwikkelen met een tennisbal.",
    "materiaal": [
      "Tennisbal",
      "Matje of vloer"
    ],
    "variaties": [
      "Kreeft: Gooi de tennisbal onder één been door terwijl de andere voet van de grond is en vang hem weer op.",
      "Kreeft: Gooi de tennisbal van hand naar hand.",
      "Ligsteun: Gooi de tennisbal achter de steunarm langs omhoog en vang hem met dezelfde hand.",
      "Rugbyplank: Gooi de tennisbal van hand naar hand.",
      "Core-schaar: Breng de tennisbal onder de benen door; houd de benen zoveel mogelijk gestrekt."
    ],
    "coaching": [],
    "niveau": "Alle niveaus",
    "resources": [
      {
        "type": "link",
        "url": "https://www.instagram.com/p/DPjrnegkqTh/?img_index=5&igsh=MXRzdHdtc2xrM3BicQ==",
        "titel": "Voorbeeld"
      }
    ]
}
];
