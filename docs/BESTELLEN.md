# Losse verkoop NFC-kaarten, totems, stickers, hangers en QR-visitekaartjes

Sinds 10-12-2026 (besluit Jordan) verkoopt de shop NFC-reviewkaarten en NFC-totems los. De gratis NFC-actie (kaartenset gratis, totem gratis bij een demo) is op 1-12-2026 verlopen; `/aanvragen` toont alleen nog een melding.

## Aanbod

| Product | Slug (URL) | Prijs excl. btw | Max. per bestelling |
|---|---|---|---|
| NFC-reviewkaarten | `nfc-kaartenset` (slug bleef, voor oude links) | € 9,95 per kaart | 50 |
| NFC-totem (tafelstandaard) | `nfc-totem` | € 24,95 per totem | 20 |
| NFC-reviewsticker (besluit Jordan 22-12-2026) | `nfc-sticker` | € 7,95 per sticker | 50 |
| NFC-reviewhanger (besluit Jordan 22-12-2026) | `nfc-hanger` | € 12,95 per hanger | 50 |
| QR-visitekaartjes (besluit Jordan 22-12-2026) | `qr-visitekaartjes` | € 50 per set van 500 | 10 sets |

- Sticker, hanger en visitekaartje hebben nog geen foto: de site toont een tekening met het bijschrift "Voorbeeld" (`src/lib/productTekening.ts`). Zet je een foto in `afbeeldingen`, dan vervalt de tekening.
- Sticker, hanger en visitekaartje staan in `/products.json` alleen onder `offerte_producten`, niet onder `products` (dat is de oude gratis aanvraag).
- QR-visitekaartjes zijn gedrukt, zonder chip, en worden per set van 500 verkocht (`setVan`): de prijs staat overal als "€ 50 per 500 stuks".
- QR-visitekaartjes hebben een eigen leverregel (`levering`). Zolang die er staat, toont de shop nergens de vaste levertijd bij dit product.
- Prijzen en maxima staan in `src/content/products/*.md` (`prijs`, `maxExtra`).
- Verzending naar NL en BE is gratis. Levertijd: 1 tot 3 werkdagen na betaling (`src/config/bestellen.ts`), behalve bij QR-visitekaartjes.
- Voorwaarden: `/bestelvoorwaarden` (versie in `src/config/bestellen.ts`; nog te laten controleren door een jurist).
- Bij een abonnement op Review Plus Online krijgt de klant een gratis welkomstpakket met kaarten en totems (`src/config/actie.ts`).

## Flow

1. Op de productpagina vult de klant het formulier in (`src/components/shop/BestelForm.astro`): aantal, optioneel de link naar de reviewpagina, bedrijf, bezorgadres, contact en akkoord.
2. De site stuurt `request_type: preorder` naar de Make-webhook, met `product.slug` = `nfc-kaartenset`, `nfc-totem`, `nfc-sticker`, `nfc-hanger` of `qr-visitekaartjes`, `product.variant` = `stuk` en `product.reviewlink` (payload: `docs/LEAD-PAYLOAD.md`).
3. Make (route "Pre-order", modules 170–178) haalt `/products.json` op en zoekt de prijs onder `offerte_producten` op slug en variant (`stuk`). Make rekent het bedrag zelf uit, maakt de Mollie-betaling en antwoordt met `checkoutUrl`.
4. Na betalen of annuleren komt de klant terug op de productpagina: `/<slug>?status=betaald` of `?status=geannuleerd`, anker `#bestellen`.
5. Mollie meldt de betaling via route 3; support en klant krijgen een mail.

**Na een betaalde bestelling (handwerk):** koppel de kaarten of totems aan de reviewpagina van de klant (staat in de mail; geen link ingevuld, neem dan contact op), verstuur binnen 1 tot 3 werkdagen en maak de factuur in Moneybird.

**Bij QR-visitekaartjes:** vraag de klant om naam, gegevens en logo, stuur een voorbeeld met de leverdatum en laat pas drukken na akkoord van de klant.

## Make

Route Pre-order rekende tot 10-12-2026 alleen met de live reviewteller. Sinds 10-12-2026 (live, akkoord Jordan) werkt hij per product: prijs, naam en maximum komen uit `offerte_producten` op slug, de mails zeggen "Bestelling" met de reviewlink, en de klant komt terug op de productpagina. Een ongeldige bestelling (onbekend product, variant niet `stuk`, geen akkoord) geeft `{"ok": false}` (400). Details per module: `docs/make/MAKE-SCENARIO.md` in `AIOPLUS/reviewplus`.

Een nieuw product erbij? Volg eerst de stap "Nieuw product in de shop" in dat document, en zet het product daarna pas live.

## Lokaal testen

`npm run mock-webhook` (launch-config `reviewplus-shop-mock`) rekent net als Make en stuurt door naar een nep-Mollie; "Betalen" brengt je terug op de productpagina met `?status=betaald`.
