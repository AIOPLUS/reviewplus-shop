import { getCollection, type CollectionEntry } from 'astro:content';
import { LEVERTIJD } from '@/config/bestellen';
import { formatPrice } from './format';

export type Product = CollectionEntry<'products'>['data'];
export type Sector = CollectionEntry<'sectors'>['data'];

export async function getProducts(): Promise<Product[]> {
  const entries = await getCollection('products');
  return entries.map((e) => (e.data.opAanvraag ? { ...e.data, ...e.data.aanvraag } : e.data)).sort((a, b) => a.volgorde - b.volgorde);
}

/** Direct te bestellen en te betalen. Alleen deze producten hebben een prijs op de site en staan in /products.json. */
export const isTeBestellen = (p: Pick<Product, 'opAanvraag' | 'prijs'>): boolean => !p.opAanvraag && p.prijs > 0;

export async function getSectors(): Promise<Sector[]> {
  const entries = await getCollection('sectors');
  return entries.map((e) => e.data);
}

const MEERVOUD: Record<string, string> = { kaart: 'kaarten', totem: 'totems', sticker: 'stickers', hanger: 'hangers', 'set van 500': 'sets van 500' };

/** Meervoud van de eenheid van een product: "kaarten", "stickers". */
export const meervoudVan = (p: Pick<Product, 'extraEenheid'>): string => MEERVOUD[p.extraEenheid] ?? `${p.extraEenheid}s`;

/** Prijs en eenheid apart: "€ 9,95" + "per kaart", of bij een set "€ 50" + "per 500 stuks". */
export function prijsDelen(p: Pick<Product, 'prijs' | 'extraEenheid' | 'setVan'>): { bedrag: string; per: string } {
  return p.setVan
    ? { bedrag: formatPrice(p.prijs).replace(/,00$/, ''), per: `per ${p.setVan} stuks` }
    : { bedrag: formatPrice(p.prijs), per: `per ${p.extraEenheid}` };
}

export const OP_AANVRAAG = 'Op aanvraag';

/** Labels over voorraad en levering. Maatwerk heeft een eigen leverregel en nooit de vaste levertijd. */
export const voorraadLabel = (p: Pick<Product, 'levering' | 'opAanvraag'>): string =>
  p.opAanvraag ? OP_AANVRAAG : p.levering ? 'Op maat gedrukt' : 'Op voorraad';
export const leverLabel = (p: Pick<Product, 'levering' | 'opAanvraag'>): string =>
  p.opAanvraag ? OP_AANVRAAG : (p.levering ?? `Op voorraad · verzonden binnen ${LEVERTIJD}`);

/**
 * Alleen de kaarten en de totem horen bij de oude gratis aanvraag. Make-route 1 en de aanvraagflow lezen `products` uit
 * /products.json; nieuwe losse producten (sticker, hanger, visitekaartje) staan daarom alleen onder `offerte_producten`.
 */
export const isAanvraagProduct = (p: Pick<Product, 'type'>): boolean => p.type === 'kaartenset' || p.type === 'totem';

/** Publieke catalogus: gebruikt door /products.json (Make herberekent bedragen hieruit) en de aanvraagflow. */
export interface PublicProduct {
  slug: string;
  naam: string;
  type: Product['type'];
  prijs: number;
  normalePrijs: number;
  gratisVoorwaarde: Product['gratisVoorwaarde'];
  gratisAantal: number;
  maxPerBedrijf: number;
  prijsExtra: number;
  extraEenheid: string;
  maxExtra: number;
  status: Product['status'];
}

export function toPublic(p: Product): PublicProduct {
  return {
    slug: p.slug,
    naam: p.naam,
    type: p.type,
    prijs: p.prijs,
    normalePrijs: p.normalePrijs,
    gratisVoorwaarde: p.gratisVoorwaarde,
    gratisAantal: p.gratisAantal,
    maxPerBedrijf: p.maxPerBedrijf,
    prijsExtra: p.prijsExtra,
    extraEenheid: p.extraEenheid,
    maxExtra: p.maxExtra,
    status: p.status,
  };
}

/**
 * Losse verkoop van NFC-kaarten en totems (sinds 10-12-2026), stickers, hangers en visitekaartjes: ook onder `offerte_producten` in /products.json, met één
 * variant `stuk`. De Make-route Pre-order zoekt de prijs op slug en variant (zie docs/BESTELLEN.md).
 */
export function bestelPubliek(p: Product) {
  return {
    slug: p.slug,
    naam: p.naam,
    status: p.status,
    bestellen: 'direct' as const,
    eenheid: p.extraEenheid,
    max: p.maxExtra,
    varianten: [{ id: 'stuk', label: `per ${p.extraEenheid}`, prijs: p.prijs > 0 ? p.prijs : null }],
  };
}

/** Specs zonder TODO-waarden (die tonen we niet op de site). */
export function visibleSpecs(p: Product): { label: string; value: string }[] {
  const rows = [
    // De inhoud hoort bij de prijs ("per sticker", "500 kaartjes per set").
    { label: 'Inhoud', value: p.opAanvraag ? '' : (p.specs.inhoud ?? '') },
    { label: 'Afmeting', value: p.specs.afmeting },
    { label: 'Materiaal', value: p.specs.materiaal },
    { label: 'NFC-chip', value: p.specs.nfcChip },
    { label: 'QR-code', value: !p.specs.qr ? 'Nee' : p.specs.nfcChip === 'Geen' ? 'Ja' : 'Ja, voor telefoons zonder NFC' },
    { label: 'Werkt met', value: p.platformen.join(', ') },
  ];
  return rows.filter((r) => r.value && !/^TODO/i.test(r.value));
}

// ── Producten buiten de gratis actie (live reviewteller, pre-order) ─────────────────────────────────────────────────────
export type Teller = CollectionEntry<'tellers'>['data'];

export async function getTellers(): Promise<Teller[]> {
  return (await getCollection('tellers')).map((e) => e.data).sort((a, b) => a.volgorde - b.volgorde);
}

/** "vanaf € 499" als er prijzen zijn, anders "Prijs volgt". Prijzen excl. btw. */
export function tellerPrijsLabel(t: Teller): string {
  const prijzen = t.varianten.map((v) => v.prijs).filter((x): x is number => x !== null);
  if (!prijzen.length) return 'Prijs volgt';
  const min = Math.min(...prijzen);
  return `${new Set(prijzen).size > 1 ? 'vanaf ' : ''}€ ${min.toLocaleString('nl-NL', { minimumFractionDigits: min % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
}

/**
 * Voor /products.json, onder de sleutel `offerte_producten` (naam niet wijzigen: de Make-route Pre-order leest de prijzen
 * daaruit; route 1 leest alleen `products`).
 */
export function tellerPubliek(t: Teller) {
  return {
    slug: t.slug,
    naam: t.naam,
    status: t.status,
    bestellen: t.status === 'pre-order' ? 'preorder' : 'offerte',
    varianten: t.varianten.map((v) => ({ id: v.id, label: v.label, prijs: v.prijs })),
  };
}
