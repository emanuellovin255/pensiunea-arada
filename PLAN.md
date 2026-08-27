# Pensiunea Arada — site nou în arhitectura Piano House

## Context

Pensiunea Arada (Calea Radnei 197, Arad) are azi un one-pager WordPress/Elementor:
tot conținutul într-o singură pagină, fără structură de camere, fără galerie
propriu-zisă, fără SEO. Proprietatea în sine arată bine — clădire modernă cu
placare antracit, uși colorate individuale pe fiecare cameră, curte cu gazon,
băi renovate — dar site-ul nu o arată.

Refacem site-ul folosind **exact stack-ul și arhitectura din `piano-house-main.zip`**
(Next.js 16 App Router + Tailwind v4 + Motion + Lenis), re-tematizat pe identitatea
vizuală a Aradei și populat cu datele reale ale pensiunii. Rezultatul: site
multi-pagină, static, rapid, cu formular de rezervare + WhatsApp + link Booking.

**Sursa de adevăr pentru conținut:** pensiunearada.ro, listarea Booking
(scor 9.2) și TripAdvisor. Nimic inventat — ce nu e verificabil rămâne TODO
marcat în README.

---

## Decizii luate

| Decizie | Alegere | De ce |
|---|---|---|
| Stack | Next.js 16 + Tailwind v4 + Motion + Lenis + Resend | cerut explicit: „îl faci cu ce e făcut Piano House" |
| Limbă | **doar română** | ales de tine; scot stratul i18n din Piano House |
| Rezervări | formular (server action → Resend) + buton WhatsApp + CTA Booking.com | ales de tine |
| Pagini de detaliu per cameră | **nu** — o pagină `/camere` cu 3 blocuri | ~20 poze totale; pagini separate ar ieși subțiri |
| Recenzii individuale | **nu se inventează** | afișăm doar badge-ul Booking 9.2 cu link; `reviews.ts` rămâne gol, ca în Piano House |

**Diferența față de Piano House care cere cea mai multă muncă:** Piano House e
bilingv. Fiecare string de conținut e `{ ro: "…", en: "…" }` și rutarea trece
prin `src/app/[lang]/`. Pentru RO-only aplatizez: `L` → `string`, scot
`[lang]`, `dictionaries/`, `LangSwitcher`, `lib/i18n.ts`, `proxy.ts`.
Modificarea e mecanică dar atinge aproape toate fișierele din `src/`.

---

## Datele reale culese

### Identitate
- **Pensiunea Arada**, clasificată 3 stele, 6 camere, modernizată 2013
- Tagline actual: „Camere hoteliere la preț de pensiune"
- Calea Radnei 197, Arad, 317405 · geo `46.1764906, 21.3620936` (rezolvat din goo.gl-ul lor)
- Telefon: `0727 654 321`, `0257 338 338` · WhatsApp: `0721 222 220`
- Email: `info@pensiunearada.ro` · Facebook: `facebook.com/Pensiunea.Arada`
- Booking: **9.2/10**, „Cuplurile în special apreciază locația"
- Poziționare: la intrarea în Arad dinspre Deva/București, pe **DN7**, 250 m de intrarea în oraș, pe dreapta

### Tarife (site-ul propriu)
| Tip | Persoane | Preț/noapte |
|---|---|---|
| Single | 1 | 170 lei |
| Dublă | 2 | 190 lei |
| Triplă | 3 | 220 lei |

Mic dejun 20 lei/persoană. Negociabil pentru sejururi lungi / grupuri.

### Dotări
Cameră: saltele ortopedice · baie proprie cu duș · TV cablu LCD · încălzire
centrală · aer condiționat · wi-fi · spălătorie la cerere · trezire la cerere.
Pensiune: sală de mic dejun climatizată · terasă interioară · grădină cu mese ·
loc de picnic · parcare interioară iluminată · rampă acces persoane cu
dizabilități · mini-market · plată card (Visa/MasterCard/Maestro).

### Reguli
Check-in de la **14:00** · check-out până la **11:00** · animale mici și medii
acceptate cu acordul proprietarului (taxe suplimentare pentru mai multe animale
sau curățenie specială).

---

## Direcția vizuală

Piano House = ink foarte închis + un singur accent saturat (magenta) +
tipografie display supradimensionată + reveal-uri lente la scroll. Păstrăm
scheletul, schimbăm paleta pe ce se vede în fotografiile Aradei:

