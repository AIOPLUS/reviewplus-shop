# Losse verkoop NFC-kaarten en totems, en producten op aanvraag

Sinds 10-12-2026 (besluit Jordan) verkoopt de shop NFC-reviewkaarten en NFC-totems los. De gratis NFC-actie (kaartenset gratis, totem gratis bij een demo) is op 1-12-2026 verlopen; `/aanvragen` toont alleen nog een melding.

## Aanbod

| Product | Slug (URL) | Prijs excl. btw | Max. per bestelling |
|---|---|---|---|
| NFC-reviewkaarten | `nfc-kaartenset` (slug bleef, voor oude links) | € 9,95 per kaart | 50 |
| NFC-totem (tafelstandaard) | `nfc-totem` | € 24,95 per totem | 20 |

Sticker, hanger en QR-visitekaartjes zijn op aanvraag (besluit Jordan 22-12-2026): zie "Op aanvraag" hieronder.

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

## Op aanvraag

| Product | Slug (URL) | Bewaarde prijs excl. btw | Bewaard maximum |
|---|---|---|---|
| NFC-reviewsticker | `nfc-sticker` | € 7,95 per sticker | 50 |
| NFC-reviewhanger | `nfc-hanger` | € 12,95 per hanger | 50 |
| QR-visitekaartjes | `qr-visitekaartjes` | € 50 per set van 500 | 10 sets |

- De klant ziet geen prijs, levertijd of bestelknop, maar "Op aanvraag" en het formulier "Vraag een voorstel aan" (`src/components/shop/AanvraagForm.astro`, payload in `docs/LEAD-PAYLOAD.md`).
- De schakelaar staat per product in `src/content/products/*.md`: `opAanvraag: true`. De teksten voor op aanvraag staan daaronder in `aanvraag`; de prijs en de teksten om te bestellen blijven in hetzelfde bestand bewaard en komen dan nergens op de site.
- Deze producten staan niet in `/products.json`. Zo kan niemand ze bestellen, ook niet buiten de site om.
- De beelden zijn de goedgekeurde ontwerpen, geen foto's. Met `voorbeeld: true` staat er "Voorbeeld" bij; haal die regel weg zodra er een foto is.

**Een product weer direct te bestellen maken:**

1. Volg eerst de stap "Nieuw product in de shop" in `docs/make/MAKE-SCENARIO.md` (`AIOPLUS/reviewplus`).
2. Controleer de bewaarde prijs, teksten en levertijd in het productbestand en zet `opAanvraag` op `false`.
3. Het product staat dan vanzelf in de prijslijst van `/bestelvoorwaarden`, maar de rest van die tekst gaat alleen over kaarten en totems. Pas de tekst aan en geef de voorwaarden een nieuwe versie (`src/config/bestellen.ts`). Een eerdere tekst met alle vijf producten staat in commit `8a320fe` (PR #12), ook met de regels voor drukwerk (voorbeeld, akkoord en annuleren).
4. Werk de vaste teksten over op aanvraag bij: de algemene vraag in `src/config/shop-content.ts`, de eerste alinea van `src/pages/llms.txt.ts` en de regel "Op aanvraag in onze shop." op `/features` van de hoofdsite.
5. Alleen QR-visitekaartjes: vraag de klant na de bestelling om naam, gegevens en logo, stuur een voorbeeld met de leverdatum en laat pas drukken na akkoord van de klant.

## Make

Route Pre-order rekende tot 10-12-2026 alleen met de live reviewteller. Sinds 10-12-2026 (live, akkoord Jordan) werkt hij per product: prijs, naam en maximum komen uit `offerte_producten` op slug, de mails zeggen "Bestelling" met de reviewlink, en de klant komt terug op de productpagina. Een ongeldige bestelling (onbekend product, variant niet `stuk`, geen akkoord) geeft `{"ok": false}` (400). Details per module: `docs/make/MAKE-SCENARIO.md` in `AIOPLUS/reviewplus`.

Een nieuw product erbij? Volg eerst de stap "Nieuw product in de shop" in dat document, en zet het product daarna pas live.

## Lokaal testen

`npm run mock-webhook` (launch-config `reviewplus-shop-mock`) rekent net als Make en stuurt door naar een nep-Mollie; "Betalen" brengt je terug op de productpagina met `?status=betaald`.
