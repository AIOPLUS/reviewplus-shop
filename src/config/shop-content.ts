/** Algemene shop-teksten die op meerdere pagina's terugkomen. */

/**
 * Social proof. Alleen echte, geverifieerde gegevens.
 * 500+: telling Jordan 16-12-2026 (klanten die Jordan zelf sloot; extra locaties tellen niet mee). Gelijk houden met www.reviewplus.io.
 */
export const socialProof = {
  customerCount: 'Meer dan 500 ondernemers',
  platforms: ['Google', 'Trustpilot', 'Tripadvisor', 'Facebook'],
  /**
   * TODO: Jordan levert echte reviews/klantlogo's aan (met toestemming).
   * Formaat: { quote: '...', naam: 'Voornaam', bedrijf: 'Bedrijfsnaam', plaats: 'Plaats' }
   */
  testimonials: [] as { quote: string; naam: string; bedrijf: string; plaats: string }[],
};

/**
 * FAQ van de voorpagina (sinds 10-12-2026: de decemberactie op Review Plus Online, daarna "Starterskorting").
 * De gratis NFC-actie is op 1-12-2026 verlopen. Prijzen gelijk houden met src/config/actie.ts.
 */
export const shopFaq = [
  {
    vraag: 'Hoeveel korting krijg ik?',
    antwoord:
      'Betaal je Review Plus Online per jaar, dan krijg je 50% korting: € 39,95 per maand bij 1 jaar, € 34,95 bij 2 jaar en € 29,95 bij 3 jaar. Betaal je per kwartaal, dan is het € 79,95, € 69,95 of € 59,95 per maand. Alle prijzen zijn exclusief btw.',
  },
  {
    vraag: 'Wat krijg ik met Review Plus Online?',
    antwoord:
      'Je verzamelt automatisch reviews, reageert op reviews met hulp van AI en ziet alle reviewplatformen in één dashboard. Bij elk abonnement krijg je gratis NFC-reviewkaarten en NFC-totems: 5 kaarten en 3 totems bij 1 jaar, 10 kaarten en 5 totems bij 2 jaar, 15 kaarten en 7 totems bij 3 jaar.',
  },
  {
    vraag: 'Hoe begin ik?',
    antwoord:
      'Plan een vrijblijvende demo van 30 minuten via Google Meet op reviewplus.io/demo. Je kiest zelf een dag en tijd. In de demo laten we zien hoe Review Plus werkt voor jouw bedrijf.',
  },
  {
    vraag: 'Kan ik NFC-kaarten, totems, stickers of hangers los kopen?',
    antwoord:
      'Ja. Een NFC-reviewkaart kost € 9,95 en een NFC-totem € 24,95, exclusief btw. Je betaalt direct via iDEAL of creditcard, de verzending naar Nederland en België is gratis en we versturen binnen 1 tot 3 werkdagen na je betaling. Stickers, hangers en visitekaartjes zijn op aanvraag: je krijgt eerst een voorstel met de prijs en de levertijd.',
  },
  {
    vraag: 'Wat is de live reviewteller?',
    antwoord:
      'Een houten teller met mechanische klapcijfers die het logo van je reviewplatform, je gemiddelde score en je aantal reviews laat zien. Er is een versie voor Google, Trustpilot, Tripadvisor, Booking.com, Airbnb en Yelp, met 5 of 7 cijfers. Nu te pre-orderen vanaf € 499 excl. btw.',
  },
];
