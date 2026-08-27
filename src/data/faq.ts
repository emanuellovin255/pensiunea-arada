import { siteConfig } from "@/config/site";

export type FaqItem = { q: string; a: string };

export const faq: FaqItem[] = [
  {
    q: "La ce oră sunt check-in-ul și check-out-ul?",
    a: `Check-in de la ${siteConfig.checkIn}, check-out până la ${siteConfig.checkOut}. Dacă ajungeți mai devreme sau plecați mai târziu, sunați-ne — de cele mai multe ori găsim o soluție.`,
  },
  {
    q: "Cum ajung la voi?",
    a: "Suntem pe DN 7, la intrarea în Arad dinspre Deva și București, la 250 de metri de intrarea în oraș, pe partea dreaptă. Nu trebuie să intrați în oraș și nu trebuie să căutați parcare.",
  },
  {
    q: "Aveți parcare?",
    a: "Da. Parcarea e în curtea pensiunii, gratuită și iluminată toată noaptea. Mașina rămâne în incintă, nu pe stradă.",
  },
  {
    q: "Micul dejun e inclus în preț?",
    a: `Nu, se plătește separat: ${siteConfig.breakfastPerPerson} lei de persoană. Se servește în sala de mic dejun climatizată de la intrare.`,
  },
  {
    q: "Se poate plăti cu cardul?",
    a: "Da — acceptăm Visa, MasterCard și Maestro, pe lângă plata în numerar.",
  },
  {
    q: "Acceptați animale de companie?",
    a: "Da, animalele mici și medii sunt binevenite, cu acordul proprietarului. Pentru mai multe animale sau dacă e nevoie de curățenie specială se percep taxe suplimentare — spuneți-ne din timp când rezervați.",
  },
  {
    q: "Camerele au aer condiționat?",
    a: "Toate camerele au aer condiționat și încălzire centrală, plus saltele ortopedice, televizor LCD cu cablu, baie proprie cu duș și internet wireless.",
  },
  {
    q: "Aveți acces pentru persoane cu dizabilități?",
    a: "Da, există rampă de acces în incintă. Sunați-ne înainte de rezervare ca să vă pregătim camera potrivită.",
  },
  {
    q: "Se pot negocia tarifele?",
    a: "Pentru sejururi mai lungi și pentru grupuri, da. Sunați-ne sau scrieți-ne pe WhatsApp cu perioada și numărul de persoane și vă facem o ofertă.",
  },
  {
    q: "Găsesc ceva de cumpărat la fața locului?",
    a: "Da, avem un mini-market în incintă pentru ce vă trebuie pe drum sau seara, după ce se închid magazinele din zonă.",
  },
];

export type HouseRule = { icon: string; text: string };

export const houseRules: HouseRule[] = [
  {
    icon: "CigaretteOff",
    text: "În camere nu se fumează. Fumatul e permis pe terasa interioară și în curte.",
  },
  {
    icon: "Users",
    text: "Numărul de persoane trebuie să fie același cu cel din rezervarea confirmată.",
  },
  {
    icon: "PartyPopper",
    text: "Petrecerile nu sunt permise în camere sau în curte.",
  },
  {
    icon: "Moon",
    text: "După ora 22:00 vă rugăm să păstrați liniștea — camerele dau direct în curte.",
  },
  {
    icon: "PawPrint",
    text: "Animalele mici și medii sunt acceptate cu acordul proprietarului, contra unei taxe.",
  },
  {
    icon: "CircleParking",
    text: "Parcați în incintă, pe locul indicat la sosire. Poarta se închide peste noapte.",
  },
];

/** Shown under the house rules, on both the About and FAQ pages. */
export const rulesWarning =
  "Camerele dau direct în curte, așa că orice conversație de afară se aude în camera vecină. După ora 22:00 vă rugăm să mutați discuțiile înăuntru — e practic singurul lucru pe care îl cerem de la oaspeți.";
