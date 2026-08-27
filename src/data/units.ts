import { media, type MediaImage } from "@/data/images.generated";

export type UnitSlug = "single" | "dubla" | "tripla";

/** Each room at Arada has its own front door, painted its own colour. The
 *  card for a room type carries that colour as a hairline. */
export type DoorColor = "moss" | "amber" | "poppy";

export type Unit = {
  slug: UnitSlug;
  name: string;
  kind: string;
  tagline: string;
  intro: readonly string[];
  maxGuests: number;
  pricePerNight: number;
  beds: readonly string[];
  highlights: readonly string[];
  /** Amenity ids resolved against src/data/amenities.ts */
  amenities: readonly string[];
  door: DoorColor;
  cover: MediaImage;
  photos: readonly MediaImage[];
};

const shot = (file: string) =>
  media.gallery.find((i) => i.src.endsWith(`/${file}`))!;

/** Shared between all three types — same bathrooms, same breakfast room. */
const common = [
  shot("baie-cabina-dus.jpg"),
  shot("baie-lavoar-galben.jpg"),
  shot("baie-dus-fereastra.jpg"),
  shot("exterior-alee-sezlonguri.jpg"),
];

/** Every room has these; the per-unit lists only add what differs. */
const baseAmenities = [
  "orthopedic",
  "private-bath",
  "shower",
  "tv",
  "wifi",
  "ac",
  "heating",
  "towels",
  "linen",
  "wake-up",
  "laundry",
  "parking",
];

export const units: Unit[] = [
  {
    slug: "single",
    name: "Single",
    kind: "Cameră",
    tagline: "Pentru o singură persoană, pentru o singură noapte",
    intro: [
      "Camera single e gândită pentru drumul de serviciu sau pentru noaptea dintre două etape de drum: pat individual, birou, televizor și baie proprie cu duș.",
      "Ca toate camerele, are aer condiționat, încălzire centrală și wi-fi, iar ușa dă direct în curte — nu treceți prin niciun hol comun.",
    ],
    maxGuests: 1,
    pricePerNight: 170,
    beds: ["Un pat individual"],
    highlights: [
      "Pentru 1 persoană",
      "Birou și televizor",
      "Baie proprie cu duș",
      "Intrare directă din curte",
    ],
    amenities: [...baseAmenities, "desk"],
    door: "moss",
    cover: shot("camera-birou-tv.jpg"),
    photos: [
      shot("camera-birou-tv.jpg"),
      shot("camera-comoda-galbena.jpg"),
      ...common,
    ],
  },
  {
    slug: "dubla",
    name: "Dublă",
    kind: "Cameră",
    tagline: "Cea mai cerută — două persoane, pat matrimonial sau twin",
    intro: [
      "Camera dublă e cea pe care o cer cel mai des oaspeții: spațiu suficient pentru doi, saltele ortopedice și baie proprie cu duș.",
      "Cuplurile care au stat la noi au dat locației 9.2 pe Booking. Parcarea din curte e iluminată toată noaptea, iar micul dejun se servește în sala climatizată de la intrare.",
    ],
    maxGuests: 2,
    pricePerNight: 190,
    beds: ["Pat matrimonial sau două paturi individuale, la cerere"],
    highlights: [
      "Pentru 2 persoane",
      "Saltele ortopedice",
      "Baie proprie cu duș",
      "Parcare iluminată în curte",
    ],
    amenities: [...baseAmenities, "desk"],
    door: "amber",
    cover: shot("camera-pat-perdele-verzi.jpg"),
    photos: [
      shot("camera-pat-perdele-verzi.jpg"),
      shot("camera-pat-perdele-verzi-2.jpg"),
      shot("camera-pat-usa-galbena.jpg"),
      ...common,
    ],
  },
  {
    slug: "tripla",
    name: "Triplă",
    kind: "Cameră",
    tagline: "Trei paturi, pentru familie sau pentru echipa de drum",
    intro: [
      "Camera triplă are trei locuri de dormit și e alegerea potrivită pentru o familie cu un copil mai mare sau pentru trei colegi aflați în deplasare.",
      "Aceleași dotări ca la celelalte camere — aer condiționat, televizor, wi-fi, baie proprie — într-un spațiu mai generos.",
    ],
    maxGuests: 3,
    pricePerNight: 220,
    beds: ["Trei locuri de dormit, aranjate la cerere"],
    highlights: [
      "Pentru 3 persoane",
      "Cea mai spațioasă",
      "Baie proprie cu duș",
      "Potrivită pentru familii",
    ],
    amenities: [...baseAmenities, "desk"],
    door: "poppy",
    cover: shot("camera-pat-lemn-inchis.jpg"),
    photos: [
      shot("camera-pat-lemn-inchis.jpg"),
      shot("camera-usa-galbena-pat.jpg"),
      shot("camera-pat-usa-galbena.jpg"),
      ...common,
    ],
  },
];

export const unitBySlug = (slug: string) => units.find((u) => u.slug === slug);

export const priceFrom = Math.min(...units.map((u) => u.pricePerNight));
export const priceTo = Math.max(...units.map((u) => u.pricePerNight));

/** Tailwind classes per door colour, written out so the JIT compiler sees them. */
export const doorClass: Record<DoorColor, { bg: string; text: string }> = {
  moss: { bg: "bg-moss", text: "text-moss" },
  amber: { bg: "bg-amber", text: "text-amber" },
  poppy: { bg: "bg-poppy", text: "text-poppy" },
};
