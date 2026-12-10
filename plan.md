# Projectplan voor de website

## Doel en scope

De frontenddemo is beschikbaar op desktop en mobiel. De demo begint met het gekozen rivierontwerp, maakt wonen, bedrijfsmatig en agrarisch vastgoed direct vindbaar en ondersteunt de route van aanbod naar objectdetail en contact.

- De homepage toont het bestaande logo, een brede hero, drie categorieën, een selectie objecten en de diensten Beheer, Taxatie en Beleggingspanden. De footer toont het bevestigde contactadres, e-mail, vaste en mobiele telefoon en het lidmaatschap van Vastgoed Nederland.
- De compacte header toont **Bekijk aanbod**, **Mail ons** en **Bel ons**. Het logo brengt bezoekers naar home. **Vastgoedaanbod** blijft ook op mobiel direct zichtbaar en krijgt op aanbodroutes een herkenbare actieve staat.
- **Hoe werkt het?** licht de aanvraagprocedure toe. Het aanvraagformulier is bereikbaar vanaf home en objectdetail. In de demo valideert de browser de invoer lokaal. De publieke site krijgt een telefoonknop en een configureerbare WhatsApp Business-knop. Subtiele scrollanimaties respecteren de voorkeur voor minder beweging.
- De demo draait zelfstandig met statische voorbeeldobjecten en voorbeeldmedia. ASP.NET Core is de gekozen backend voor productie. In deze fase bouwen en testen we de frontendgrens voor die aansluiting. De backend, database en live publicatie via Kolibri of Funda worden in de vervolgfase gerealiseerd.

## Routes en gedrag

| Route | Gedrag |
| --- | --- |
| `/` | **Bekijk het aanbod** en **Vastgoedaanbod** openen het volledige overzicht. De drie categorieknoppen sturen de bezoeker rechtstreeks naar de bijpassende selectie. |
| `/aanbod` | Toont het volledige aanbod of een selectie. Filters voor categorie, plaats en koop of huur werken direct en zijn combineerbaar. Onderaan opent **Geef uw wensen door** het aanvraagformulier met het onderwerp **Zoekwensen**. Sorteer op publicatiedatum of op prijs binnen hetzelfde prijstype. Nieuwste staat standaard bovenaan. Toon het aantal resultaten en geef bij nul resultaten een mogelijkheid om filters te wissen. |
| `/aanbod/:slug` | Toont beelden, prijs, status, kenmerken en contactacties voor het geselecteerde pand. Het aanvraagformulier toont de naam van het pand en neemt de unieke referentie over uit de geladen advertentie. Een onbekende slug krijgt een 404-weergave met een link naar het aanbod. |

De URL is de bron van waarheid voor actieve filters en sortering. Gebruik bijvoorbeeld `/aanbod?categorie=agrarisch`. Een gedeelde link, herladen en de terugknop leveren dezelfde selectie op. Onbekende filterwaarden vallen veilig terug op ondersteunde waarden. De categorie **Alles** verschijnt op de aanbodpagina.

## React-architectuur

De ontwikkelafspraken voor deze architectuur staan in [conventions.md](conventions.md).

