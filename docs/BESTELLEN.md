# Losse verkoop NFC-kaarten en totems

Sinds 10-12-2026 (besluit Jordan) verkoopt de shop NFC-reviewkaarten en NFC-totems los. De gratis NFC-actie (kaartenset gratis, totem gratis bij een demo) is op 1-12-2026 verlopen; `/aanvragen` toont alleen nog een melding.

## Aanbod

| Product | Slug (URL) | Prijs excl. btw | Max. per bestelling |
|---|---|---|---|
| NFC-reviewkaarten | `nfc-kaartenset` (slug bleef, voor oude links) | € 9,95 per kaart | 50 |
| NFC-totem (tafelstandaard) | `nfc-totem` | € 24,95 per totem | 20 |

- Prijzen en maxima staan in `src/content/products/*.md` (`prijs`, `maxExtra`).
- Verzending naar NL en BE is gratis. Levertijd: 1 tot 3 werkdagen na betaling (`src/config/bestellen.ts`).
- Voorwaarden: `/bestelvoorwaarden` (versie in `src/config/bestellen.ts`; nog te laten controleren door een jurist).
- Bij een abonnement op Review Plus Online krijgt de klant een gratis welkomstpakket met kaarten en totems (5 kaarten en 3 totems; `src/config/aanbod.ts`, vanaf 1-1-2027).

## Flow

1. Op de productpagina vult de klant het formulier in (`src/components/shop/BestelForm.astro`): aantal, optioneel de link naar de reviewpagina, bedrijf, bezorgadres, contact en akkoord.
2. De site stuurt `request_type: preorder` naar de Make-webhook, met `product.slug` = `nfc-kaartenset` of `nfc-totem`, `product.variant` = `stuk` en `product.reviewlink` (payload: `docs/LEAD-PAYLOAD.md`).
3. Make (route "Pre-order", modules 170–178) haalt `/products.json` op en zoekt de prijs onder `offerte_producten` op slug en variant (`stuk`). Make rekent het bedrag zelf uit, maakt de Mollie-betaling en antwoordt met `checkoutUrl`.
4. Na betalen of annuleren komt de klant terug op de productpagina: `/<slug>?status=betaald` of `?status=geannuleerd`, anker `#bestellen`.
5. Mollie meldt de betaling via route 3; support en klant krijgen een mail.

**Na een betaalde bestelling (handwerk):** koppel de kaarten of totems aan de reviewpagina van de klant (staat in de mail; geen link ingevuld, neem dan contact op), verstuur binnen 1 tot 3 werkdagen en maak de factuur in Moneybird.

## Make

Route Pre-order rekende tot 10-12-2026 alleen met de live reviewteller. Sinds 10-12-2026 (live, akkoord Jordan) werkt hij per product: prijs, naam en maximum komen uit `offerte_producten` op slug, de mails zeggen "Bestelling" met de reviewlink, en de klant komt terug op de productpagina. Een ongeldige bestelling (onbekend product, variant niet `stuk`, geen akkoord) geeft `{"ok": false}` (400). Details per module: `docs/make/MAKE-SCENARIO.md` in `AIOPLUS/reviewplus`.

## Lokaal testen

`npm run mock-webhook` (launch-config `reviewplus-shop-mock`) rekent net als Make en stuurt door naar een nep-Mollie; "Betalen" brengt je terug op de productpagina met `?status=betaald`.
