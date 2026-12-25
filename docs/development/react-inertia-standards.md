# React en Inertia

De React-frontend van de Laravel-app staat onder `website/resources/js/`. Laravel beheert de URL’s en levert de gegevens. Inertia verbindt de webroutes met React-pagina’s. De [systeemarchitectuur](../architecture/index.md) en [paginacontracten](../architecture/inertia.md) beschrijven die grens.

## Pagina’s, layouts en componenten

| Plaats | Verantwoordelijkheid |
| --- | --- |
| `pages/public/<feature>/` | Paginaprops, metadata en compositie van een publieke route. De Inertia-paginanaam komt overeen met het pad onder `pages/` zonder extensie. |
| `layouts/` | Shell en gedeelde providers voor een groep pagina’s. De publieke layout draagt de huisstijl, header en footer. |
| `features/<feature>/components/` | Componenten die domeinbegrippen kennen. Houd gerichte CSS Modules en componenttests bij de component. |
| `components/ui/` | Gedeelde componenten met getypeerde, domeinonafhankelijke props. De [componentcatalogus](../design/components.md) geeft aan wanneer je ze gebruikt. |
| Wayfinder-output | Gegenereerde TypeScript-routes en acties in `resources/js/routes/`, `actions/` en `wayfinder/`. De build genereert ze vanuit Laravel. |

### Gedeelde componenten en imports

1. Raadpleeg de [componentcatalogus](../design/components.md) voordat je een nieuw UI-patroon bouwt. Gebruik een bestaande bouwsteen of Mantine direct. Leg gedeelde visuele defaults vast in het publieke thema.
2. Plaats herbruikbaar gedrag in `components/ui/` zodra meerdere features hetzelfde patroon nodig hebben. Maak de API klein en getypeerd. Geef tekst, inhoud en acties door als props, `children` of callbacks. De feature bepaalt de labels, domeinstatussen, bestemmingen en gegevens. Gedeelde UI heeft geen afhankelijkheid van features, pagina’s, Laravel-routes of Inertia-paginaprops.
3. Exporteer gedeelde componenten die klaar zijn voor gebruik expliciet via `components/ui/index.ts`. Importeer ze van buiten de map via `@/components/ui`. Bestaande imports van starterkitcomponenten blijven via hun huidige bestand lopen totdat zo’n component bewust wordt opgenomen in de gedeelde API.
4. Houd domeincomponenten bij hun eigenaar. `ListingCard` hoort bij `features/listings/`, ook als home die kaart gebruikt. Exporteer de kaart in dat geval via `features/listings/index.ts` en importeer haar via `@/features/listings`. Importeer binnen dezelfde map rechtstreeks uit het betreffende bestand om importcycli via `index.ts` te voorkomen.
5. Voeg bij nieuw gedeeld gedrag een gericht testscenario toe voor de openbare props en relevante interactie, zoals toetsenbordbediening of lege resultaten. Leg bij de catalogus vast wanneer de component wordt gebruikt en welke varianten hij ondersteunt.

Een pandkaart krijgt haar weergavegegevens en bestemming als props. De pagina geeft die door en bepaalt waar de kaart in het overzicht staat.

Bij migratie uit de hoofdmap behouden we bruikbare presentatie en CSS. Verplaats de bijbehorende component naar de nieuwe feature en sluit routes en data aan in de Inertia-pagina. De React-demo blijft tijdens de migratie een referentie voor gedrag en vormgeving. [Migratie van de React-demo](../architecture/migration.md)

## TypeScript en het paginacontract

- Geef elke pagina een getypeerde propdefinitie met haar eigen naam. Gebruik `import type` voor types. Gebruik het kleinste type dat het gedrag van de pagina of component beschrijft.
- Leg de vorm aan beide kanten vast. TypeScript controleert het gebruik binnen React. Een Laravel-featuretest bevestigt de werkelijke paginanaam, velden en waarden van de serverresponse.
- Kies per veld of het altijd aanwezig is, `null` kan zijn of mag ontbreken. Gebruik alleen een optionele prop als de server het veld werkelijk weglaat. Een leeg resultaat bestaat uit een lege lijst.
- Gebruik voor varianten een expliciete vorm. Een prijs op aanvraag heeft bijvoorbeeld een eigen type. Als Laravel eurocenten opslaat en React euro’s verwacht, hoort de omzetting bij de grens van dat contract.
- Houd pagina-eigen gegevens in de props van die pagina. Gebruik gedeelde props alleen voor gegevens die op meerdere routes echt nodig zijn. Controleer bij uitbreiding dat de extra informatie publiek mag zijn.

De huidige eerste aanbodroute levert één prop. Houd het contract klein tijdens de uitbreiding.

```tsx
type ListingIndexProps = {
    title: string;
};
```

