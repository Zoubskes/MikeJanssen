# Projectplan voor de website

De [technische documentatie](docs/index.md) bevat de uitgewerkte architectuurbesluiten, gebruiksscenario’s en handleidingen. Dit plan bewaart de scope en bouwvolgorde.

## Doel en scope

De frontenddemo is beschikbaar op desktop en mobiel. De demo begint met het gekozen rivierontwerp, maakt wonen, bedrijfsmatig en agrarisch vastgoed direct vindbaar en ondersteunt de route van aanbod naar objectdetail en contact.

- De homepage toont het bestaande logo, een brede hero, drie categorieën, een selectie objecten en de diensten Beheer, Taxatie en Beleggingspanden. De footer toont het bevestigde contactadres, e-mail, vaste en mobiele telefoon en het lidmaatschap van Vastgoed Nederland.
- De compacte header toont **Bekijk aanbod**, **Mail ons** en **Bel ons**. Het logo brengt bezoekers naar home. **Vastgoedaanbod** blijft ook op mobiel direct zichtbaar en krijgt op aanbodroutes een herkenbare actieve staat.
- **Hoe werkt het?** licht de aanvraagprocedure toe. Het aanvraagformulier is bereikbaar vanaf home en objectdetail. In de demo valideert de browser de invoer lokaal. De publieke site krijgt een telefoonknop en een configureerbare WhatsApp Business-knop. Subtiele scrollanimaties respecteren de voorkeur voor minder beweging.
- De huidige demo draait zelfstandig met fictief aanbod. De volgende fase brengt de website naar één Laravel-app met React, TypeScript en Inertia. We beginnen lokaal met SQLite en gebruiken dit project als voorbereiding op het assessment van 29 december. Voor productie gebruiken we PostgreSQL. [Databasebesluit](docs/architecture/decisions/0004-postgresql-production.md)

## Routes en gedrag

| Route | Gedrag |
| --- | --- |
| `/` | **Bekijk het aanbod** en **Vastgoedaanbod** openen het volledige overzicht. De drie categorieknoppen sturen de bezoeker rechtstreeks naar de bijpassende selectie. |
| `/aanbod` | Toont het volledige aanbod of een selectie. Filters voor categorie, plaats en koop of huur werken direct en zijn combineerbaar. Onderaan opent **Geef uw wensen door** het aanvraagformulier met het onderwerp **Zoekwensen**. Sorteer op publicatiedatum of op prijs binnen hetzelfde prijstype. Nieuwste staat standaard bovenaan. Toon het aantal resultaten en geef bij nul resultaten een mogelijkheid om filters te wissen. |
| `/aanbod/:slug` | Toont beelden, prijs, status, kenmerken en contactacties voor het geselecteerde pand. Het aanvraagformulier toont de naam van het pand en neemt de unieke referentie over uit de geladen advertentie. Een onbekende slug krijgt een 404-weergave met een link naar het aanbod. |

De URL is de bron van waarheid voor actieve filters en sortering. Gebruik bijvoorbeeld `/aanbod?categorie=agrarisch`. Een gedeelde link, herladen en de terugknop leveren dezelfde selectie op. Onbekende filterwaarden vallen veilig terug op ondersteunde waarden. De categorie **Alles** verschijnt op de aanbodpagina.

## Huidige React-demo

De ontwikkelafspraken voor deze architectuur staan in [conventions.md](conventions.md).

