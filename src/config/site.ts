export const siteConfig = {
  name: "Pensiunea Arada",
  legalName: "Pensiunea Arada",
  url: "https://www.pensiunearada.ro",

  /** Classified three stars — the three stars in the logo. */
  stars: 3,
  rooms: 6,
  modernisedYear: 2013,

  address: {
    street: "Calea Radnei 197",
    city: "Arad",
    county: "Arad",
    postalCode: "317405",
    country: "RO",
  },
  /** Resolved from the Google Maps short link on the old site. */
  geo: { lat: 46.1764906, lng: 21.3620936 },

  phones: [
    { display: "0727 654 321", raw: "+40727654321", primary: true },
    { display: "0257 338 338", raw: "+40257338338", primary: false },
  ],
  email: "info@pensiunearada.ro",
  /**
   * The old site carried two WhatsApp numbers — 0727 654 321 in the header and
   * 0721 222 220 in the footer. The footer one is the dedicated WhatsApp line;
   * confirm with the owner before launch (see README).
   */
  whatsapp: "40721222220",

  social: {
    facebook: "https://www.facebook.com/Pensiunea.Arada",
  },

  /** The listing carries the guest score shown on the site. */
  booking: {
    url: "https://www.booking.com/hotel/ro/pensiune-arada-arad.ro.html",
    score: 9.2,
  },

  checkIn: "14:00",
  checkOut: "11:00",

  /** Breakfast is charged per person, on top of the room rate. */
  breakfastPerPerson: 20,

  /**
   * Hero video. Until the owner supplies the two files this stays false and the
   * hero renders its photographs with a slow Ken Burns pan instead. The layout
   * is identical either way, so turning it on moves nothing on the page.
   */
  hero: {
    videoEnabled: false,
    desktop: "/media/video/hero-desktop.mp4",
    mobile: "/media/video/hero-mobile.mp4",
    desktopWebm: "/media/video/hero-desktop.webm",
    mobileWebm: "/media/video/hero-mobile.webm",
    poster: "/media/gallery/exterior-curte-usi-colorate.jpg",
  },
} as const;

export const mapsUrl = `https://www.openstreetmap.org/?mlat=${siteConfig.geo.lat}&mlon=${siteConfig.geo.lng}#map=18/${siteConfig.geo.lat}/${siteConfig.geo.lng}`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${siteConfig.geo.lat},${siteConfig.geo.lng}`;
