# Pensiunea Arada — pensiunearada.ro

Site-ul Pensiunii Arada, Calea Radnei 197, Arad. Next.js 16 (App Router) +
Tailwind v4 + Motion, în română, generat static.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producție
```

---

## Ce trebuie confirmat înainte de lansare

| Ce | Unde | De ce |
|---|---|---|
| **Numărul de WhatsApp** | `src/config/site.ts` → `whatsapp` | Site-ul vechi avea două numere diferite: `0727 654 321` în header și `0721 222 220` în footer. Momentan folosim **0721 222 220** |
| **Adresa exactă** | `src/config/site.ts` → `address.street` | Site-ul propriu zice `Calea Radnei 197`, TripAdvisor `197A` |
| **Tarifele** | `src/data/units.ts` → `pricePerNight` | Sunt cele publicate pe site-ul vechi (170 / 190 / 220 lei). De confirmat că mai sunt valabile |
| **Ce cameră e în ce poză** | `src/data/units.ts` → `cover` / `photos` | Fotografiile de pe site-ul vechi nu erau etichetate pe tip de cameră. Am ales cadrele care par să corespundă; de verificat cu proprietarul |
| **Cheia Resend** | `.env.local` | Fără ea formularele nu trimit emailuri (vezi mai jos) |
| **Instagram / TikTok** | `src/config/site.ts` → `social` | Doar Facebook e configurat |
| **Recenzii** | — | Nu am inventat niciuna. Pe site apare doar scorul real de pe Booking (9.2), cu link către listare |

---

## Unde se editează conținutul

| Fișier | Ce conține |
|---|---|
| `src/config/site.ts` | Telefoane, email, adresă, coordonate, social, scor Booking, check-in/out |
| `src/data/units.ts` | Cele trei tipuri de cameră: descrieri, paturi, **prețuri**, culoarea ușii |
| `src/data/amenities.ts` | Dotările, grupate pe categorii |
| `src/data/faq.ts` | Întrebări frecvente + regulile casei |
| `src/data/city-guide.ts` | Ghidul Aradului și al împrejurimilor |
| `src/data/gallery.ts` | Textele alternative, ordinea galeriei și pozele alese pentru hero |
| `src/data/legal.ts` | Termeni, confidențialitate, cookies |
| `src/content/ui.ts` | Toate textele de interfață |

---

## Structură

```
src/
├─ app/                   layout rădăcină, home, rută catch-all, 404, sitemap
├─ views/                 câte un component per pagină
├─ components/
│  ├─ hero/               hero-ul cu video + fallback
│  ├─ layout/             header, footer, bara mobilă, wordmark
│  ├─ sections/           blocuri reutilizabile între pagini
│  ├─ gallery/            masonry + lightbox
│  ├─ booking/            calendar, formulare
│  ├─ motion/             reveal, parallax, marquee, smooth scroll
│  └─ ui/                 buton, secțiune, câmp, iconițe
├─ content/               textele de interfață
├─ data/                  conținutul site-ului (vezi tabelul de mai sus)
├─ lib/                   rutare, SEO, scheme de validare, utilitare
└─ actions/               server actions pentru formulare
```

Paginile: `/`, `/despre-noi`, `/camere`, `/facilitati`, `/galerie`, `/arad`,
`/rezervari`, `/contact`, `/intrebari-frecvente`, plus cele trei pagini legale.

Cele trei tipuri de cameră nu au pagini separate — sunt blocuri cu ancoră pe
`/camere` (`/camere#dubla`). Cu șase camere și douăzeci de fotografii, pagini
separate ar fi ieșit prea subțiri.

---

## Identitatea vizuală

Clădirea e placată în antracit, iar fiecare cameră are ușa ei vopsită în altă
culoare — exact ca ușa galbenă din logo. Paleta pornește de acolo:

| Token | Valoare | Unde |
|---|---|---|
| `--color-ink` | `#16171a` | fundalul, placarea |
| `--color-bone` | `#f4f2ed` | textul și secțiunile deschise |
| `--color-amber` | `#f2b705` | accentul principal — ușa din logo, lavoarul, comoda |
| `--color-poppy` / `--color-tangerine` / `--color-moss` | | culorile ușilor, folosite ca hairline pe cardurile de cameră |

Galbenul e prea luminos pentru text deschis, deci **orice stă pe amber e scris
în `ink`**, nu în `bone` — inclusiv butonul principal și selecția de text.

---

## Imagini

Cele 20 de fotografii vin de pe site-ul vechi, în `public/media/gallery/`,
redenumite după conținut (`camera-*`, `baie-*`, `exterior-*`).
`src/data/images.generated.ts` e generat — conține dimensiunile reale și un
placeholder blur base64 pentru fiecare poză.

După ce adaugi sau înlocuiești fotografii:

```bash
node scripts/generate-image-manifest.mjs
```

`next/image` servește apoi automat AVIF/WebP la dimensiunea potrivită.

**Fotografii care ar merita făcute:** sala de mic dejun, mini-marketul, terasa
interioară și o poză de zi cu firma de la stradă. Momentan nu există niciuna și
se simte pe paginile de facilități și contact.

### Videoclipul din hero

Componenta `HeroMedia` rulează pe fallback până când fișierele există: un
slideshow cu efect Ken Burns peste patru fotografii. Ca să activezi video-ul:

1. Pune fișierele în `public/media/video/`:
   - `hero-desktop.mp4` — **16:9**, 1920×1080, ≤ 4 MB
   - `hero-mobile.mp4` — **9:16**, 1080×1920, ≤ 2 MB
2. În `src/config/site.ts`, pune `hero.videoEnabled: true`.

Dacă un fișier lipsește sau nu poate fi redat, componenta revine singură la
slideshow — nu apare niciodată un dreptunghi negru.

---

## Formulare

Formularul de rezervare și cel de contact folosesc server actions, validate cu
aceeași schemă Zod pe client și pe server. Protecția anti-spam e un honeypot,
o verificare de timp și un throttle pe IP — **fără reCAPTCHA**, deci fără
frecare pentru oaspete și fără cookie-uri terțe.

Fără `RESEND_API_KEY` setat, cererea e scrisă în consola serverului și
utilizatorului i se arată un mesaj de eroare cu numărul de telefon — nimic nu se
pierde tăcut.

Butonul de WhatsApp compune mesajul din ce a completat vizitatorul (cameră,
date, număr de persoane, total estimat), deci proprietarul primește cererea
completă chiar dacă oaspetele nu apasă „Trimite".

---

## SEO

- `generateMetadata` per pagină
- JSON-LD: `LodgingBusiness` (cu tarife, dotări, clasificare, check-in/out),
  `FAQPage`, `BreadcrumbList`
- `sitemap.xml` și `robots.txt` generate automat
- Toate paginile sunt pre-generate static

Site-ul vechi era o singură pagină, deci nu există URL-uri interne de păstrat.
Redirect-urile din `next.config.ts` acoperă doar intrările WordPress și câteva
adrese pe care lumea le-ar putea avea salvate.

---

## Deploy

Recomandat Vercel (import repo → deploy). Setează `RESEND_API_KEY` și
`BOOKING_FROM_EMAIL` în variabilele de mediu ale proiectului.