Clădirea e placată **antracit**, iar fiecare cameră are **ușa ei colorată** —
roșu, portocaliu, verde, galben. Mobilierul de interior reia galbenul (lavoarul,
comoda). Ăsta e semnul distinctiv al proprietății și devine sistemul de culoare.

```css
/* src/app/globals.css — @theme */
--color-ink:        #16171a;  /* placarea antracit */
--color-ink-soft:   #1e2024;
--color-ink-line:   #2b2e33;
--color-bone:       #f4f2ed;
--color-bone-soft:  #e9e5dc;
--color-bone-line:  #d8d2c6;
--color-bone-dim:   #a5a49f;
--color-amber:      #f2b705;  /* accent primar — lavoarul/comoda/ușa galbenă */
--color-amber-dark: #cf9a00;
--color-poppy:      #c8342b;  /* ușa roșie   */
--color-tangerine:  #e07b28;  /* ușa portocalie */
--color-moss:       #6b8f3f;  /* ușa verde   */
```

`--color-amber` înlocuiește `--color-magenta` peste tot (eyebrow-uri, focus
ring, `::selection`, butonul `primary`). Textul pe amber trece pe `ink`, nu pe
`bone` — galbenul e prea luminos pentru text deschis.

Cele trei culori de uși se folosesc **doar** ca hairline/indicator pe cardurile
de cameră și în galerie, un motiv „6 camere, 6 uși". Nu ca fundaluri.

Tipografie: rămâne **Figtree**, cu `.display` / `.eyebrow` / `.shell`
neschimbate din Piano House.

---

## Structura site-ului

```
/                              Home
/camere                        Cele 3 tipuri + tabel tarife
/facilitati                    Dotări pe categorii
/galerie                       Masonry + lightbox (~20 foto)
/arad                          Ghid: ce vizitezi în Arad și împrejurimi
/rezervari                     Formular + WhatsApp + Booking.com
/contact                       Date, hartă, program
/intrebari-frecvente           FAQ + regulile casei
/termeni-si-conditii  /politica-de-confidentialitate  /politica-cookies
```

Categorii de dotări (înlocuiesc `kitchen|comfort|outdoor|access` din Piano House):
`camera` · `mic-dejun` · `curte` · `acces`.

### Home — ordinea secțiunilor
1. **Hero** — foto exterior cu ușile colorate, Ken Burns, „de la 170 lei", CTA rezervare + camere
2. **Marquee** — `Pensiunea Arada · Calea Radnei 197 · DN7 · Arad`
3. **Intro** (ton light) — poziționarea pe DN7 + statistici: `6 camere` / `9.2 Booking` / `2013 modernizată`
4. **Camere** — 3 carduri, fiecare cu hairline-ul lui de culoare
5. **Facilități** — 4 categorii × 4 dotări
6. **Galerie teaser** — grid cu tile featured, link către galerie
7. **Arad** — 3 obiective din ghid
8. **Bandă „De ce Arada"** — parcare iluminată · mic dejun · card acceptat · animale ok
9. **CtaBand** + marquee de contact

---

## Fișiere

### Se copiază din `piano-house-main` și se adaptează
`src/components/` **integral** — `motion/` (Reveal, Parallax, SplitText, Marquee,
Counter, SmoothScroll), `ui/` (Button, Section, Field, Icon, Accordion),
`gallery/` (MasonryGallery, Lightbox), `booking/` (BookingForm, ContactForm,
DateRangePicker), `hero/`, `layout/`, `sections/`. Astea sunt partea valoroasă
și sunt aproape independente de limbă — primesc `locale` ca prop doar pentru
formatare, care devine constant `"ro-RO"`.

