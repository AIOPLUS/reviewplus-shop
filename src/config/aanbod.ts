/**
 * Aanbod van Review Plus Online op de voorpagina van de shop: Pakket A (besluit Jordan 16-12-2026, live vanaf 1-1-2027).
 * Eén pakket; de klant kiest alleen hoe lang hij vooruitbetaalt, en zit nooit langer vast dan die periode.
 * Prijzen per maand excl. btw; gelijk houden met `perioden` in reviewplus-site/src/config/content.ts.
 * Vervangt de Decemberactie (actie.ts, tot en met 31-12-2026).
 */
export const aanbod = {
  naam: 'Review Plus Online',
  welkomstpakket: '5 NFC-kaarten & 3 NFC-totems',
} as const;

export const aanbodPerioden = [
  { label: 'Per kwartaal', vast: '3 maanden vast', eenheid: 'kwartaal', maanden: 3, perMaand: 60, uitgelicht: false },
  { label: 'Per halfjaar', vast: '6 maanden vast', eenheid: 'halfjaar', maanden: 6, perMaand: 45, uitgelicht: false },
  { label: 'Per jaar', vast: '12 maanden vast', eenheid: 'jaar', maanden: 12, perMaand: 30, uitgelicht: true },
] as const;

/** Laagste prijs per maand (per jaar betalen), voor "vanaf". */
export const vanafPerMaand = Math.min(...aanbodPerioden.map((p) => p.perMaand));
