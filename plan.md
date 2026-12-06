# Bouwplan voor de frontenddemo

## Doel en scope

Mike kan de nieuwe website op desktop en mobiel doorlopen. De demo begint met het gekozen rivierontwerp, maakt wonen, bedrijfsmatig en agrarisch vastgoed direct vindbaar en ondersteunt de route van aanbod naar objectdetail en contact.

- De homepage toont het bestaande logo, een brede hero, drie categorieën, een selectie objecten en de diensten Beheer, Taxatie en Beleggingspanden. Het contactblok gebruikt e-mail en telefoon. Het thuisadres en het kantoorblok vervallen.
- De compacte header toont **Aanbod**, **Mail ons** en **Bel ons**. Het logo brengt bezoekers naar home. **Aanbod** blijft ook op mobiel direct zichtbaar en krijgt op aanbodroutes een herkenbare actieve staat.
- De demo draait zelfstandig met statische voorbeeldobjecten en voorbeeldmedia. Backend, database, beheeromgeving, inloggen en live publicatie via Kolibri of Funda vallen in de vervolgscope.

## Routes en gedrag

| Route | Gedrag |
| --- | --- |
| `/` | **Bekijk het aanbod** en **Aanbod** openen het volledige overzicht. De drie categorieknoppen sturen de bezoeker rechtstreeks naar de bijpassende selectie. |
| `/aanbod` | Toont alle objecten of een selectie. Filters voor categorie, plaats en koop of huur zijn combineerbaar. Nieuwste staat standaard bovenaan. Toon het aantal resultaten en geef bij nul resultaten een mogelijkheid om filters te wissen. |
| `/aanbod/:slug` | Toont beelden, prijs, status, kenmerken en contactacties voor het geselecteerde object. Een onbekende slug krijgt een 404-weergave met een link naar het aanbod. |

De URL is de bron van waarheid voor actieve filters en sortering. Gebruik bijvoorbeeld `/aanbod?categorie=agrarisch`. Een gedeelde link, herladen en de terugknop leveren dezelfde selectie op. Onbekende filterwaarden vallen veilig terug op ondersteunde waarden. De categorie **Alles** verschijnt op de aanbodpagina.

## React-architectuur