`src/lib/` — `utils.ts`, `seo.ts`, `booking-schema.ts`, `contact-schema.ts`,
`whatsapp.ts` (se scoate maparea `Record<Locale, …>`, rămâne varianta RO).
`src/actions/send-booking.ts`, `send-contact.ts` — neschimbate ca logică.
`scripts/generate-image-manifest.mjs` — neschimbat.
`next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `tsconfig.json`,
`package.json`, `.gitignore`, `.claude/launch.json` (port 3000, `autoPort`).

### Se rescriu de la zero
| Fișier | Conținut |
|---|---|
| `src/config/site.ts` | datele Arada de mai sus |
| `src/data/units.ts` | 3 tipuri: `single` / `dubla` / `tripla` — preț, ocupare, paturi, highlights, culoare de ușă, foto |
| `src/data/amenities.ts` | dotările Arada, 4 categorii |
| `src/data/faq.ts` | check-in/out, animale, card, mic dejun, parcare, DN7 |
| `src/data/city-guide.ts` | obiective Arad — **doar distanțe verificate**, restul se marchează aproximativ |
| `src/data/gallery.ts` | etichete + ordine + selecția pentru hero |
| `src/data/legal.ts` | termeni/confidențialitate/cookies pe datele Arada |
| `src/data/reviews.ts` | **gol** — ca în Piano House, se completează cu recenzii reale |
| `src/lib/routes.ts` | hartă plată de slug-uri, fără locale |
| `src/views/*.tsx` | 10 view-uri, refăcute pe structura de mai sus |

### Se șterg
`src/dictionaries/`, `src/lib/i18n.ts`, `src/proxy.ts`,
`src/components/layout/LangSwitcher.tsx`, `src/app/[lang]/` → `src/app/`.

---

## Imagini

20 de fotografii + logo, de pe site-ul actual (proprietatea clientului):

```bash
BASE=https://www.pensiunearada.ro/wp-content/uploads/2023/03
mkdir -p public/media/{gallery,rooms,exterior,brand}
for i in "" -2 -3 -4 -5 -6 -7 -8 -9 -10; do
  curl -sO "$BASE/pensiunea-arada-cazare-arad$i.jpg"
done
for i in $(seq 1 10); do curl -sO "$BASE/banner-pensiunea-arada-$i.jpg"; done
curl -sO "$BASE/logo-Pensiunea-Arada-Transp-600px.png"
```

Le sortez pe foldere după conținut (le-am inspectat deja: 4 interioare cu pat,
3 băi, 6 exterioare cu uși colorate, curte/gazon, lavoar galben, comodă
galbenă), le redenumesc descriptiv, apoi:

```bash
node scripts/generate-image-manifest.mjs   # dimensiuni reale + blur base64
```

Hero: cadrul cu rândul de uși colorate pe fundal antracit — e cea mai
distinctivă imagine pe care o au. `hero.videoEnabled: false`, fallback Ken
Burns pe 4 cadre, exact ca în Piano House.

---

## SEO

`generateMetadata` per pagină · JSON-LD `LodgingBusiness` + `FAQPage` +
`BreadcrumbList` · `sitemap.xml` + `robots.txt` generate · toate paginile
pre-generate static.

Site-ul vechi e un one-pager, deci nu are URL-uri interne de păstrat —
`redirects()` din `next.config.ts` se golește, cu excepția `/index.php/:path*` → `/`.

Cuvinte-cheie reale: *cazare Arad*, *pensiune Arad DN7*, *cazare intrare Arad
dinspre Deva*, *pensiune 3 stele Arad*.

---

## Verificare

```bash
npm install && npm run dev
```

Apoi, în `.claude/launch.json` e deja configurat `npm run dev` pe portul 3000 —
pornesc preview-ul și verific în browser:

1. **Home** la 1440px și la 375px — hero-ul nu taie textul, marquee-ul curge, reveal-urile pornesc la scroll
2. **`/galerie`** — masonry se așază fără goluri, lightbox-ul se deschide/închide, săgețile și `Esc` merg
3. **`/rezervari`** — date picker acceptă un interval, totalul se calculează (nopți × tarif), butonul WhatsApp deschide `wa.me` cu mesajul precompletat corect
4. **Formularul fără `RESEND_API_KEY`** — trebuie să afișeze eroare cu numărul de telefon, nu să eșueze tăcut
5. **`prefers-reduced-motion`** — emulez în browser; animațiile se opresc, layout-ul rămâne identic
6. **Dark/light** — secțiunile `tone="light"` au contrast suficient pe amber (galbenul e testat pe text `ink`, nu `bone`)

```bash
npm run build   # trebuie să treacă fără erori de tip și să pre-genereze toate rutele
npm run lint
```

La final verific că nicio pagină nu conține text rămas din Piano House
(`grep -ri "piano house\|alba iulia" src/ public/`) și că toate cele 3 tarife,
telefoanele și adresa apar corect.

---

## Ce rămâne de confirmat cu proprietarul (se trece în README)

- **WhatsApp**: site-ul vechi are două numere diferite (`0727 654 321` în header,
  `0721 222 220` în footer). Folosesc `0721 222 220`; de confirmat care e cel bun.
- **Adresa**: site-ul propriu zice `197`, TripAdvisor `197A`.
- **Tarifele** sunt cele publicate în 2023 — de confirmat că mai sunt valabile.
- **Cheia Resend** + email expeditor pe domeniu verificat.
- **Recenzii reale** pentru `src/data/reviews.ts`.
- Instagram/TikTok, dacă există.
