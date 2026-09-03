import type { PageKey } from "@/lib/routes";

/**
 * Search-facing title and description for every page. Kept apart from the UI
 * strings because these are written for result snippets, not for the page.
 */
export const pageMeta: Record<PageKey, { title: string; description: string }> = {
  home: {
    title: "Pensiunea Arada — cazare în Arad, pensiune de 3 stele",
    description:
      "Pensiune de 3 stele pe DN 7, la intrarea în Arad dinspre Deva. Camere cu aer condiționat și baie proprie, parcare în curte. De la 170 lei pe noapte.",
  },
  about: {
    title: "Despre pensiunea noastră din Arad",
    description:
      "Pensiune de 3 stele cu șase camere, la 250 de metri de intrarea în Arad pe DN 7. Terasă interioară, grădină, parcare proprie și mini-market la fața locului.",
  },
  units: {
    title: "Camere și tarife",
    description:
      "Camere single de la 170 lei, duble de la 190 lei și triple de la 220 lei pe noapte. Saltele ortopedice, baie proprie cu duș, aer condiționat și internet wireless.",
  },
  amenities: {
    title: "Facilități și dotări",
    description:
      "Aer condiționat, televizor LCD, wi-fi, sală de mic dejun climatizată, terasă interioară, grădină, parcare iluminată, rampă de acces și plată cu cardul.",
  },
  gallery: {
    title: "Galerie foto",
    description:
      "Camerele, băile, sala de mic dejun și curtea Pensiunii Arada din Arad, în fotografii. Vedeți exact unde veți dormi înainte să rezervați.",
  },
  city: {
    title: "Ce vizitezi în Arad și împrejurimi",
    description:
      "Centrul vechi al Aradului, cetatea, malul Mureșului, podgoria Miniș, cetatea Șiria și Lipova — toate la scurt drum de pensiune, pe DN 7.",
  },
  booking: {
    title: "Rezervări și disponibilitate",
    description:
      "Verificați disponibilitatea la Pensiunea Arada. Alegeți datele, vedeți estimarea de preț și trimiteți cererea sau scrieți-ne pe WhatsApp.",
  },
  contact: {
    title: "Contact și cum ajungeți la noi",
    description:
      "Pensiunea Arada, Calea Radnei 197, Arad. Telefon 0727 654 321 și 0257 338 338, info@pensiunearada.ro, WhatsApp și hartă.",
  },
  faq: {
    title: "Întrebări frecvente",
    description:
      "Check-in, parcare, mic dejun, animale de companie, plata cu cardul și cum ajungeți la noi de pe DN 7 — răspunsuri la ce ne întrebați cel mai des.",
  },
  terms: {
    title: "Termeni și condiții",
    description:
      "Termenii care se aplică rezervărilor făcute la Pensiunea Arada din Arad: cerere și confirmare, tarife și plată, check-in, anulare și răspunderea părților.",
  },
  privacy: {
    title: "Politica de confidențialitate",
    description:
      "Ce date personale colectăm prin formularele acestui site, de ce le folosim, cui le transmitem, cât timp le păstrăm și ce drepturi aveți conform GDPR.",
  },
  cookies: {
    title: "Politica de cookies",
    description:
      "Acest site nu folosește cookie-uri de urmărire, publicitate sau profilare. Explicăm ce se salvează totuși în browser și cum ștergeți aceste date.",
  },
};
