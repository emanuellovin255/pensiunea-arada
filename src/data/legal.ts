import { siteConfig } from "@/config/site";

export type LegalSection = { heading: string; body: string[] };
export type LegalDoc = { updated: string; intro: string; sections: LegalSection[] };

const contactLine = `${siteConfig.legalName}, ${siteConfig.address.street}, ${siteConfig.address.city}, jud. ${siteConfig.address.county} · ${siteConfig.phones[0].display} · ${siteConfig.email}`;

/** Reviewed alongside the owner before launch — see README for what is pending. */
export const LEGAL_UPDATED = "2026-08-27";

export const terms: LegalDoc = {
  updated: LEGAL_UPDATED,
  intro:
    "Acești termeni se aplică rezervărilor făcute prin site-ul pensiunearada.ro, prin telefon sau prin WhatsApp.",
  sections: [
    {
      heading: "Cine suntem",
      body: [
        `Site-ul pensiunearada.ro este operat de ${contactLine}.`,
        `Pensiunea Arada este clasificată la ${siteConfig.stars} stele și dispune de ${siteConfig.rooms} camere: single, duble și triple.`,
      ],
    },
    {
      heading: "Rezervări, tarife și plata",
      body: [
        "O cerere trimisă prin formularul de pe site, prin WhatsApp sau prin telefon nu constituie o rezervare confirmată. Rezervarea devine fermă în momentul în care o confirmăm noi, telefonic sau prin e-mail.",
        "Tarifele afișate sunt pe cameră și pe noapte. Micul dejun se plătește separat, 20 lei de persoană. Pentru sejururi mai lungi sau pentru grupuri, tarifele sunt negociabile.",
        "Plata se face la fața locului, în numerar sau cu cardul (Visa, MasterCard, Maestro).",
        `Cazarea se face de la ora ${siteConfig.checkIn}, iar eliberarea camerei până la ora ${siteConfig.checkOut}. Pentru sosiri sau plecări în afara acestui interval, vă rugăm să ne anunțați din timp.`,
      ],
    },
    {
      heading: "Anulări și modificări",
      body: [
        "Anulările și modificările se anunță telefonic sau prin e-mail, cât mai devreme posibil. Nu percepem penalizări pentru anulările anunțate din timp.",
        "Neprezentarea fără anunț ne obligă să ținem camera blocată în mod inutil, așa că vă rugăm să ne dați un semn chiar dacă vă răzgândiți în ultimul moment.",
      ],
    },
    {
      heading: "Reguli de ordine internă",
      body: [
        "În camere nu se fumează. Fumatul este permis pe terasa interioară și în curte.",
        "Numărul de persoane cazate trebuie să corespundă rezervării confirmate.",
        "Petrecerile nu sunt permise. După ora 22:00 vă rugăm să păstrați liniștea — camerele dau direct în curte.",
        "Animalele de companie mici și medii sunt acceptate cu acordul proprietarului. Pentru mai multe animale sau pentru curățenie specială se percep taxe suplimentare.",
      ],
    },
    {
      heading: "Răspundere",
      body: [
        "Oaspeții răspund pentru daunele produse camerei, mobilierului sau dotărilor pensiunii.",
        "Pensiunea nu răspunde pentru bunurile de valoare lăsate nesupravegheate în cameră, în curte sau în mașina parcată în incintă.",
      ],
    },
    {
      heading: "Conținutul site-ului",
      body: [
        "Fotografiile și textele de pe acest site aparțin Pensiunii Arada și nu pot fi reproduse fără acord.",
        "Ne străduim ca informațiile despre tarife și dotări să fie corecte și actualizate. Dacă găsiți o neconcordanță, sunați-ne — prețul confirmat de noi este cel care se aplică.",
      ],
    },
    {
      heading: "Legea aplicabilă și reclamații",
      body: [
        "Acestor termeni li se aplică legea română.",
        "Pentru orice nemulțumire, scrieți-ne întâi nouă — cele mai multe lucruri se rezolvă cu un telefon. Aveți de asemenea dreptul de a vă adresa ANPC (anpc.ro) sau platformei europene de soluționare online a litigiilor.",
      ],
    },
  ],
};