We kiezen React met strikte TypeScript-instellingen en React Router in framework mode op Vite. Route modules houden routing, metadata en data-invoer bij elkaar en geven routegewijze code splitting. De demo levert statische, vooraf gerenderde routepagina’s op. De eerste build verifieert direct openen en herladen van `/aanbod` en de bekende objectroutes op statische hosting. [React Router pre-rendering](https://reactrouter.com/how-to/pre-rendering)

```text
app/
  root.tsx              Gedeelde shell, metadata en foutgrenzen
  routes.ts             Declaratieve routeconfiguratie
  routes/               Dunne route modules voor home, aanbod en objectdetail
  features/
    home/               Hero, categorie-ingangen en dienstverlening
    listings/           Objectmodel, kaarten, filters, selectie en datatoegang
  shared/
    ui/                 Algemene knoppen, links, velden en layoutprimitieven
    layout/             Header, footer en contactblok
    styles/             Tokens, basisstijlen en typografie
```

- Route modules verbinden features met URL, metadata en data. Featurecomponenten gebruiken gedeelde UI. Gedeelde UI importeert geen routes of vastgoedlogica. Een objectkaart blijft bij `listings` en wordt op home en aanbod hergebruikt.
- CSS Modules houden componentstijlen lokaal. Gedeelde CSS-tokens leggen de kleuren uit het logo, typografie, afstand, containers, focus en afwerking vast. Componenten bouwen voort op native HTML-elementen en bieden gerichte varianten voor daadwerkelijk gedeeld gedrag.
- `listings` definieert getypeerde categorieën, statussen en prijssoorten. Ondersteun onder meer k.k., maandhuur, prijs per m² per jaar en prijs op aanvraag. Centraliseer Nederlandse prijs- en kenmerkweergave. Modelleer ontbrekende waarden expliciet.
- Houd statische voorbeeldobjecten achter een kleine getypeerde datagrens met operaties voor het overzicht en een object op slug. Publieke componenten gebruiken het presentatiemodel. In productie kan de datalaag een ASP.NET Core API gebruiken en de API-respons naar dat model vertalen.
- Lokale UI-state blijft bij de component, bijvoorbeeld een geopende filtersectie. Selecties en sortering leven in de URL. Afgeleide waarden zoals het aantal resultaten berekenen we uit het gefilterde aanbod.

## Meetbare kwaliteit

- **Performance.** Serveer lokale, responsieve beeldvarianten met moderne formaten, vaste afmetingen en passende crops. Geef de hero-afbeelding laadprioriteit en laad beelden onder de vouw uitgesteld. Gebruik beperkte fontgewichten, routegewijze bundels en meet de productiebuild voor home en aanbod.
- **Meetwaarden.** Controleer in de demo op mobiel LCP en CLS als labmeting. Gebruik voor productie de richtwaarden LCP ≤ 2,5 s, INP ≤ 200 ms en CLS ≤ 0,1 op het 75e percentiel van echte bezoeken. Registreer voor de demo de mobiele meetconfiguratie en de JS- en beeldgrootte per route als basis voor latere wijzigingen. [Core Web Vitals](https://web.dev/articles/vitals)
- **Toegankelijk en mobiel.** Ontwerp vanaf 320 px en controleer ook tablet en desktop. Richt op WCAG 2.2 AA met toetsenbordbediening, zichtbare focus, voldoende kleurcontrast, logische koppen, bruikbare tikdoelen en begrijpelijke labels en lege staten. Controleer focus en scrollgedrag bij navigatie.
- **Consistent en verifieerbaar.** Gebruik een lockfile, TypeScript strict, linting en een reproduceerbare productiebuild. Voer typecheck, lint, gerichte tests en build automatisch uit bij wijzigingen. Test vooral URL-parsing, combinaties van filters en prijsformattering. Controleer in de browser de routes vanaf de hero en categorieknoppen, herladen van gefilterd aanbod, de terugknop en lege resultaten.
- **Vindbaarheid en privacy.** Geef routes eigen titels en beschrijvingen. Houd het thuisadres uit voorbeelddata, tekst, metadata en beeldbeschrijvingen. Houd een gedeelde demo met fictief aanbod buiten zoekindexen. Bereid productie-URL’s en redirects vanaf bestaande WordPress-objectpagina’s voor bij de overgang.

## Bouwvolgorde

1. **Fundament.** Initialiseer de frontend, leg runtimeversie en commando’s vast, configureer routes, strikte TypeScript, linting en productiebuild. Voeg de eerste tokens en de gedeelde header, footer en contactacties toe.
2. **Eerste werkende bezoekersroute.** Bouw de gekozen homepage en maak **Aanbod**, **Bekijk het aanbod** en de drie categorieknoppen functioneel. Gebruik één representatief voorbeeldobject per categorie om het gekozen ontwerp en de datagrens te toetsen.
3. **Aanbod en objectdetail.** Werk kaarten, filters, sortering, lege resultaten en objectdetail uit. Voeg extra fictieve objecten toe om gemengde categorieën, prijzen en statussen te testen.
4. **Demo gereedmaken.** Controleer ontwerp en interactie op mobiel, tablet en desktop. Valideer de productiebuild, eenvoudige statische hosting, directe URL’s en toetsenbordbediening. Leg de gemeten performance en lokale startinstructies vast.

De demo is klaar wanneer Mike beide hoofdpagina’s en een objectdetail op mobiel en desktop kan doorlopen, de gedeelde onderdelen consistent zijn en de build en afgesproken controles slagen.

## Invoer voor de presentatie

- Origineel logo als SVG of scherpe PNG indien beschikbaar. De aangeleverde versie volstaat voor de eerste uitwerking.
- Een brede foto uit de regio die we mogen gebruiken voor de hero, plus enkele vrijgegeven objectfoto’s als Mike eigen beeld wil. Voor de eerste build werken we met voorbeeldmateriaal.
- Publieke contactgegevens alleen controleren als ze afwijken van `info@mikejanssen.nl` en `0418 635862`. De presentatie toont geen thuisadres.

## Vervolg naar productie

Mike voert zijn aanbod in Kolibri in. ASP.NET Core haalt periodiek SiteLink op, verwerkt de feed en media en biedt een stabiele publieke API aan voor React. Kolibri publiceert via Tiara naar Funda. De Funda-knop verschijnt per object zodra de juiste openbare advertentie-URL beschikbaar is. Valideer vóór implementatie welke publicatielink Kolibri voor Funda Wonen en Funda in Business kan leveren en bepaal hoe bestaande publicaties bij de CRM-overstap behouden blijven. [Kolibri SiteLink](https://development.kolibri24.com/sitelink/)
