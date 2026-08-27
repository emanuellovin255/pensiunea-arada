import { siteConfig } from "@/config/site";

/**
 * Every piece of interface text on the site, in one place. Content that
 * describes the property itself (rooms, amenities, FAQ, legal) lives in
 * src/data/ instead — this file is only the words around it.
 */
export const ui = {
  nav: {
    home: "Acasă",
    about: "Despre noi",
    units: "Camere",
    amenities: "Facilități",
    gallery: "Galerie",
    city: "Arad",
    booking: "Rezervări",
    contact: "Contact",
    faq: "Întrebări frecvente",
    terms: "Termeni și condiții",
    privacy: "Politica de confidențialitate",
    cookies: "Politica de cookies",
    menu: "Meniu",
    closeMenu: "Închide meniul",
  },
  common: {
    bookNow: "Rezervă acum",
    book: "Rezervă",
    call: "Sună",
    callUs: "Sună-ne",
    whatsapp: "WhatsApp",
    viewAll: "Vezi toate",
    from: "de la",
    perNight: "/ noapte",
    night: "noapte",
    guests: "persoane",
    guestsMax: "Maxim {n} persoane",
    readMore: "Află mai multe",
    seePhotos: "Vezi toate pozele",
    close: "Închide",
    next: "Următoarea",
    prev: "Anterioara",
    photo: "Fotografie",
    scrollDown: "Derulează",
    loading: "Se încarcă…",
    getDirections: "Deschide în hartă",
    onBooking: "Vezi pe Booking.com",
    bookingScore: `${siteConfig.booking.score} pe Booking.com`,
  },
  hero: {
    eyebrow: "Arad · DN 7 · Calea Radnei 197",
    titleLines: ["Camere hoteliere", "la preț de", "pensiune"],
    subtitle:
      "Șase camere la intrarea în Arad dinspre Deva și București, la 250 de metri de intrarea în oraș. Parcare iluminată în curte, mic dejun și o ușă care dă direct afară.",
    ctaPrimary: "Verifică disponibilitatea",
    ctaSecondary: "Vezi camerele",
  },
  home: {
    introEyebrow: "Bine ați venit",
    introTitle:
      "Locul în care opriți când nu vreți să intrați în oraș ca să dormiți.",
    introBody:
      "Pensiunea Arada e chiar pe DN 7, la intrarea în Arad dinspre Deva și București. Opriți, parcați în curte și sunteți în cameră în două minute — fără trafic, fără căutat loc de parcare, fără holuri. Fiecare cameră are ușa ei, vopsită în culoarea ei, și dă direct în grădină.",
    statsRooms: "Camere",
    statsScore: "Pe Booking.com",
    statsStars: "Clasificare",
    statsStarsValue: "3 stele",
    unitsEyebrow: "Camerele noastre",
    unitsTitle: "Single, dublă sau triplă",
    unitsBody:
      "Toate au saltele ortopedice, baie proprie cu duș, aer condiționat, televizor și internet wireless. Diferă doar numărul de locuri.",
    amenitiesEyebrow: "Ce găsiți la noi",
    amenitiesTitle: "Dotările unui hotel, în curtea unei pensiuni",
    galleryEyebrow: "Galerie",
    galleryTitle: "Cum arată, de fapt",
    cityEyebrow: "Arad și împrejurimi",
    cityTitle: "Podgoria e mai aproape de noi decât de centru",
    cityBody:
      "Suntem la marginea dinspre Deva a orașului, așa că tot ce e pe DN 7 — Miniș, Șiria, Lipova — vă iese în drum. Centrul Aradului e la un sfert de oră cu mașina.",
    whyEyebrow: "De ce Arada",
    whyTitle: "Patru motive pentru care lumea se întoarce",
    ctaTitle: "Vă răspundem repede și vă confirmăm camera",
    ctaBody:
      "Scrieți-ne pe WhatsApp, completați formularul sau sunați direct. Rezervarea o facem noi, personal.",
  },
  about: {
    eyebrow: "Despre noi",
    title: "Pensiunea Arada, la kilometrul zero al Aradului",
    subtitle: "Camere hoteliere la preț de pensiune, de peste zece ani.",
    rulesTitle: "Reguli de ordine internă",
    rulesBody: "Câteva lucruri simple, ca să fie liniște pentru toată lumea.",
    closing:
      "Dacă ați oprit o dată la noi, drumul următor îl planificați deja cu noi în el.",
  },
  units: {
    eyebrow: "Camere",
    title: "Cele trei tipuri de cameră",
    subtitle:
      "Șase camere în total, modernizate în 2013. Tarifele sunt pe cameră, pe noapte.",
    compareTitle: "Tarife",
    colUnit: "Cameră",
    colGuests: "Persoane",
    colPrice: "Preț / noapte",
    detailBeds: "Paturi",
    detailAmenities: "Dotări",
    detailGallery: "Fotografii",
    priceNote:
      "Același tarif în timpul săptămânii și în weekend. Micul dejun se plătește separat, 20 lei de persoană. Pentru sejururi lungi și grupuri, tarifele sunt negociabile.",
    bookThis: "Rezervă camera {name}",
  },
  amenities: {
    eyebrow: "Facilități",
    title: "Dotări și facilități",
    subtitle:
      "Tot ce găsiți în cameră, în sala de mic dejun și în curte — lista completă.",
  },
  gallery: {
    eyebrow: "Galerie foto",
    title: "Pensiunea Arada în imagini",
    subtitle: "Camerele, băile și curtea, așa cum arată.",
    filterAll: "Toate",
    filterCamere: "Camere",
    filterBai: "Băi",
    filterExterior: "Exterior",
    countLabel: "{n} fotografii",
  },
  city: {
    eyebrow: "Ghid",
    title: "Ce vizitați în Arad și împrejurimi",
    subtitle:
      "Orașul într-o parte, podgoria și Mureșul în cealaltă. Distanțele sunt aproximative, cu mașina.",
    practicalTitle: "Pe scurt, despre poziție",
  },
  booking: {
    eyebrow: "Rezervări",
    title: "Verificați disponibilitatea",
    subtitle:
      "Completați formularul și vă răspundem cu confirmarea în cel mai scurt timp. Sau scrieți-ne direct pe WhatsApp — mesajul se completează singur.",
    formTitle: "Cerere de rezervare",
    name: "Nume și prenume",
    namePlaceholder: "Ion Popescu",
    phone: "Telefon",
    email: "E-mail",
    unit: "Tip de cameră",
    unitPlaceholder: "Alegeți o cameră",
    checkIn: "Check-in",
    checkOut: "Check-out",
    pickDates: "Alegeți datele",
    adults: "Adulți",
    children: "Copii",
    message: "Mesaj (opțional)",
    messagePlaceholder: "Ora estimată de sosire, animale de companie, mic dejun…",
    termsPrefix: "Am citit și sunt de acord cu ",
    termsLink: "Termenii și condițiile",
    submit: "Trimite cererea",
    submitting: "Se trimite…",
    successTitle: "Cererea a fost trimisă",
    successBody:
      "Vă mulțumim! Am primit cererea dumneavoastră și revenim cu un răspuns în cel mai scurt timp.",
    errorTitle: "Nu am putut trimite cererea",
    errorBody: `Vă rugăm să încercați din nou sau să ne sunați direct la ${siteConfig.phones[0].display}.`,
    summaryTitle: "Rezumat",
    summaryNights: "Durata",
    summaryUnit: "Cameră",
    summaryGuests: "Persoane",
    summaryTotal: "Total estimat",
    summaryHint:
      "Estimare informativă, fără micul dejun. Confirmarea finală vine de la noi.",
    whatsappCta: "Trimite pe WhatsApp",
    whatsappHint: "Deschide WhatsApp cu mesajul deja scris.",
    orCall: "sau sunați la",
    bookingAlt: "Preferați Booking.com?",
    bookingAltBody: `Suntem listați acolo cu ${siteConfig.booking.score} din 10 de la oaspeți.`,
  },
  contact: {
    eyebrow: "Contact",
    title: "Vorbiți direct cu noi",
    subtitle: "Răspundem la telefon, pe WhatsApp și pe e-mail.",
    phoneLabel: "Telefon",
    emailLabel: "E-mail",
    addressLabel: "Adresă",
    checkInLabel: "Check-in / Check-out",
    formTitle: "Trimiteți-ne un mesaj",
    mapTitle: "Unde ne găsiți",
    mapNote:
      "Pe DN 7, la 250 m de intrarea în Arad dinspre Deva, pe partea dreaptă. Intrarea și parcarea sunt în curte.",
  },
  faq: {
    eyebrow: "Întrebări frecvente",
    title: "Răspunsuri la ce ne întrebați cel mai des",
    rulesTitle: "Reguli de ordine internă",
  },
  form: {
    required: "Câmp obligatoriu",
    invalidEmail: "Adresă de e-mail invalidă",
    invalidPhone: "Număr de telefon invalid",
    tooShort: "Prea scurt",
    datesRequired: "Alegeți datele de check-in și check-out",
    checkoutAfterCheckin: "Check-out-ul trebuie să fie după check-in",
    termsRequired: "Trebuie să acceptați termenii și condițiile",
    unitRequired: "Alegeți un tip de cameră",
  },
  footer: {
    tagline:
      "Camere hoteliere la preț de pensiune, pe DN 7, la intrarea în Arad.",
    bookings: "Rezervări",
    explore: "Explorați",
    legal: "Legal",
    rights: "Toate drepturile rezervate",
    followUs: "Urmăriți-ne",
  },
  notFound: {
    title: "Pagina nu există",
    body: "Se pare că ați ajuns pe o adresă care nu mai e valabilă.",
    cta: "Înapoi acasă",
  },
};

/** Fill {placeholders} in a UI string. */
export function fill(
  template: string,
  values: Record<string, string | number>,
) {
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    String(values[key] ?? `{${key}}`),
  );
}
