import type { APIRoute } from 'astro';
import { bestelPubliek, getProducts, getTellers, isAanvraagProduct, isTeBestellen, tellerPubliek, toPublic } from '@/lib/catalog';
import { absoluteUrl } from '@/lib/url';
import { COUNTRIES, PRICE_NOTE } from '@/config/site';

/**
 * Publieke catalogus. Make.com haalt deze op om het bedrag voor betaalde extra's zelf te berekenen
 * (het bedrag uit de browser wordt nooit vertrouwd). Zie docs/MAKE-SCENARIO.md.
 */
export const GET: APIRoute = async () => {
  // Producten op aanvraag staan hier nergens in: Make kan er dan nooit een betaling voor maken.
  const teBestellen = (await getProducts()).filter(isTeBestellen);
  const products = teBestellen.filter(isAanvraagProduct).map((p) => ({ ...toPublic(p), url: absoluteUrl(`/${p.slug}`) }));
  // Producten op offerte (live reviewteller) staan onder een eigen sleutel: Make (route 1) en de aanvraagflow lezen
  // alleen `products` en rekenen met prijsExtra van nfc-kaartenset en nfc-totem. Zie docs/REVIEWTELLER.md.
  // Sinds 10-12-2026 staan ook de los te koop NFC-producten hier (variant `stuk`), zie docs/BESTELLEN.md.
  const offerteProducten = [
    ...(await getTellers()).map((t) => ({ ...tellerPubliek(t), url: absoluteUrl(`/${t.slug}`) })),
    ...teBestellen.map((p) => ({ ...bestelPubliek(p), url: absoluteUrl(`/${p.slug}`) })),
  ];
  const body = {
    version: 1,
    generated_at: new Date().toISOString(),
    currency: 'EUR',
    price_note: PRICE_NOTE,
    shipping: { cost: 0, countries: COUNTRIES },
    products,
    offerte_producten: offerteProducten,
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
