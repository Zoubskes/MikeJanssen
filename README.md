# Mike Janssen Makelaardij

De nieuwe publieke website voor Mike Janssen begint met een React-demo. De homepage volgt het gekozen rivierontwerp met het bestaande logo, een helderblauwe accentkleur en drie ingangen naar het aanbod. Aanbod krijgt een eigen pagina en een vaste plek in de header.

## Status

De frontenddemo gebruikt React, TypeScript, React Router en Vite. De opvolger in `website/` gebruikt Laravel, Inertia en React. De demo dient als referentie tijdens de migratie. Lees de [technische documentatie](docs/index.md) voor de architectuur, de [projectstatus](docs/status.md) voor de voortgang en [plan.md](plan.md) voor de bouwvolgorde.

## Wat de demo laat zien

- **Home (`/`)** toont het rivierpanorama, de vastgoedcategorieën, een schermbrede carrousel, dienstverlening, **Hoe werkt het?** en een aanvraagformulier. De vaste navigatie toont op desktop de foto onscherp achter de balk en wordt wit bij scrollen. Op mobiel staat alleen **Aanbod** naast het logo. Het nagetekende SVG-logo linkt naar home. Kies een dienst om beeld en uitleg te wisselen en het aanvraagformulier met het bijbehorende onderwerp te openen.
- **Aanbod (`/aanbod`)** toont het volledige voorbeeldaanbod. Bezoekers kunnen filteren op categorie, plaats en koop of huur. Filter- en sorteerkeuzes werken direct en blijven bewaard in de URL. Sorteer op publicatiedatum of prijs. Prijzen worden binnen hetzelfde prijstype vergeleken. Een categorieknop op de homepage opent de aanbodpagina met die categorie geselecteerd. Onderaan leidt **Geef uw wensen door** naar het formulier met **Zoekwensen** geselecteerd.
- **Advertentie (`/aanbod/:slug`)** toont fotografie, kenmerken, contactacties en een aanvraagformulier op dezelfde pagina. **Doe een aanvraag** springt naar het formulier. De advertentiereferentie komt uit de geladen advertentie. In de Laravel-app valideert de server die referentie bij het versturen. [Aanvraag versturen](docs/use-cases/inquiries.md)

Het formulier heeft drie stappen. Bezoekers beschrijven hun vraag, vullen hun contactgegevens in en controleren hun aanvraag. Direct bellen of mailen kan naast het formulier. De demo valideert lokaal. De stappen in **Hoe werkt het?** verschijnen bij scrollen en de cijferbalk telt op zodra die in beeld komt. Bij minder beweging blijven de stappen stil en zijn de eindwaarden direct zichtbaar. Laat feitelijke praktijkcijfers vóór lancering door Mike bevestigen.

De vaste contactknoppen blijven op de publieke pagina’s beschikbaar. Stel zodra het WhatsApp Business-nummer bekend is `VITE_WHATSAPP_BUSINESS_NUMBER` in op een internationaal nummer met landcode. Gebruik `website/.env` voor de Laravel-app en `.env.local` voor de React-demo. Bij een lege waarde toont de WhatsApp-knop een melding met de optie om te bellen.

De demo gebruikt fictief aanbod via een getypeerde data-adapter. De Laravel-app leest straks het aanbod uit de eigen database en geeft het via Inertia door aan React. Het [OpenAPI-contract](docs/listings-api.openapi.yml) van de HTTP-adapter blijft een referentie voor de aanbodvelden. [Architectuurbesluit Laravel en Inertia](docs/architecture/decisions/0001-laravel-inertia.md)

## Testen

Vitest en React Testing Library dekken domeinlogica, componentgedrag en de datagrens. Playwright controleert de belangrijkste routes op desktop en mobiel tegen de productiebuild. Typecheck, lint, tests en build staan in de [CI-workflow](.github/workflows/frontend.yml). Zie [Teststrategie](plan.md#teststrategie) voor de scenario’s en oplevercriteria.

## React-demo lokaal starten

Gebruik Node.js 22.12 of hoger met npm. CI gebruikt Node.js 22.

```sh
npm ci
npm run dev
```

```sh
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

De demo bouwt naar `build/client`. Serveer aanwezige HTML-bestanden rechtstreeks en gebruik `__spa-fallback.html` voor overige app-routes. Laat `VITE_LISTINGS_API_BASE` leeg voor de demo. Die variabele kent de HTTP-adapter voor integratietests.

De demo gebruikt een handmatig nagetekende vectorversie van het aangeleverde logo (`public/images/mike-janssen.svg`) en gegenereerd voorbeeldbeeld. Voor de definitieve presentatie gebruiken we bij voorkeur het originele vectorbestand, een vrijgegeven brede foto voor de hero en vrijgegeven objectfoto’s. Geef eventuele wijzigingen in de publieke contactgegevens door.

## Laravel en documentatiesite

Begin bij de [ontwikkelconventies](conventions.md) voordat je code wijzigt en volg [lokaal ontwikkelen](docs/development/index.md) voor Laravel. De documentatiesite heeft een eigen installatie en publicatieworkflow. [Documentatie beheren](docs/development/documentation.md)