De demo gebruikt React met strikte TypeScript-instellingen en React Router in framework mode op Vite. Route modules houden routing, metadata en data-invoer bij elkaar. De demo levert vooraf gerenderde pagina’s voor statische hosting en dient als referentie voor de migratie. [React Router pre-rendering](https://reactrouter.com/how-to/pre-rendering)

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
- De route modules laden aanbod via een getypeerde datagrens. Kaarten, filters en objectdetails krijgen hun gegevens als props. Dit presentatiemodel is het vertrekpunt voor de Inertia-pagina’s.
- Lokale UI-state blijft bij de component, bijvoorbeeld een geopende filtersectie. Selecties en sortering leven in de URL. Afgeleide waarden zoals het aantal resultaten berekenen we uit het gefilterde aanbod.

## Meetbare kwaliteit

- **Performance.** Serveer lokale, responsieve beeldvarianten met moderne formaten, vaste afmetingen en passende crops. Geef de hero-afbeelding laadprioriteit en laad beelden onder de vouw uitgesteld. Gebruik beperkte fontgewichten, routegewijze bundels en meet de productiebuild voor home en aanbod.
- **Meetwaarden.** Controleer in de demo op mobiel LCP en CLS als labmeting. Gebruik voor productie de richtwaarden LCP ≤ 2,5 s, INP ≤ 200 ms en CLS ≤ 0,1 op het 75e percentiel van echte bezoeken. Registreer voor de demo de mobiele meetconfiguratie en de JS- en beeldgrootte per route als basis voor latere wijzigingen. [Core Web Vitals](https://web.dev/articles/vitals)
- **Toegankelijk en mobiel.** Ontwerp vanaf 320 px en controleer ook tablet en desktop. Richt op WCAG 2.2 AA met toetsenbordbediening, zichtbare focus, voldoende kleurcontrast, logische koppen, bruikbare tikdoelen en begrijpelijke labels en lege staten. Controleer focus en scrollgedrag bij navigatie.
- **Consistent en verifieerbaar.** Gebruik een lockfile, TypeScript strict, linting en een reproduceerbare productiebuild. De teststrategie hieronder bepaalt welke controles een wijziging moet doorstaan.
- **Vindbaarheid en privacy.** Geef routes eigen titels en beschrijvingen. Gebruik alleen de door Mike bevestigde publieke contactgegevens. Houd een gedeelde demo met fictief aanbod buiten zoekindexen. Bereid productie-URL’s en redirects vanaf bestaande WordPress-objectpagina’s voor bij de overgang.

<a name="integratie-met-aspnet-core"></a>

## Architectuur met Laravel, React en Inertia

We bouwen één Laravel-app met React, TypeScript en Inertia, verdeeld in aanbod, aanvragen, publieke pagina’s en de Kolibri-integratie. Tijdens de migratie staat de app in `website/` op een aparte branch. De huidige demo in de hoofdmap blijft de referentie voor gedrag en vormgeving. Bij de overstap levert één app de volledige publieke site. Inertia gebruikt de Laravel-webroutes voor de navigatie tussen pagina’s. [Inertia-routing](https://inertiajs.com/docs/v3/the-basics/routing)

| Onderdeel | Verantwoordelijkheid |
| --- | --- |
| Webroutes en controllers | Benoemde Laravel-routes verbinden de publieke URL’s met hun controllers. De controller coördineert de query of schrijfoperatie en levert een Inertia-response of redirect. |
| Aanbod en opslag | Eloquent leest het gepubliceerde aanbod. De database bewaakt unieke slugs en relaties. Een aanbodquery bepaalt zichtbaarheid, filters, sortering en paginering. Introduceer een gedeelde query of actie zodra dezelfde regel op meerdere plekken nodig is of de controller er moeilijk leesbaar door wordt. |
| Grens tussen Laravel en React | Geef via `Inertia::render()` expliciet geselecteerde publieke velden door. Typeer de props in React per pagina. Het beknopte overzicht en het detail kunnen verschillende props krijgen. De website gebruikt Inertia-paginaprops als contract. Een aparte REST-API hoort bij een concrete externe afnemer. Gebruik voor de aanbodvelden en het gedrag het [bestaande OpenAPI-contract](docs/listings-api.openapi.yml) als referentie. |
| React | Pagina’s in `resources/js/pages` combineren componenten en verwerken paginaprops. Gebruik Mantine voor nieuwe publieke UI-elementen zoals filters, formuliervelden en knoppen. Leg gedeelde kleuren en typografie vast in het publieke Mantine-thema. Hergebruik de bestaande kaartcomponenten, CSS Modules en layout voor de vormgeving van de site. Vervang React Router-afhankelijkheden gericht door Inertia-navigatie. [Mantine met Vite](https://mantine.dev/guides/vite/) |
| Aanvragen | Inertia `useForm` verstuurt het formulier naar een POST-route. Een Form Request valideert de invoer. Laravel zoekt de pandreferentie op, slaat de aanvraag op en stuurt een redirect terug. React toont veldfouten en bevestigt een geslaagde aanvraag. |
| Kolibri | Een geplande servertaak verwerkt de externe feed. Publieke pagina’s lezen het laatst succesvol verwerkte aanbod uit de eigen database. Geheimen blijven server-side. |

### Mappenstructuur

De migratie gebruikt de gebruikelijke Laravel-mappen in `website/`. Dit is de doelstructuur voor de relevante onderdelen. Voeg de domeinmappen toe zodra de bijbehorende functionaliteit wordt gebouwd.

```text
website/
├── routes/
│   └── web.php              # Publieke routes en middleware
├── app/
│   ├── Http/Controllers/    # HTTP-invoer, Inertia-responses en redirects
│   ├── Models/              # Eloquent-modellen en relaties
│   ├── Listings/            # Regels voor publiek aanbod en aanbodqueries
│   ├── Inquiries/           # Verwerking van aanvragen
│   └── Integrations/
│       └── Kolibri/         # Feed ophalen, vertalen en importeren
├── resources/js/
│   ├── pages/               # Inertia-pagina’s en hun props
│   └── features/            # React-componenten per functie
└── tests/Feature/
    ├── Listings/
    ├── Inquiries/
    └── Kolibri/
```

### Grenzen tussen onderdelen

- **Publiek aanbod.** Home, overzicht en detail passen dezelfde zichtbaarheidsregel toe. Laat een featuretest per route aantonen dat een ongepubliceerd pand buiten de publieke gegevens blijft. Het detail geeft in dat geval een 404.
- **Kolibri.** De integratie vertaalt het feedformaat naar het eigen datamodel. Publieke controllers lezen uit de eigen database. Test dat dezelfde import geen dubbele panden oplevert en dat een mislukte import de laatst geslaagde publicatie intact laat.
- **Inertia.** De controller kiest welke velden naar de browser mogen. Een nieuw intern databaseveld blijft intern totdat het bewust in de paginaprops wordt opgenomen. Controleer met featuretests welke publieke props het overzicht en het detail ontvangen en dat interne velden ontbreken.

### Naamgeving

- Geef mappen en onderdelen een naam die hun functie binnen het project beschrijft. `website/` is de publieke website van Mike Janssen en bevat Laravel én React.
- Gebruik in de code dezelfde Engelse domeintermen door de hele keten. Gebruik bijvoorbeeld `Listing`, `ListingController` en `listings.index` voor aanbod en `Inquiry` voor een aanvraag. Publieke URL’s en bezoekerstekst blijven Nederlands, zoals `/aanbod`.
- Benoem ook het verschil tussen gegevens die op elkaar lijken. Een `slug` hoort bij de publieke URL. Een `kolibriListingId` is de externe sleutel voor de import. Houd die termen herkenbaar in de database, PHP en TypeScript en volg de gebruikelijke schrijfwijze per laag.
- Controleer naamgeving bij iedere review. Een nieuwe ontwikkelaar moet uit een naam kunnen afleiden welk onderdeel hij voor een wijziging nodig heeft. Kies specifieke namen zodra generieke namen zoals `data` of `utils` dat onduidelijk maken.

### Regels die we met tests vastleggen

- De URL bepaalt de selectie. Laravel normaliseert onbekende categorieën en sorteerwaarden naar het bestaande demogedrag, begrenst paginering en sorteert met een vaste tie-breaker. React gebruikt de teruggestuurde waarden zodat links, herladen en navigatie hetzelfde resultaat geven.
- Alleen gepubliceerde panden verschijnen in het overzicht, de uitgelichte selectie en de detailroute. Een onbekende of ongepubliceerde slug geeft een publieke 404. Houd de interne sleutel, publieke slug en toekomstige Kolibri-identificatie apart.
- Leg het prijsmodel vast vóór de eerste migration met prijsinformatie. Gebruik een exact bedrag, bijvoorbeeld eurocenten als geheel getal, en een expliciet prijstype. Leg prijs op aanvraag vast zonder bedrag en behoud de bestaande volgorde tussen prijstypen.
- Valideer aanvragen ook server-side, behandel dubbele verzending en sla alleen benodigde persoonsgegevens op. Laat de gebruiker de geldige invoer behouden bij een veldfout. Controleer vóór livegang toegang, bewaartermijn en rate limiting. [Inertia-formulieren](https://laravel.com/inertia/docs/forms)

## Bouwvolgorde

| Stap | Wat we bouwen | Klaar wanneer |
| --- | --- | --- |
| 1. Fundament en eerste route | Start het officiële Laravel React-starterkit met Inertia, TypeScript, SQLite en PHPUnit. Voeg als gast toegankelijke `GET /aanbod` toe met één getypeerde prop. Geef publieke pagina’s een eigen layoutkeuze. [Laravel React-starterkit](https://laravel.com/docs/13.x/starter-kits) | De starterkit werkt, `route:list` toont de benoemde route en React toont de prop na rechtstreeks openen en herladen. Een Laravel-featuretest bevestigt de publiek toegankelijke Inertia-pagina. |
| 2. Aanbod uit de database | Voeg een migration, Eloquent-model en fixtures/seeder toe. Laat een controller het gepubliceerde aanbod in vaste volgorde ophalen en geef de eerste set publieke velden door aan de bestaande React-kaart. | Dezelfde route toont fictieve panden uit SQLite. Een lege database geeft een lege staat, een ongepubliceerd pand ontbreekt en een featuretest controleert de structuur van de props. |
| 3. Categorie en detail | Voeg eerst de categoriefilter en daarna de detailroute toe. Bouw de overige filters, sortering en paginering voort op die keten. | Een gedeelde link met `?categorie=agrarisch` levert dezelfde selectie na herladen en terug navigeren. De detailpagina opent op slug en de tests dekken de publieke 404 en gelijke sorteerwaarden. |
| 4. Aanvraag van formulier tot opslag | Sluit een kleine aanvraag aan met Inertia `useForm`, servervalidatie en lokale opslag. Breid dit uit naar het bestaande meerstapsformulier zodra de keten werkt. | Een ongeldige aanvraag toont veldfouten. Een geldige aanvraag levert één opgeslagen record en een bevestiging op. Een ongeldige pandreferentie wordt afgewezen. |
| 5. Publieke site afronden | Zet home, navigatie, footer en contactacties over. Controleer visueel en functioneel tegen de demo en werk CI en de lokale workflow bij. | De publieke routes en formulieren zijn aantoonbaar bruikbaar op desktop, mobiel en met toetsenbord. De tests slagen tegen de productiebuild. |
| 6. Productie | Bouw de Kolibri-import en voer de releasecontroles uit. | De liveomgeving is reproduceerbaar en een mislukte of herhaalde import laat het publieke aanbod consistent. |

Richt je vóór het assessment van 29 december op een werkende aanbodroute uit de database, één URL-filter en een klein formulier met servervalidatie. Doe daarna een proefassessment van 45 minuten met een uitbreiding zoals een plaatsfilter. Leg hardop uit waar de invoer binnenkomt, waar de selectie wordt bepaald en hoe je een fout lokaliseert tussen de database, Inertia-respons en React-weergave. Volg voor het echte assessment de versies en startcommando’s uit een eventueel verstrekte startrepo.

## Samen bouwen en reviewen

Jij schrijft de applicatiecode. Per stap krijg je de codevoorbeelden en uitleg in de chat, in de volgorde waarin je ze bouwt. Codex bekijkt je diff, schrijft en draait de tests en mag typfouten en kleine nits corrigeren. Inhoudelijke wijzigingen aan de applicatiecode krijg je als voorstel in de chat. Lever elke stap als een kleine, reviewbare wijziging op en leg afwijkingen van het bestaande bezoekersgedrag vast vóór de volgende stap.

## Teststrategie

| Niveau | Gereedschap | Wat we testen |
| --- | --- | --- |
| Unit | Vitest | Prijsformattering, weergave van ontbrekende waarden en overige pure React-logica. De bestaande demotests blijven de demo-adapters dekken zolang de demo in gebruik is. |
| Component | Vitest en React Testing Library | Actieve categorie, filters bedienen en wissen, lege en foutstaten, en kaartweergave bij verschillende prijssoorten of ontbrekende gegevens. Test op gebruikersgedrag en toegankelijke namen. |
| Backend | Laravel-featuretests | Inertia-pagina en props, URL-filters, sortering, paginering, leeg aanbod, onbekende slug en formulierverwerking met geldige en ongeldige invoer. |
| End-to-end | Playwright tegen de draaiende applicatie met productie-assets | Home → alle aanbod, homepagecategorie → gefilterd aanbod, filters wissen, herladen, terug navigeren, objectdetail en formulier. Voer de belangrijkste route ook op een mobiele viewport uit. |

Neem bij de migratie migrations op een lege testdatabase, PHP-linting, PHP-analyse, TypeScript-check, frontendtests, Laravel-featuretests, de build en Playwright op in CI. Draai de migrations en databasegevoelige tests ook tegen PostgreSQL vóór uitrol. Verifieer daarnaast toetsenbordbediening, focus na navigatie en de mobiele labmetingen.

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

Mike voert zijn aanbod in Kolibri in. Laravel haalt periodiek SiteLink op en verwerkt aanbod en media. Gebruik de stabiele externe objectidentificatie om een herhaalde import veilig te verwerken. Verifieer de feed voordat ontbrekende panden worden ingetrokken. Houd de vorige geslaagde publicatie beschikbaar bij een onvolledige of mislukte import en bewaak wanneer de laatste import slaagde. Kolibri publiceert via Tiara naar Funda. Valideer welke openbare advertentie-URL’s Kolibri levert voor Funda Wonen en Funda in Business en bepaal hoe bestaande publicaties bij de CRM-overstap behouden blijven. [Kolibri SiteLink](https://development.kolibri24.com/sitelink/)

Controleer vóór publicatie de bestaande WordPress-URL’s en redirects, de verwerking van echte aanvragen en de vindbaarheid van aanbod en objectdetails bij rechtstreeks openen. Beoordeel daarvoor Inertia SSR op de gekozen hosting en test de uiteindelijke HTML, paginatitels en metadata. Leg de productiedatabase en het deploy- en herstelproces vast. Controleer migraties, back-ups met een hersteltest en logging zonder aanvraaginhoud. Verifieer welke starterkit-routes publiek bereikbaar zijn en schakel publieke registratie uit als die geen productfunctie heeft. [Inertia SSR](https://laravel.com/inertia/docs/server-side-rendering)
