# Ontwikkelconventies

Dit bestand is het startpunt voor de ontwikkelregels van Mike Janssen. De drie standaarden hieronder maken er deel van uit. Ze gelden voor nieuwe en gewijzigde code in `website/`. De regels voor de bestaande React-demo staan afzonderlijk op deze pagina.

## Standaarden voor de Laravel/Inertia-app

| Als je werkt aan | Volg deze standaard |
| --- | --- |
| Laravel-routes, requests, toegangscontrole, Eloquent, aanvragen of imports | [Laravel en gegevensverwerking](docs/development/laravel-inertia-standards.md) |
| Inertia-pagina’s, TypeScript, Mantine, navigatie of formulieren | [React en Inertia](docs/development/react-inertia-standards.md) · [Componentcatalogus](docs/design/components.md) |
| Tests, code-review, tooling of CI | [Tests, review en CI](docs/development/testing.md) |

De [architectuur en ADR’s](docs/architecture/index.md) leggen uit waarom de grenzen bestaan. De use case bepaalt het gewenste bezoekersgedrag. Het [projectplan](plan.md) bepaalt scope en bouwvolgorde. Werk bij een gewijzigde afspraak de betreffende standaard en het bijbehorende testbewijs bij.

## Regels voor elke wijziging

- **Eigenaarschap.** Laravel bepaalt toegangsrechten, validatie, publieke gegevens en opgeslagen wijzigingen. Inertia levert expliciete props aan React. React beheert bediening en tijdelijke UI-state.
- **Naamgeving.** Gebruik Engelse domeintermen in code en tests en Nederlandse publieke URL’s en bezoekerstekst. Kies namen die het doel herkenbaar maken, zoals `Listing`, `Inquiry` en `listings.index`. Behoud het onderscheid tussen een interne sleutel, publieke slug en externe identificatie.
- **Gegevensgrens.** Selecteer de publieke velden per scherm en houd geheimen en aanvraaggegevens binnen hun servergrens. Behandel `VITE_*` als publieke configuratie.
- **Kleine wijzigingen.** Gebruik bestaande patronen wanneer die het gedrag correct afdekken. Introduceer nieuwe lagen bij een concrete verantwoordelijkheid. Houd contract, implementatie en test van dezelfde gedragswijziging samen reviewbaar.
- **Bewijs.** Controleer het gewijzigde gedrag op de laag die het bepaalt. Vermeld in de PR welke controles zijn uitgevoerd en welke belangrijke aannames nog openstaan.

Gebruik de [ontwikkelwerkwijze](docs/development/workflow.md) voor de volgorde van issue tot review. Gebruik `$architecture-review` voor een projectreview van een wijziging of PR.

## Architectuur en componenten van de React-demo

- Houd routebestanden in `app/routes` dun. Gebruik ze voor metadata, loaders, routeparameters en de compositie van paginaonderdelen. Plaats de markup, lokale stijlen en interactie van die onderdelen bij de feature.
- Plaats React-componenten in `app/features/<feature>/components/`. Zet bijbehorende CSS Modules en componenttests in diezelfde map. Importeer componenten via hun eigen bestand.
- Houd domeinlogica en types op featureniveau en plaats data-adapters met hun tests in `data/`. Gebruik `app/shared` voor layout, generieke UI en globale stijlen. Gedeelde onderdelen kennen geen specifieke features of routes. Een feature gebruikt de publieke componenten en types van een andere feature.
- Geef componenten een duidelijke verantwoordelijkheid en getypeerde props. Houd state dicht bij de UI die deze beheert en leid waarden af uit bestaande state. Extraheer gedeelde code wanneer meerdere onderdelen hetzelfde gedrag nodig hebben.
- Gebruik strikte TypeScript-types en behandel optionele waarden expliciet. Valideer API-responsen aan de datagrens en geef het abort-signaal van de loader door.

## Stijlen en interactie van de React-demo

- Gebruik CSS Modules voor lokale stijlen. Gebruik `app/shared/styles/global.css` voor globale tokens en gedeelde basisstijlen.
- Gebruik twee spaties per inspringniveau, één declaratie per regel, een afsluitende puntkomma en een lege regel tussen regels. Zet gegroepeerde selectors op aparte regels. Behoud de cascade en volgorde bij een opmaakwijziging.
- Hergebruik bestaande kleuren, knoppen, containers en focusstijlen. Controleer interactieve wijzigingen op smalle schermen en met toetsenbordbediening. Respecteer `prefers-reduced-motion`.
- Gebruik duidelijke Nederlandse bezoekerstekst met de aanspreekvorm ‘u’. Gebruik woorden als ‘pand’ en ‘aanbod’. Neem feitelijke claims over werkgebied en ervaring pas op nadat ze zijn bevestigd.

## Gegevens in de React-demo

- Gebruik de URL als bron voor categorie, plaats, koop of huur, sortering en pagina. Behoud deelbare links, herladen, teruggaan en lege resultaten bij wijzigingen.
- Gebruik `ListingsSource` voor demo- en HTTP-data. Wijzig bij een contractwijziging ook de adaptertests en [het OpenAPI-contract](docs/listings-api.openapi.yml).
- Gebruik tijdens de demo fictief aanbod. Houd de demo-aanvragen lokaal. Haal de referentie van een pand uit de geladen advertentie.

## Wijzigingen aan de React-demo controleren

- Beperk wijzigingen tot de opdracht en behoud werk dat al in de werkmap staat. Maak architectuurkeuzes en aannames zichtbaar in de oplevering.
- Gebruik Vitest voor domeinlogica en adapters, React Testing Library voor componentgedrag en Playwright voor bezoekersroutes op desktop en mobiel.
- Reproduceer regressies via de normale bezoekersroute en voeg waar nodig een gerichte test toe. Controleer typecheck, lint, tests en productiebuild zoals beschreven in [README.md](README.md).
- Werk documentatie bij als routes, configuratie, datacontract of ontwikkelworkflow wijzigen. [Documentatie beheren](docs/development/documentation.md)