Wanneer echte kaartgegevens worden aangesloten, voeg je de props daarvoor toe in dezelfde wijziging als de servermapping en de contracttest. [Tests, review en CI](./testing.md)

## Eigenaarschap van state

| Staat | Eigenaar | Voorbeeld |
| --- | --- | --- |
| Duurzame domeintoestand | Laravel en de database | Publicatiestatus, opgeslagen aanvraag of moment van import. |
| Deelbare bezoekersselectie | URL, genormaliseerd door Laravel | Categorie, plaats, koop of huur, sortering en pagina. |
| Actueel antwoord | Inertia-paginaprops | Resultaat, totaal, actieve filters en beschikbare waarden. |
| Tijdelijke interactie | React-component | Open filterpaneel, uitgeklapt item of focus. |
| Invoer tijdens een aanvraag | Inertia-formulier in React, met Laravel-validatie | E-mailveld, status van de verzending en veldfouten. |

Leid waarden af uit bestaande state. Een teller die de server teruggeeft blijft bij de paginaprops. Als een zoekveld een tijdelijke invoerbuffer nodig heeft, koppel die bij externe navigatie weer aan de URL-selectie zodra de pagina een nieuwe selectie ontvangt.

## Navigatie en verversen

- Gebruik Inertia-links voor interne paginanavigatie en een gewone ankerlink voor externe bestemmingen en contactacties. Geef de voorkeur aan een benoemde Laravel-route of Wayfinder-export wanneer die de bestemming beschrijft.
- Zet filters in één GET-verzoek met de gewenste query. Begin op pagina 1 als het filter verandert. Laat het wissen van filters teruggaan naar de standaardselectie.
- Bewaar tussen stappen een zinvolle geschiedenis. Een bewuste selectie mag een terugknopstap opleveren. Tussentijdse updates uit een zoekveld mogen dezelfde stap vervangen. Controleer herladen en de terugknop met echte URL’s.
- Laat de server het eerste resultaat voor een pagina leveren als die route eigenaar is van de data. Onderbouw gedeeltelijke reloads door aan te wijzen welke props kunnen worden ververst zonder een ander deel van het scherm onjuist achter te laten.
- Gebruik voorspelbare laadfeedback bij een nieuw verzoek. Voorkom dat een tijdelijk oud resultaat als het definitieve nieuwe resultaat wordt gelezen.

## Formulieren en foutfeedback

1. Gebruik `useForm` van Inertia voor nieuwe Laravel-aanvragen. Mantine levert de velden en knoppen. Laravel geeft het definitieve antwoord op de validatie.
2. Koppel elk invoerveld aan een label en aan de veldfout wanneer die bestaat. Geef een foutoverzicht als verborgen stappen of meerdere groepen het vinden van een fout moeilijk maken.
3. Gebruik de verwerkingsstatus van het formulier voor feedback en de verzendknop. Laat velden na afwijzing corrigeerbaar. Volg bij succes de redirect en bevestiging uit het gebruiksscenario.
4. Laat foutmeldingen aansluiten op wat een bezoeker kan doen. Toon een andere herstelactie voor lege filters, ontbrekend aanbod en een tijdelijke technische fout. Render bij afwijzing geen ruwe fouttekst van de server.

De afspraak voor dubbele verzending hoort ook aan de serverkant. Een uitgeschakelde knop dekt een deel van de interactie. [Aanvraag versturen](../use-cases/inquiries.md) · [Inertia-formulieren](https://laravel.com/inertia/docs/forms)

## Mantine, toegankelijkheid en rendering

- Centraliseer gedeelde Mantine-waarden in het publieke thema zodra die layout wordt aangesloten. Behoud merk, kleurbetekenis en focusstijlen uit de demo. Gebruik een lokale CSS Module voor een aanpassing die alleen bij één component hoort.
- Gebruik semantische knoppen, links, koppen en labels. Een klikbare kaart heeft een herkenbare link naar het pand. Een knop die alleen een filterpaneel opent, blijft een knop. Geef bediening met alleen een icoon een toegankelijke naam.
- Controleer toetsenbordfocus, bediening op smalle schermen en `prefers-reduced-motion` voor wijzigingen die daarop invloed hebben. Gebruik ook tekst of vorm om selectie en status te tonen.
- Gebruik `Head` voor paginametadata. Houd de eerste weergave deterministisch waar SSR deze pagina kan renderen. Lees `window`, `document` en lokale browseropslag alleen wanneer browsercontext beschikbaar is.
- Controleer bij productiegevoelige wijzigingen de directe aanvraag van de URL en de eerste HTML-response. Leg de keuze voor productie-SSR vast op basis van hosting en vindbaarheid. [Ontwerp en Mantine](../design/index.md) · [Uitrol en herstel](../operations/releases.md)
