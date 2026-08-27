export type AmenityCategory = "camera" | "mic-dejun" | "curte" | "acces";

export type Amenity = {
  id: string;
  /** lucide-react icon name, resolved in src/components/ui/Icon.tsx */
  icon: string;
  label: string;
  note?: string;
  category: AmenityCategory;
};

export const amenityCategories: {
  id: AmenityCategory;
  label: string;
  blurb: string;
}[] = [
  {
    id: "camera",
    label: "În cameră",
    blurb:
      "Dotările unei camere de hotel, la preț de pensiune — de la salteaua ortopedică până la aerul condiționat.",
  },
  {
    id: "mic-dejun",
    label: "Mic dejun și cumpărături",
    blurb:
      "Sală de mic dejun climatizată și un mini-market la fața locului, pentru drumul mai departe.",
  },
  {
    id: "curte",
    label: "Curte și parcare",
    blurb:
      "Terasă interioară, grădină cu mese și parcare proprie, iluminată toată noaptea.",
  },
  {
    id: "acces",
    label: "Acces și plată",
    blurb:
      "Rampă de acces, plată cu cardul și o poziție pe DN 7 pe care nu o ratați.",
  },
];

export const amenities: Amenity[] = [
  // În cameră
  {
    id: "orthopedic",
    icon: "BedDouble",
    category: "camera",
    label: "Saltele ortopedice",
  },
  {
    id: "private-bath",
    icon: "Bath",
    category: "camera",
    label: "Baie proprie",
  },
  {
    id: "shower",
    icon: "Droplets",
    category: "camera",
    label: "Duș",
  },
  {
    id: "tv",
    icon: "Tv",
    category: "camera",
    label: "Televizor LCD cu cablu",
  },
  {
    id: "wifi",
    icon: "Wifi",
    category: "camera",
    label: "Internet wireless",
    note: "Gratuit, în toată pensiunea",
  },
  {
    id: "ac",
    icon: "Wind",
    category: "camera",
    label: "Aer condiționat",
  },
  {
    id: "heating",
    icon: "Thermometer",
    category: "camera",
    label: "Încălzire centrală",
  },
  {
    id: "desk",
    icon: "Sofa",
    category: "camera",
    label: "Birou și scaun",
  },
  {
    id: "towels",
    icon: "Droplets",
    category: "camera",
    label: "Prosoape",
  },
  {
    id: "linen",
    icon: "BedDouble",
    category: "camera",
    label: "Lenjerie de pat",
  },
  {
    id: "wake-up",
    icon: "Clock",
    category: "camera",
    label: "Trezire la cerere",
  },
  {
    id: "laundry",
    icon: "Shirt",
    category: "camera",
    label: "Spălătorie la cerere",
  },

  // Mic dejun și cumpărături
  {
    id: "breakfast-room",
    icon: "Coffee",
    category: "mic-dejun",
    label: "Sală de mic dejun climatizată",
  },
  {
    id: "breakfast",
    icon: "Sandwich",
    category: "mic-dejun",
    label: "Mic dejun",
    note: "20 lei de persoană",
  },
  {
    id: "minimarket",
    icon: "ShoppingCart",
    category: "mic-dejun",
    label: "Mini-market la fața locului",
  },

  // Curte și parcare
  {
    id: "parking",
    icon: "CircleParking",
    category: "curte",
    label: "Parcare interioară iluminată",
    note: "Gratuită, în curte",
  },
  {
    id: "terrace",
    icon: "Sofa",
    category: "curte",
    label: "Terasă interioară",
  },
  {
    id: "garden",
    icon: "Trees",
    category: "curte",
    label: "Grădină cu mese",
  },
  {
    id: "picnic",
    icon: "UtensilsCrossed",
    category: "curte",
    label: "Loc de picnic",
  },

  // Acces și plată
  {
    id: "ramp",
    icon: "Accessibility",
    category: "acces",
    label: "Rampă de acces",
  },
  {
    id: "cards",
    icon: "CreditCard",
    category: "acces",
    label: "Plată cu cardul",
    note: "Visa, MasterCard, Maestro",
  },
  {
    id: "pets",
    icon: "PawPrint",
    category: "acces",
    label: "Animale de companie",
    note: "Mici și medii, cu acordul proprietarului",
  },
  {
    id: "dn7",
    icon: "BusFront",
    category: "acces",
    label: "Direct pe DN 7",
    note: "250 m de intrarea în oraș",
  },
];

export const amenityById = (id: string) => amenities.find((a) => a.id === id);

export const amenitiesByCategory = (category: AmenityCategory) =>
  amenities.filter((a) => a.category === category);