We kiezen React met strikte TypeScript-instellingen en React Router in framework mode op Vite. Route modules houden routing, metadata en data-invoer bij elkaar en geven routegewijze code splitting. De demo levert statische, vooraf gerenderde routepagina’s op. De browsertests verifiëren direct openen en herladen van `/aanbod` en de bekende objectroutes op statische hosting. [React Router pre-rendering](https://reactrouter.com/how-to/pre-rendering)

```text
app/
  root.tsx              Gedeelde shell, metadata en foutgrenzen
  routes.ts             Declaratieve routeconfiguratie
  routes/               Dunne route modules voor home, aanbod en objectdetail
  features/
    home/
      components/       Hero, categorie-ingangen en dienstverlening
    inquiry/
      components/       Aanvraagformulier en stappenplan
    listings/
      components/       Overzicht, filters, resultaten, detail en kaarten
      data/             Datacontract, demo-adapter en tests voor de HTTP-grens
  shared/
    ui/                 Algemene knoppen, links, velden en layoutprimitieven
    layout/             Header, footer en contactblok
    styles/             Tokens, basisstijlen en typografie
```

- Route modules verbinden features met URL, metadata en data. Featurecomponenten gebruiken gedeelde UI. Gedeelde UI importeert geen routes of vastgoedlogica. Een objectkaart blijft bij `listings` en wordt op home en aanbod hergebruikt.
- CSS Modules houden componentstijlen lokaal. Gedeelde CSS-tokens leggen de kleuren uit het logo, typografie, afstand, containers, focus en afwerking vast. Componenten bouwen voort op native HTML-elementen en bieden gerichte varianten voor daadwerkelijk gedeeld gedrag.
- `listings` definieert getypeerde categorieën, statussen en prijssoorten. Ondersteun onder meer k.k., maandhuur, prijs per m² per jaar en prijs op aanvraag. Centraliseer Nederlandse prijs- en kenmerkweergave. Modelleer ontbrekende waarden expliciet.
- De route modules laden aanbod via een getypeerde datagrens. Publieke componenten ontvangen het presentatiemodel. De routes kiezen de gegevensbron via configuratie op één plek, zodat een overstap op ASP.NET Core geen wijzigingen vereist aan kaarten, filters of objectdetails.
- Lokale UI-state blijft bij de component, bijvoorbeeld een geopende filtersectie. Selecties en sortering leven in de URL. Afgeleide waarden zoals het aantal resultaten berekenen we uit het gefilterde aanbod.

## Meetbare kwaliteit

- **Performance.** Serveer lokale, responsieve beeldvarianten met moderne formaten, vaste afmetingen en passende crops. Geef de hero-afbeelding laadprioriteit en laad beelden onder de vouw uitgesteld. Gebruik beperkte fontgewichten, routegewijze bundels en meet de productiebuild voor home en aanbod.
- **Meetwaarden.** Controleer in de demo op mobiel LCP en CLS als labmeting. Gebruik voor productie de richtwaarden LCP ≤ 2,5 s, INP ≤ 200 ms en CLS ≤ 0,1 op het 75e percentiel van echte bezoeken. Registreer voor de demo de mobiele meetconfiguratie en de JS- en beeldgrootte per route als basis voor latere wijzigingen. [Core Web Vitals](https://web.dev/articles/vitals)
- **Toegankelijk en mobiel.** Ontwerp vanaf 320 px en controleer ook tablet en desktop. Richt op WCAG 2.2 AA met toetsenbordbediening, zichtbare focus, voldoende kleurcontrast, logische koppen, bruikbare tikdoelen en begrijpelijke labels en lege staten. Controleer focus en scrollgedrag bij navigatie.
- **Consistent en verifieerbaar.** Gebruik een lockfile, TypeScript strict, linting en een reproduceerbare productiebuild. De teststrategie hieronder bepaalt welke controles een wijziging moet doorstaan.
- **Vindbaarheid en privacy.** Geef routes eigen titels en beschrijvingen. Gebruik alleen de door Mike bevestigde publieke contactgegevens. Houd een gedeelde demo met fictief aanbod buiten zoekindexen. Bereid productie-URL’s en redirects vanaf bestaande WordPress-objectpagina’s voor bij de overgang.

## Integratie met ASP.NET Core

1. **Contract.** Leg in de frontendfase een eerste versie van het publieke OpenAPI-contract vast. Start met `GET /api/v1/listings` voor het overzicht en `GET /api/v1/listings/{slug}` voor één object. Specificeer filter- en sorteerwaarden, paginering, resultaat­aantal, de prijsvarianten en de betekenis van ontbrekende waarden. De URL-parameters van React worden centraal vertaald naar de API-query.
2. **Dezelfde grens voor demo en productie.** Bouw een asynchrone lijst- en detailinterface. De demo-adapter past filters, sortering en paginering toe op fictieve gegevens. Een dunne HTTP-adapter vertaalt API-DTO’s naar het presentatiemodel. Die adapter wordt afzonderlijk tegen gesimuleerde HTTP-responsen getest. De statische demobuild gebruikt standaard de demo-adapter en heeft geen draaiende API nodig.
3. **Laad- en foutgedrag.** Leg voor beide bronnen dezelfde resultaten vast voor leeg aanbod, ontbrekend object en tijdelijk onbeschikbare gegevens. De frontend toont bij een ontbrekende slug een 404, en bij een tijdelijke fout een begrijpelijke melding met een mogelijkheid om opnieuw te proberen. Geef het abort-signaal van de route door aan HTTP-verzoeken.
4. **Productieaansluiting.** Gebruik in productie bij voorkeur dezelfde publieke origin voor de site en `/api/v1`. Zodra ASP.NET Core draait, controleert CI de echte API tegen het vastgelegde contract. Prerendering is voor de statische demo. In productie laden aanbod en objectdetail bij een bezoek actuele gegevens via ASP.NET Core, zodat een publicatie geen nieuwe frontendbuild vereist. De gekozen productiehosting bepaalt of dat via een browserloader of serverloader loopt. Kolibri-tokens en integratielogica blijven in ASP.NET Core.

## Teststrategie

| Niveau | Gereedschap | Wat we testen |
| --- | --- | --- |
| Unit | Vitest | URL-parsing en standaardwaarden, gecombineerde filters, volgorde en paginering, prijsformattering en mapping van API-DTO’s naar het presentatiemodel. |
| Component | Vitest en React Testing Library | Actieve categorie, filters bedienen en wissen, lege en foutstaten, en kaartweergave bij verschillende prijssoorten of ontbrekende gegevens. Test op gebruikersgedrag en toegankelijke namen. |
| Datagrens | Vitest met gesimuleerde HTTP-responsen | Dezelfde scenario’s voor de demo-adapter en HTTP-adapter. Controleer queryparameters, succesvolle en lege resultaten, 404, tijdelijke fouten en ongeldige payloads. Zodra de backend draait, controleren we ook het echte ASP.NET Core-contract. |
| End-to-end | Playwright tegen de productiebuild | Home → alle aanbod, homepagecategorie → vooraf gefilterd aanbod, filters combineren en wissen, herladen en terug navigeren, objectdetail en onbekende slug. Voer de belangrijkste route ook op een mobiele viewport uit. |

CI voert typecheck, lint, unit-, component- en datagrenstests, build en de Playwright-controles uit. Verifieer daarnaast toetsenbordbediening, focus na navigatie en de mobiele labmetingen. Een demo-oplevering vereist geslaagde controles.

## Gerealiseerde frontend

De demo omvat de homepage, het aanbod en de advertentiedetails. De routebestanden combineren featurecomponenten voor onder meer de hero, filters, resultaten, advertentiedetails en zoekwensen. De demo- en HTTP-adapter delen het aanbodcontract. Het aanvraagformulier valideert lokaal.

## Bouwvolgorde van de demo

1. **Fundament.** Initialiseer de frontend en de testomgeving. Leg runtimeversie, commando’s, routes, TypeScript, linting en productiebuild vast. Voeg de eerste tokens, gedeelde layout en een browsertest voor de basisroutes toe.
2. **Eerste werkende bezoekersroute.** Bouw de homepage en maak **Vastgoedaanbod**, **Bekijk het aanbod** en de categorieknoppen functioneel. Leg het eerste API-contract vast en bouw de demo-adapter en HTTP-adapter met ieder gerichte tests. Gebruik één representatief voorbeeldobject per categorie.
3. **Aanbod en objectdetail.** Werk kaarten, filters, sortering, lege resultaten en objectdetail uit. Voeg extra fictieve objecten toe om gemengde categorieën, prijzen en statussen te testen.
4. **Demo gereedmaken.** Controleer ontwerp en interactie op mobiel, tablet en desktop. Valideer de productiebuild, eenvoudige statische hosting, directe URL’s en toetsenbordbediening. Leg de gemeten performance en lokale startinstructies vast.

De demo is klaar wanneer Mike beide hoofdpagina’s en een objectdetail op mobiel en desktop kan doorlopen, de adapters aan hetzelfde frontendcontract voldoen en de build en testcontroles slagen.

## Invoer voor de presentatie

- Origineel logo als SVG of scherpe PNG indien beschikbaar. De aangeleverde versie volstaat voor de eerste uitwerking.
- Een brede foto uit de regio die we mogen gebruiken voor de hero, plus enkele vrijgegeven objectfoto’s als Mike eigen beeld wil. Voor de eerste build werken we met voorbeeldmateriaal.
- De footer gebruikt de bevestigde contactgegevens uit `app/shared/layout/contact-settings.ts`.

## Vervolg naar productie

Mike voert zijn aanbod in Kolibri in. ASP.NET Core haalt periodiek SiteLink op, verwerkt de feed en media en biedt een stabiele publieke API aan voor React. Kolibri publiceert via Tiara naar Funda. De Funda-knop verschijnt per object zodra de juiste openbare advertentie-URL beschikbaar is. Valideer vóór implementatie welke publicatielink Kolibri voor Funda Wonen en Funda in Business kan leveren en bepaal hoe bestaande publicaties bij de CRM-overstap behouden blijven. [Kolibri SiteLink](https://development.kolibri24.com/sitelink/)
