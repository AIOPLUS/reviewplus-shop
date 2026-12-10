/**
 * Merkgegevens van Review Plus. Eén bron voor header, footer, schema en e-mails.
 */
export const brand = {
  name: 'Review Plus',
  /** Review Plus is een handelsnaam van de eenmanszaak PIEROT SALES. */
  legalName: 'PIEROT SALES',
  /** KvK-nummer van PIEROT SALES; leeg = niet tonen. TODO: Jordan vult het in (wettelijk verplicht op de site). */
  kvk: '',
  mainSiteUrl: 'https://www.reviewplus.io',
  appLoginUrl: 'https://app.reviewplus.io/login',
  /** Demo inplannen op de hoofdsite (Google Agenda van support@reviewplus.io); Teamleader Bookings stopt op 16-12-2026. */
  demoBookingUrl: 'https://www.reviewplus.io/demo',
  email: 'support@reviewplus.io',
  /** Rasterlogo voor schema.org/Google (min. 112px). Icoon zelf: components/layout/Logo.astro */
  logo: '/assets/brand/logo-512.png',
  // TODO: Jordan vult de echte profielen in (de huidige site linkt naar algemene placeholders).
  social: {
    linkedin: '',
    instagram: '',
    facebook: '',
  },
  tagline: 'Maak het jezelf makkelijker.',
} as const;

/** Navigatie gelijk aan www.reviewplus.io. Framer-pagina's zijn absolute URLs. */
export const mainNav = [
  { label: 'Home', href: `${brand.mainSiteUrl}/` },
  { label: 'Het product', href: `${brand.mainSiteUrl}/features` },
  { label: 'Over ons', href: `${brand.mainSiteUrl}/about` },
  { label: 'Kennisbank', href: `${brand.mainSiteUrl}/articles` },
] as const;

export const footerNav = [
  {
    title: 'Bedrijf',
    links: [
      { label: 'Home', href: `${brand.mainSiteUrl}/` },
      { label: 'Over ons', href: `${brand.mainSiteUrl}/about` },
      { label: 'Contact', href: `${brand.mainSiteUrl}/contact` },
      { label: 'Kennisbank', href: `${brand.mainSiteUrl}/articles` },
    ],
  },
  {
    title: 'Product',
    links: [
      { label: 'Functies', href: `${brand.mainSiteUrl}/features` },
      { label: 'Prijzen', href: `${brand.mainSiteUrl}/plans` },
      { label: 'Shop', href: '/' , internal: true },
    ],
  },
  {
    title: 'Wettelijk',
    links: [
      { label: 'Algemene voorwaarden', href: `${brand.mainSiteUrl}/term-and-conditions` },
      { label: 'Privacyverklaring', href: `${brand.mainSiteUrl}/privacy-policy` },
      { label: 'Actievoorwaarden', href: '/actievoorwaarden', internal: true },
    ],
  },
] as const;