export const privacy: LegalDoc = {
  updated: LEGAL_UPDATED,
  intro:
    "Această politică explică ce date personale colectăm prin site, de ce le colectăm, cât timp le păstrăm și ce drepturi aveți.",
  sections: [
    {
      heading: "Operatorul de date",
      body: [contactLine],
    },
    {
      heading: "Ce date colectăm și de ce",
      body: [
        "Prin formularul de rezervare colectăm numele, telefonul, adresa de e-mail, datele sejurului și numărul de persoane. Le folosim exclusiv ca să vă putem răspunde la cerere și să vă confirmăm rezervarea.",
        "Prin formularul de contact colectăm numele, adresa de e-mail și mesajul dumneavoastră, ca să vă putem răspunde.",
        "Temeiul legal este executarea contractului de cazare, respectiv interesul nostru legitim de a răspunde mesajelor primite.",
        "Site-ul nu folosește instrumente de analiză a traficului, publicitate sau profilare.",
      ],
    },
    {
      heading: "Cui transmitem datele",
      body: [
        "Datele din formulare ne sunt livrate prin e-mail, printr-un furnizor de servicii de trimitere a e-mailurilor care acționează ca persoană împuternicită.",
        "Dacă alegeți să ne scrieți pe WhatsApp, conversația se desfășoară pe platforma WhatsApp, conform politicii proprii a acesteia.",
        "Nu vindem și nu transmitem datele dumneavoastră în scopuri de marketing.",
      ],
    },
    {
      heading: "Cât timp păstrăm datele",
      body: [
        "Cererile de rezervare și mesajele de contact se păstrează atât timp cât e necesar pentru a le da curs și pentru evidențele proprii, apoi se șterg.",
        "Documentele contabile aferente sejurului se păstrează pe durata impusă de lege.",
      ],
    },
    {
      heading: "Drepturile dumneavoastră",
      body: [
        "Aveți dreptul de acces, de rectificare, de ștergere, de restricționare a prelucrării, de opoziție și de portabilitate a datelor.",
        `Pentru a vă exercita oricare dintre aceste drepturi, scrieți-ne la ${siteConfig.email} sau sunați la ${siteConfig.phones[0].display}.`,
        "Aveți de asemenea dreptul de a depune o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (dataprotection.ro).",
      ],
    },
    {
      heading: "Securitate",
      body: [
        "Site-ul se servește exclusiv prin HTTPS, iar accesul la mesajele primite prin formulare este limitat la persoanele care se ocupă de rezervări.",
      ],
    },
  ],
};

export const cookies: LegalDoc = {
  updated: LEGAL_UPDATED,
  intro:
    "Acest site nu folosește cookie-uri de urmărire, de publicitate sau de profilare — motiv pentru care nu vă întâmpină cu niciun banner de consimțământ.",
  sections: [
    {
      heading: "Ce cookie-uri folosim",
      body: [
        "Niciunul care să vă identifice sau să vă urmărească. Site-ul este generat static și nu are nevoie de cookie-uri ca să funcționeze.",
        "Browserul poate păstra local fișierele paginii, ca pentru orice site — asta nu înseamnă transmiterea vreunei informații către noi.",
      ],
    },
    {
      heading: "Conținut de la terți",
      body: [
        "Fonturile paginii sunt servite de pe același domeniu cu site-ul, nu de la un furnizor extern.",
        "Butoanele către Facebook, WhatsApp și Booking.com sunt simple linkuri: nimic nu se încarcă de la acele servicii până când nu dați clic.",
      ],
    },
    {
      heading: "Controlul din browser",
      body: [
        "Puteți oricând să ștergeți datele salvate local de orice site din setările browserului. Pe acest site, acest lucru nu schimbă nimic din felul în care funcționează paginile.",
      ],
    },
  ],
};

export const legalDocs = { terms, privacy, cookies } as const;
export type LegalKey = keyof typeof legalDocs;
