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
    categorie: "snelheid",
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
    materiaal: ["4–6 lage horden of minihorden (15–30 cm)", "Mat of gras"],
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
      "8–10 per richting per been",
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
];
