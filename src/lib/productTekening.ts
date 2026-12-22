/**
 * Tekeningen van producten waar nog geen foto van is (NFC-reviewsticker, NFC-reviewhanger en QR-visitekaartjes), in onze eigen stijl.
 * Gebruikt door ProductVisual (op de site, met het bijschrift "Voorbeeld") en door de OG-afbeeldingen.
 * Zodra er foto's in `afbeeldingen` van het product staan, toont de site die en vervalt de tekening vanzelf.
 */
export interface Tekening {
  /** Afmeting van het tekenvlak; de tekening vult het vlak. */
  w: number;
  h: number;
  /** SVG-inhoud, zonder <svg> eromheen. */
  body: string;
}

const BLAUW = '#1818FF';
const FONT = 'Poppins, Arial, sans-serif';

/** NFC-golfjes in een vak van 24 × 24. */
const nfc = (x: number, y: number, maat: number) =>
  `<g transform="translate(${x} ${y}) scale(${maat / 24})" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M7 9a5 5 0 0 1 0 6M11 6.5a9 9 0 0 1 0 11M15 4a13 13 0 0 1 0 16"/></g>`;

/** Nagetekende QR-code: bewust niet te scannen, het is een voorbeeld. */
function qr(x: number, y: number, maat: number): string {
  const rand = maat * 0.09;
  const cel = (maat - rand * 2) / 17;
  let d = '';
  for (let r = 0; r < 17; r++) {
    for (let k = 0; k < 17; k++) {
      const hoek = (k < 5 && r < 5) || (k > 11 && r < 5) || (k < 5 && r > 11);
      const hk = k > 11 ? k - 12 : k;
      const hr = r > 11 ? r - 12 : r;
      const vol = hoek ? hk === 0 || hr === 0 || hk === 4 || hr === 4 || (hk === 2 && hr === 2) : (k * 7 + r * 11 + k * r * 3) % 5 < 2;
      if (vol) d += `M${k} ${r}h1.04v1.04h-1.04z`;
    }
  }
  return (
    `<rect x="${x}" y="${y}" width="${maat}" height="${maat}" rx="${maat * 0.1}" fill="#fff"/>` +
    `<path transform="translate(${x + rand} ${y + rand}) scale(${cel.toFixed(3)})" d="${d}" fill="#0f1d44"/>`
  );
}

const tekst = (x: number, y: number, maat: number, gewicht: number, t: string) =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${maat}" font-weight="${gewicht}" fill="#fff" text-anchor="middle">${t}</text>`;

const links = (x: number, y: number, maat: number, gewicht: number, kleur: string, t: string) =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${maat}" font-weight="${gewicht}" fill="${kleur}">${t}</text>`;

/** Ronde sticker met witte rand, een klein beetje gedraaid zoals op een deur of raam. */
const sticker: Tekening = {
  w: 260,
  h: 260,
  body:
    `<g transform="rotate(-5 130 130)"><circle cx="130" cy="130" r="122" fill="#fff"/><circle cx="130" cy="130" r="113" fill="${BLAUW}"/>` +
    nfc(106, 32, 48) +
    tekst(130, 110, 22, 600, 'Hoe was het?') +
    qr(92, 125, 76) +
    '</g>',
};

/** Hanger met een rond gat bovenin, om een deurknop. */
const hanger: Tekening = {
  w: 200,
  h: 330,
  body:
    // De knop: rozet achter de hanger, knop door het gat.
    '<circle cx="100" cy="56" r="42" fill="#cbd5e6"/>' +
    `<path fill-rule="evenodd" d="M100 4a80 80 0 0 1 80 80v220a18 18 0 0 1-18 18H38a18 18 0 0 1-18-18V84a80 80 0 0 1 80-80zM100 32a34 34 0 1 0 0 68a34 34 0 1 0 0-68z" fill="${BLAUW}"/>` +
    '<circle cx="100" cy="58" r="24" fill="#8d9bb5"/><circle cx="94" cy="51" r="10" fill="#fff" opacity=".35"/>' +
    nfc(80, 112, 40) +
    tekst(100, 180, 20, 600, 'Hoe was het?') +
    qr(63, 194, 74) +
    tekst(100, 298, 14, 400, 'Tik of scan'),
};

/** Wit visitekaartje met QR-code, met de blauwe achterkant erachter. Geen NFC-teken: er zit geen chip in. */
const visitekaartje: Tekening = {
  w: 340,
  h: 250,
  body:
    `<g transform="rotate(7 170 125)"><rect x="30" y="38" width="290" height="174" rx="14" fill="${BLAUW}"/></g>` +
    '<g transform="rotate(-4 170 125)"><rect x="20" y="36" width="296" height="178" rx="14" fill="#fff"/>' +
    links(42, 92, 21, 600, '#0f1d44', 'Bistro Bries') +
    links(42, 115, 13, 400, '#4b5563', 'Catering en feesten') +
    links(42, 180, 13, 600, BLAUW, 'Scan en beoordeel') +
    '<rect x="194" y="74" width="102" height="102" rx="12" fill="#eff4ff"/>' +
    qr(198, 78, 94) +
    '</g>',
};

const tekeningen: Record<string, Tekening> = { sticker, hanger, visitekaartje };

/** De tekening bij een producttype, of undefined als er geen is. */
export const productTekening = (type: string): Tekening | undefined => tekeningen[type];
