import type { APIRoute } from 'astro';
import { getProducts, getTellers, tellerPrijsLabel } from '@/lib/catalog';
import { PLATFORMEN, platformStijl } from '@/lib/reviewplatformen';
import { absoluteUrl } from '@/lib/url';
import { brand } from '@/config/brand';
import { formatPrice } from '@/lib/format';
import { PRICE_NOTE } from '@/config/site';
import { LEVERTIJD } from '@/config/bestellen';
import { aanbod, aanbodPerioden } from '@/config/aanbod';

/** Vanaf 1-1-2027: aanbod Review Plus Online (Pakket A), losse verkoop van NFC-kaarten en totems; de gratis NFC-actie is op 1-12-2026 verlopen. */
export const GET: APIRoute = async () => {
  const [products, tellers] = await Promise.all([getProducts(), getTellers()]);
  const tellerLines = tellers.map(
    (t) =>
      `- [${t.naam}](${absoluteUrl(`/${t.slug}`)}): ${t.kort} 5 of 7 cijfers. ${tellerPrijsLabel(t)} excl. btw; pre-order met betaling vooraf via Mollie, levering: datum volgt. Voorwaarden: ${absoluteUrl('/pre-ordervoorwaarden')}. Per platform: ${PLATFORMEN.map((p) => `[${p}](${absoluteUrl(`/reviewteller/${platformStijl[p].slug}`)})`).join(', ')}.`,
  );
  const productLines = products
    .filter((p) => p.prijs > 0)
    .map((p) => `- [${p.naam}](${absoluteUrl(`/${p.slug}`)}): ${formatPrice(p.prijs)} per ${p.extraEenheid} (${PRICE_NOTE}), max. ${p.maxExtra} per bestelling.`);
  const planLines = aanbodPerioden.map((p) => `- ${p.label}: € ${p.perMaand} per maand (€ ${p.perMaand * p.maanden} per ${p.eenheid} vooraf), ${p.vast}, excl. btw.`);
  const body = `# ${brand.name} Shop

> ${brand.name} is reputatiemanagement-software uit Nederland. In deze shop bestellen bedrijven in Nederland en België NFC-reviewkaarten en NFC-totems waarmee klanten met één tik een review achterlaten, en de live reviewteller (pre-order).

## ${aanbod.naam}
Eén pakket; je kiest hoe lang je vooruitbetaalt en zit nooit langer vast dan die periode. Daarna verlengt het met dezelfde periode, opzeggen tot 30 dagen voor het einde. Gratis welkomstpakket: ${aanbod.welkomstpakket}.
${planLines.join('\n')}
Plannen: ${brand.mainSiteUrl}/plans

## NFC-kaarten en totems (direct betalen via Mollie)
${productLines.join('\n')}
- Verzending naar Nederland en België gratis, levering in ${LEVERTIJD}. Voorwaarden: ${absoluteUrl('/bestelvoorwaarden')}
- NFC-kaarten en totems zijn alleen verkrijgbaar in het standaard Review Plus-ontwerp.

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
