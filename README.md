# Mike Janssen Makelaardij

De nieuwe publieke website voor Mike Janssen begint met een React-demo. De homepage volgt het gekozen rivierontwerp met het bestaande logo, een helderblauwe accentkleur en drie ingangen naar het aanbod. Aanbod krijgt een eigen pagina en een vaste plek in de header.

## Status

De scope en technische keuzes staan in [plan.md](plan.md). Het eerste bouwpakket is de frontend met React, TypeScript, React Router en Vite. De repository bevat op dit moment de projectdocumentatie.

## Wat de demo laat zien

- **Home (`/`)** toont het rivierpanorama, drie vastgoedcategorieën, uitgelicht aanbod, dienstverlening en direct contact. De header bevat **Aanbod**, **Mail ons** en **Bel ons**. Het logo linkt naar home.
- **Aanbod (`/aanbod`)** toont alle voorbeeldobjecten. Bezoekers kunnen filteren op categorie, plaats en koop of huur en sorteren op nieuwste. Een categorieknop op de homepage opent de aanbodpagina met die categorie geselecteerd.
- **Objectdetail (`/aanbod/:slug`)** laat een voorbeeld van een objectpresentatie zien, met fotografie, kenmerken en contactacties.

De demo gebruikt fictief aanbod via een getypeerde data-adapter. Voor productie sluiten we ASP.NET Core aan via een HTTP-adapter met hetzelfde frontendcontract. ASP.NET Core verwerkt het aanbod uit Kolibri SiteLink en stelt het via een eigen publieke API beschikbaar. De React-componenten kunnen dezelfde gegevensstructuur blijven gebruiken. Zie [Integratie met ASP.NET Core](plan.md#integratie-met-aspnet-core).

## Testen

We richten testen in bij de start van het project. Vitest en React Testing Library dekken domeinlogica, componentgedrag en de datagrens. Playwright controleert de belangrijkste routes op desktop en mobiel tegen de productiebuild. Typecheck, lint, tests en build worden vaste CI-controles. Zie [Teststrategie](plan.md#teststrategie) voor de scenario’s en oplevercriteria.

## Starten met bouwen

Volg de bouwvolgorde in [plan.md](plan.md#bouwvolgorde). De eerste oplevering is een werkende route van de homepage naar het volledige of gefilterde aanbod, met gedeelde componenten en een mobiel bruikbare interface. Zodra de frontend draait, voegen we hier de vereiste runtimeversies en de commando’s voor ontwikkeling, controle en de productiebuild toe.

Voor de definitieve presentatie gebruiken we bij voorkeur het originele logo als SVG of hoogwaardige PNG, een vrijgegeven brede foto voor de hero en enkele vrijgegeven voorbeeldfoto’s. Geef daarnaast eventuele wijzigingen in de publieke contactgegevens door. In de tussentijd kan de bouw beginnen met het aangeleverde beeldmerk en duidelijk herkenbaar voorbeeldmateriaal.
