export type Attraction = {
  id: string;
  name: string;
  blurb: string;
  /** Approximate driving distance from Calea Radnei 197. */
  drive: string;
  category: "oras" | "imprejurimi";
};

/**
 * Distances are approximate driving distances, rounded — the pension sits at
 * the eastern edge of Arad, so everything on DN 7 towards Deva is closer from
 * here than from the city centre, and everything in town is a short drive in.
 */
export const attractions: Attraction[] = [
  {
    id: "centrul-vechi",
    category: "oras",
    name: "Centrul vechi al Aradului",
    blurb:
      "Bulevardul Revoluției, cu Palatul Administrativ și turnul lui cu ceas, Teatrul Clasic „Ioan Slavici” și șirul de clădiri eclectice și secession de o parte și de alta. Se vizitează cel mai bine pe jos, după ce lăsați mașina în centru.",
    drive: "~6 km",
  },
  {
    id: "cetatea-aradului",
    category: "oras",
    name: "Cetatea Aradului",
    blurb:
      "Fortificație bastionară în formă de stea, ridicată de austrieci în a doua jumătate a secolului al XVIII-lea, în bucla Mureșului. Accesul e limitat, dar silueta și șanțurile se văd bine de pe mal.",
    drive: "~7 km",
  },
  {
    id: "muresul",
    category: "oras",
    name: "Malul Mureșului și Pădurea Ceala",
    blurb:
      "Digul amenajat de-a lungul Mureșului, ștrandul Neptun și pădurea Ceala — locul unde ies aradenii la alergat, la bicicletă sau la un grătar de weekend.",
    drive: "~8 km",
  },
  {
    id: "podgoria-minis",
    category: "imprejurimi",
    name: "Podgoria Miniș–Măderat",
    blurb:
      "Una dintre cele mai vechi podgorii din țară, chiar pe DN 7, în direcția în care e orientată pensiunea. Cramele primesc vizitatori la degustări, cu programare.",
    drive: "~22 km pe DN 7",
  },
  {
    id: "siria",
    category: "imprejurimi",
    name: "Cetatea Șiria",
    blurb:
      "Ruinele cetății medievale de pe dealul de deasupra satului Șiria, cu vedere peste toată câmpia Aradului. Urcarea e scurtă, iar priveliștea merită drumul.",
    drive: "~27 km",
  },
  {
    id: "lipova",
    category: "imprejurimi",
    name: "Lipova și Băile Lipova",
    blurb:
      "Orășelul de pe Mureș cu bazarul turcesc din secolul al XVIII-lea și stațiunea balneară de alături, cunoscută pentru apele minerale. Tot pe DN 7, în drum spre Deva.",
    drive: "~33 km pe DN 7",
  },
];

export type Practical = { id: string; label: string; value: string; icon: string };

/** The things people actually ask when they stop here on the way somewhere. */
export const practical: Practical[] = [
  {
    id: "dn7",
    icon: "BusFront",
    label: "Poziția",
    value: "Pe DN 7, la 250 m de intrarea în Arad dinspre Deva și București",
  },
  {
    id: "centru",
    icon: "Landmark",
    label: "Până în centrul Aradului",
    value: "~6 km, aproximativ 15 minute cu mașina",
  },
  {
    id: "granita",
    icon: "TrainFront",
    label: "Până la granița cu Ungaria",
    value: "Vama Nădlac, aproximativ o oră de mers",
  },
  {
    id: "parcare",
    icon: "CircleParking",
    label: "Parcare",
    value: "În curte, gratuită și iluminată toată noaptea",
  },
];
