/**
 * Actie op Review Plus Online (besluit Jordan 10-12-2026): 50% korting bij jaarlijks betalen.
 * Tot en met `decemberTot` heet het "Decemberactie", daarna "Starterskorting" (de korting blijft).
 * De wissel gebeurt in de browser (script in ActieBalk), zodat er op 1 januari geen nieuwe deploy nodig is.
 * Prijzen per maand excl. btw; gelijk houden met `plannen` in reviewplus-site/src/config/content.ts.
 */
export const actie = {
  decemberTot: '2026-12-31',
  naamDecember: 'Decemberactie',
  naamDaarna: 'Starterskorting',
  korting: '50%',
} as const;

export const actiePlannen = [
  { looptijd: '1 jaar', kwartaal: '79,95', jaar: '39,95', pakket: '5 NFC-kaarten & 3 NFC-totems', uitgelicht: false },
  { looptijd: '2 jaar', kwartaal: '69,95', jaar: '34,95', pakket: '10 NFC-kaarten & 5 NFC-totems', uitgelicht: true },
  { looptijd: '3 jaar', kwartaal: '59,95', jaar: '29,95', pakket: '15 NFC-kaarten & 7 NFC-totems', uitgelicht: false },
] as const;
