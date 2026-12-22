import type { APIRoute } from 'astro';
import { getProducts, getTellers, prijsDelen, tellerPrijsLabel, type Product } from '@/lib/catalog';
import { PLATFORMEN, platformStijl } from '@/lib/reviewplatformen';
import { absoluteUrl } from '@/lib/url';
import { brand } from '@/config/brand';
import { PRICE_NOTE } from '@/config/site';
import { LEVERTIJD } from '@/config/bestellen';
import { actie, actiePlannen } from '@/config/actie';

/** Sinds 10-12-2026: actie op Review Plus Online, losse verkoop van NFC-kaarten en totems; de gratis NFC-actie is op 1-12-2026 verlopen. */
export const GET: APIRoute = async () => {
  const [products, tellers] = await Promise.all([getProducts(), getTellers()]);
  const tellerLines = tellers.map(
    (t) =>
      `- [${t.naam}](${absoluteUrl(`/${t.slug}`)}): ${t.kort} 5 of 7 cijfers. ${tellerPrijsLabel(t)} excl. btw; pre-order met betaling vooraf via Mollie, levering: datum volgt. Voorwaarden: ${absoluteUrl('/pre-ordervoorwaarden')}. Per platform: ${PLATFORMEN.map((p) => `[${p}](${absoluteUrl(`/reviewteller/${platformStijl[p].slug}`)})`).join(', ')}.`,
  );
  const regel = (p: Product) => `- [${p.naam}](${absoluteUrl(`/${p.slug}`)}): ${prijsDelen(p).bedrag} ${prijsDelen(p).per} (${PRICE_NOTE}), max. ${p.maxExtra}${p.setVan ? ' sets' : ''} per bestelling.`;
  const teKoop = products.filter((p) => p.prijs > 0);
  const productLines = teKoop.filter((p) => !p.levering).map(regel);
  // Maatwerk heeft geen vaste levertijd en staat daarom apart.
  const maatwerkLines = teKoop.filter((p) => p.levering).map((p) => `${regel(p)} ${p.korteOmschrijving} ${p.levering}.`);
  const planLines = actiePlannen.map((p) => `- ${p.looptijd}: € ${p.jaar} per maand bij jaarlijks betalen (normaal € ${p.kwartaal} per maand, per kwartaal betaald), excl. btw. Gratis: ${p.pakket}.`);
  const body = `# ${brand.name} Shop

> ${brand.name} is reputatiemanagement-software uit Nederland. In deze shop bestellen bedrijven in Nederland en België NFC-reviewkaarten, NFC-totems, NFC-stickers en NFC-hangers waarmee klanten met één tik een review achterlaten, gedrukte visitekaartjes met QR-code, en de live reviewteller (pre-order).

## ${actie.naamDecember} (t/m 31 december 2026, daarna "${actie.naamDaarna}")
${actie.korting} korting op Review Plus Online bij jaarlijks betalen:
${planLines.join('\n')}
Plannen: ${brand.mainSiteUrl}/plans

## NFC-kaarten, totems, stickers en hangers (direct betalen via Mollie)
${productLines.join('\n')}
- Verzending naar Nederland en België gratis, levering in ${LEVERTIJD}. Voorwaarden: ${absoluteUrl('/bestelvoorwaarden')}
- NFC-kaarten, totems, stickers en hangers zijn alleen verkrijgbaar in het standaard Review Plus-ontwerp.

## Gedrukt op maat (direct betalen via Mollie)
${maatwerkLines.join('\n')}
- Verzending naar Nederland en België gratis. De leverdatum staat bij het voorbeeld. Voorwaarden: ${absoluteUrl('/bestelvoorwaarden')}

## Pre-order
${tellerLines.join('\n')}

## Belangrijke pagina's
- [Shop](${absoluteUrl('/')})
- [Bestelvoorwaarden](${absoluteUrl('/bestelvoorwaarden')})
- [Productcatalogus (JSON)](${absoluteUrl('/products.json')})

## Over ${brand.name}
- Website: ${brand.mainSiteUrl}
- Demo boeken: ${brand.demoBookingUrl}
- Contact: ${brand.email}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
