import { media, type MediaImage } from "@/data/images.generated";

export type GalleryTag = "camere" | "bai" | "exterior";

export type GalleryItem = MediaImage & {
  id: string;
  tag: GalleryTag;
  alt: string;
};

function basename(src: string) {
  return src
    .split("/")
    .pop()!
    .replace(/\.(jpe?g|png)$/i, "");
}

/**
 * Written per photo rather than generated from the filename: a screen reader
 * should hear what is in the frame, not a slug.
 */
const ALT: Record<string, string> = {
  "exterior-curte-usi-colorate":
    "Rândul de camere al Pensiunii Arada, cu fațadă antracit și uși colorate, văzut din curte",
  "exterior-alee-sezlonguri":
    "Aleea dintre camere, cu gazon și mese de curte, la Pensiunea Arada",
  "exterior-alee-seara":
    "Aleea pensiunii seara, cu ușile camerelor iluminate",
  "exterior-gazon-seara":
    "Curtea cu gazon a Pensiunii Arada în lumina serii",
  "exterior-parcare-noapte":
    "Parcarea interioară iluminată a pensiunii, noaptea",
  "exterior-intrare-firma":
    "Intrarea în Pensiunea Arada de pe Calea Radnei, cu firma luminoasă",
  "exterior-usa-rosie":
    "Ușa roșie a uneia dintre camere, pe fațada antracit",
  "exterior-fatada-usi":
    "Fațada pensiunii, cu ușile individuale ale camerelor",
  "camera-pat-perdele-verzi":
    "Cameră dublă cu pat matrimonial și perdele verzi",
  "camera-pat-perdele-verzi-2":
    "Camera dublă văzută din celălalt capăt, cu fereastra spre curte",
  "camera-pat-usa-galbena": "Cameră cu pat matrimonial și ușă galbenă",
  "camera-pat-lemn-inchis":
    "Cameră triplă, cu pat din lemn masiv și perete galben",
  "camera-usa-galbena-pat":
    "Interior de cameră, cu ușa galbenă și patul din lemn închis",
  "camera-birou-tv": "Cameră single, cu birou și televizor LCD",
  "camera-comoda-galbena":
    "Comoda galbenă și televizorul dintr-una dintre camere",
  "baie-lavoar-galben": "Baie proprie, cu lavoar galben și oglindă",
  "baie-lavoar-galben-2": "Baia camerei, cu lavoar galben și duș",
  "baie-cabina-dus": "Cabină de duș cu ramă neagră, în baia camerei",
  "baie-dus-fereastra": "Baie luminoasă, cu duș și fereastră",
  "baie-lavoar-caramiziu": "Baie cu perete cărămiziu și lavoar rotund",
};

const tagOf = (id: string): GalleryTag =>
  id.startsWith("exterior") ? "exterior" : id.startsWith("baie") ? "bai" : "camere";

/**
 * The order the gallery opens in. Sorting by filename alone would open on the
 * bathrooms and bury the one shot that makes this place recognisable — the row
 * of coloured doors — so the strongest frames are listed first and everything
 * unlisted keeps its filename order at the end.
 */
const FEATURED = [
  "exterior-curte-usi-colorate",
  "camera-pat-perdele-verzi",
  "baie-lavoar-galben-2",
  "exterior-alee-seara",
  "camera-pat-usa-galbena",
  "exterior-alee-sezlonguri",
  "camera-comoda-galbena",
  "baie-cabina-dus",
  "exterior-gazon-seara",
  "camera-pat-lemn-inchis",
  "baie-dus-fereastra",
  "exterior-usa-rosie",
  "camera-birou-tv",
];

const rank = (id: string) => {
  const index = FEATURED.indexOf(id);
  return index === -1 ? FEATURED.length : index;
};

export const galleryItems: GalleryItem[] = media.gallery
  .map((photo) => {
    const id = basename(photo.src);
    return {
      ...photo,
      id,
      tag: tagOf(id),
      alt: ALT[id] ?? `Pensiunea Arada, Arad — ${id}`,
    };
  })
  .sort((a, b) => rank(a.id) - rank(b.id));

export const galleryFilters: { id: "all" | GalleryTag; count: number }[] = [
  { id: "all", count: galleryItems.length },
  { id: "camere", count: galleryItems.filter((i) => i.tag === "camere").length },
  { id: "bai", count: galleryItems.filter((i) => i.tag === "bai").length },
  {
    id: "exterior",
    count: galleryItems.filter((i) => i.tag === "exterior").length,
  },
];

const pick = (id: string) => galleryItems.find((i) => i.id === id)!;

/**
 * Hero fallback slides, shown until the owner supplies video — and kept
 * afterwards for reduced-motion and data-saver visitors. All four are the
 * wide 1600×769 frames, so none of them is cropped to fit the hero.
 */
export const heroSlides: MediaImage[] = [
  pick("exterior-curte-usi-colorate"),
  pick("exterior-gazon-seara"),
  pick("camera-pat-perdele-verzi-2"),
  pick("exterior-usa-rosie"),
];

/**
 * Nine shots for the homepage teaser. The first is the featured tile — two
 * columns wide, two rows tall on desktop — so the count stays at nine to fill
 * the grid exactly. Landscape frames only: the tiles are 3:2 and the two
 * portrait bathroom shots would lose their top and bottom inside them.
 */
export const galleryTeaser: GalleryItem[] = [
  pick("exterior-curte-usi-colorate"),
  pick("camera-pat-perdele-verzi"),
  pick("baie-lavoar-galben-2"),
  pick("exterior-alee-seara"),
  pick("camera-pat-usa-galbena"),
  pick("exterior-alee-sezlonguri"),
  pick("camera-comoda-galbena"),
  pick("baie-dus-fereastra"),
  pick("exterior-gazon-seara"),
];

/** The courtyard in daylight — the portrait beside the homepage intro. */
export const courtyardLounge = pick("exterior-alee-sezlonguri");
/** After dark — the full-bleed backdrop behind the closing CTA. */
export const courtyardNight = pick("exterior-alee-seara");
/** The sign on Calea Radnei, for the contact and location blocks. */
export const gateShot = pick("exterior-intrare-firma");
export const signAtNight = pick("exterior-parcare-noapte");
